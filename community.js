(() => {
  'use strict';

  const config = window.SNOBRATE_SUPABASE_CONFIG || {};
  const configured = /^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(config.url || '') &&
    typeof config.anonKey === 'string' && config.anonKey.length > 20;
  const localKey = 'snobrate:community-v2';
  let client = null;
  let identityPromise = null;
  let backendAvailable = Boolean(configured && window.supabase && typeof window.supabase.createClient === 'function');

  if (configured && window.supabase && typeof window.supabase.createClient === 'function') {
    client = window.supabase.createClient(config.url, config.anonKey, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false }
    });
  }

  function readLocal() {
    try {
      const value = JSON.parse(localStorage.getItem(localKey) || '[]');
      return Array.isArray(value) ? value : [];
    } catch (_) {
      return [];
    }
  }

  function writeLocal(value) {
    localStorage.setItem(localKey, JSON.stringify(value));
  }

  async function ensureIdentity() {
    if (!client) return null;
    if (!identityPromise) {
      identityPromise = (async () => {
        const sessionResult = await client.auth.getSession();
        let session = sessionResult.data && sessionResult.data.session;
        if (!session) {
          const result = await client.auth.signInAnonymously();
          if (result.error) throw result.error;
          session = result.data.session;
        }
        if (!session || !session.user) throw new Error('Anonymous session was not created.');
        return session.user;
      })().catch((error) => {
        identityPromise = null;
        throw error;
      });
    }
    return identityPromise;
  }

  function localStats(albumIds) {
    const votes = readLocal();
    return Object.fromEntries(albumIds.map((id) => {
      const rows = votes.filter((vote) => vote.album_id === id);
      const average = rows.length ? rows.reduce((sum, vote) => sum + Number(vote.score), 0) / rows.length : null;
      return [id, {
        average,
        count: rows.length,
        reviewCount: rows.filter((vote) => (vote.review || '').trim()).length,
        myVote: rows.length ? rows[0].score : null
      }];
    }));
  }

  async function getStats(albumIds) {
    if (!albumIds.length) return {};
    if (client) {
      try {
        await ensureIdentity();
        const { data, error } = await client.rpc('snobrate_album_stats', { p_album_ids: albumIds });
        if (error) throw error;
        backendAvailable = true;
        const output = {};
        for (const row of data || []) {
          output[row.album_id] = {
            average: row.average === null ? null : Number(row.average),
            count: Number(row.rating_count || 0),
            reviewCount: Number(row.review_count || 0),
            myVote: null
          };
        }
        const user = await ensureIdentity();
        const { data: ownRows, error: ownError } = await client
          .from('snobrate_votes')
          .select('album_id,score')
          .eq('user_id', user.id)
          .in('album_id', albumIds);
        if (!ownError) {
          for (const row of ownRows || []) {
            output[row.album_id] = output[row.album_id] || { average: null, count: 0, reviewCount: 0 };
            output[row.album_id].myVote = Number(row.score);
          }
        }
        for (const id of albumIds) output[id] = output[id] || { average: null, count: 0, reviewCount: 0, myVote: null };
        return output;
      } catch (error) {
        backendAvailable = false;
        console.warn('[Snobrate] Shared ratings unavailable; using local mode.', error);
        return localStats(albumIds);
      }
    }
    return localStats(albumIds);
  }

  async function getReviews(albumId) {
    if (client) {
      try {
        await ensureIdentity();
        const { data, error } = await client.from('snobrate_votes')
          .select('score,review,created_at')
          .eq('album_id', albumId)
          .not('review', 'is', null)
          .order('created_at', { ascending: false })
          .limit(30);
        if (error) throw error;
        backendAvailable = true;
        return (data || []).filter((row) => row.review && row.review.trim());
      } catch (error) {
        backendAvailable = false;
        console.warn('[Snobrate] Could not load shared reviews.', error);
      }
    }
    return readLocal()
      .filter((vote) => vote.album_id === albumId && vote.review && vote.review.trim())
      .sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)))
      .slice(0, 30);
  }


  async function getRecentReviews() {
    if (client) {
      try {
        await ensureIdentity();
        const { data, error } = await client.from('snobrate_votes')
          .select('album_id,score,review,created_at')
          .not('review', 'is', null)
          .order('created_at', { ascending: false })
          .limit(100);
        if (error) throw error;
        backendAvailable = true;
        return (data || []).filter((row) => row.review && row.review.trim());
      } catch (error) {
        backendAvailable = false;
        console.warn('[Snobrate] Could not load recent shared reviews.', error);
      }
    }
    return readLocal()
      .filter((vote) => vote.review && vote.review.trim())
      .sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)))
      .slice(0, 100);
  }

  async function submit(albumId, score, review) {
    const cleanReview = String(review || '').trim().slice(0, 1200);
    if (!Number.isFinite(score) || score < 0.5 || score > 5 || Math.round(score * 2) !== score * 2) {
      throw new Error('Rating must be between 0.5 and 5.0.');
    }
    if (score < 4) {
      const error = new Error('Извините, вы нарушили Правило 03. Ваша оценка отменена.');
      error.code = 'RULE_03';
      throw error;
    }

    if (client) {
      try {
        const user = await ensureIdentity();
        const { error } = await client.from('snobrate_votes').upsert({
          album_id: albumId,
          user_id: user.id,
          score,
          review: cleanReview || null,
          updated_at: new Date().toISOString()
        }, { onConflict: 'album_id,user_id' });
        if (error) throw error;
        const stats = await getStats([albumId]);
        const reviews = await getReviews(albumId);
        backendAvailable = true;
        return { mode: 'shared', stats: stats[albumId], reviews };
      } catch (error) {
        console.warn('[Snobrate] Shared vote failed.', error);
        if (configured) throw new Error('Shared voting is not ready. Check Supabase config and run supabase/schema.sql.');
      }
    }

    const votes = readLocal();
    const previous = votes.find((vote) => vote.album_id === albumId);
    const record = {
      album_id: albumId,
      score,
      review: cleanReview,
      created_at: new Date().toISOString()
    };
    if (previous) Object.assign(previous, record);
    else votes.unshift(record);
    writeLocal(votes);
    const stats = localStats([albumId]);
    return { mode: 'local', stats: stats[albumId], reviews: await getReviews(albumId) };
  }

  window.SnobrateCommunity = {
    get configured() { return backendAvailable; },
    get mode() { return backendAvailable ? 'shared' : 'local'; },
    getStats,
    getReviews,
    getRecentReviews,
    submit
  };
})();