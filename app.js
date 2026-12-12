(() => {
  'use strict';

  const TRACKS = window.SNOBRATE_CATALOG || [];
  const SPECIAL_TRACKS = window.SNOBRATE_SPECIALS || [];
  const community = window.SnobrateCommunity || null;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const state = {
    view: 'chart',
    sort: 'rank',
    query: '',
    externalRows: [],
    externalLoading: false,
    externalError: '',
    searchTimer: null,
    jsonpCounter: 0,
    searchToken: 0,
    selectedRating: null,
    activeTrack: null,
    modalReview: '',
    stats: {},
    currentReviews: [],
    toastTimer: null,
    lastExternalRequest: 0
  };

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, (char) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[char]));
  }

  function fmtDate(value) {
    if (!value) return 'RECENTLY';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return 'RECENTLY';
    return date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }).toUpperCase();
  }

  function allKnownTracks() {
    return TRACKS.concat(window.SNOBRATE_SCORE_INDEX || [], SPECIAL_TRACKS, state.externalRows);
  }

  function findTrack(id) {
    return allKnownTracks().find((track) => track.id === id) || null;
  }

  function statFor(id) {
    return state.stats[id] || { average: null, count: 0, reviewCount: 0, myVote: null };
  }

  function scoreMarkup(id) {
    const stat = statFor(id);
    const track = findTrack(id);
    let historical = '';
    if (track && track.rymScore !== null && track.rymScore !== undefined) {
      historical += '<small class="track-score__source">RYM ' + Number(track.rymScore).toFixed(2) +
        (track.rymUsers ? ' · ' + Number(track.rymUsers).toLocaleString('en-US') + ' USERS' : '') + '</small>';
    }
    if (track && track.aotyScore) {
      historical += '<small class="track-score__source">AOTY ' + Number(track.aotyScore.score).toFixed(0) +
        '/100 · ' + Number(track.aotyScore.reviews || 0).toLocaleString('en-US') + ' REVIEWS</small>';
    }
    if (track && track.aotyCriticScore) {
      historical += '<small class="track-score__source">AOTY CRITICS ' + Number(track.aotyCriticScore.score).toFixed(0) +
        '/100 · ' + Number(track.aotyCriticScore.reviews || 0).toLocaleString('en-US') + ' REVIEWS</small>';
    }
    if (stat.count > 0 && stat.average !== null && stat.average !== undefined) {
      return '<div class="track-score">' + Number(stat.average).toFixed(2) + '<small>SNOBRATE · ' +
        stat.count + ' ' + (stat.count === 1 ? 'VOTE' : 'VOTES') + ' / 5</small>' + historical + '</div>';
    }
    return '<div class="track-score track-score--empty">—<small>SNOBRATE · NO VOTES</small>' + historical + '</div>';
  }

  function artwork(track, large = false) {
    const classes = 'artwork artwork--' + escapeHtml(track.art || 'gummy') +
      (track.artworkUrl ? ' artwork--remote' : '') + (large ? ' artwork--large' : '');
    if (track.artworkUrl) {
      return '<div class="' + classes + '" aria-hidden="true"><img class="artwork__image" src="' +
        escapeHtml(track.artworkUrl) + '" alt="" loading="lazy" referrerpolicy="no-referrer"></div>';
    }
    const words = String(track.short || track.title || 'RELEASE').split(' ');
    const coverText = words.length > 1 ? words.slice(0, 2).join('<br>') : words[0];
    return '<div class="' + classes + '" aria-hidden="true">' +
      '<span class="artwork__serial">SR / ' + String(track.rank || 'NEW').padStart(3, '0') + '</span>' +
      '<i class="art-shape"></i><b class="art-shape-two"></b>' +
      '<span class="artwork__word">' + escapeHtml(coverText) + '</span>' +
      '<span class="artwork__footer">SNOBRATE MASTER REGISTER</span></div>';
  }

  function setTheme(mode, persist = true) {
    const selected = ['auto', 'dark', 'light'].includes(mode) ? mode : 'auto';
    let dark = selected === 'dark';
    if (selected === 'auto') {
      const hour = new Date().getHours();
      dark = hour >= 19 || hour < 7;
    }
    document.body.dataset.theme = dark ? 'dark' : 'light';
    document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.setAttribute('content', dark ? '#151812' : '#f2f1eb');
    const label = $('#theme-label');
    const button = $('#theme-toggle');
    if (label) label.textContent = selected.toUpperCase();
    if (button) button.setAttribute('aria-label', 'Colour theme: ' + selected + '. Click to change.');
    if (persist) {
      try { localStorage.setItem('snobrate:theme', selected); } catch (_) {}
    }
  }

  function initTheme() {
    let saved = 'auto';
    try { saved = localStorage.getItem('snobrate:theme') || 'auto'; } catch (_) {}
    setTheme(saved, false);
    $('#theme-toggle')?.addEventListener('click', () => {
      const current = $('#theme-label')?.textContent?.toLowerCase() || 'auto';
      const next = current === 'auto' ? 'dark' : current === 'dark' ? 'light' : 'auto';
      setTheme(next);
    });
    window.setInterval(() => {
      const mode = (() => { try { return localStorage.getItem('snobrate:theme') || 'auto'; } catch (_) { return 'auto'; } })();
      if (mode === 'auto') setTheme('auto', false);
    }, 10 * 60 * 1000);
  }

  function showToast(message, withPolicy = false) {
    const toast = $('#toast');
    $('#toast-message').textContent = message;
    $('#toast-action').hidden = !withPolicy;
    toast.hidden = false;
    if (state.toastTimer) window.clearTimeout(state.toastTimer);
    state.toastTimer = window.setTimeout(() => { toast.hidden = true; }, 9000);
  }

  function updateCommunityMode() {
    const status = $('#catalog-source-status');
    if (!status) return;
    const shared = community && community.mode === 'shared';
    status.innerHTML = shared
      ? '<span class="community-mode is-shared">SHARED COMMUNITY RATINGS</span>'
      : '<span class="community-mode">LOCAL MODE · THIS BROWSER</span>';
  }

  async function refreshStats(ids) {
    if (!community) return;
    const uniqueIds = Array.from(new Set(ids.filter(Boolean)));
    if (!uniqueIds.length) return;
    try {
      const next = await community.getStats(uniqueIds);
      Object.assign(state.stats, next || {});
      if (state.view === 'chart') renderChart();
      if (state.view === 'reviews') renderReviews();
      updateSpotlight();
    } catch (error) {
      console.warn('[Snobrate] Stats refresh failed.', error);
    }
  }

  function updateSpotlight() {
    const track = SPECIAL_TRACKS[0];
    if (!track) return;
    const stat = statFor(track.id);
    const score = $('#spotlight-score');
    const count = $('#spotlight-votes');
    if (score) score.textContent = stat.count && stat.average !== null ? Number(stat.average).toFixed(2) : '—';
    if (count) count.textContent = stat.count ? stat.count + ' COMMUNITY VOTES / 5' : 'NO COMMUNITY VOTES / 5';
  }

  function getFilteredTracks() {
    const query = state.query.trim().toLowerCase();
    const rows = TRACKS.filter((track) => {
      if (!query) return true;
      return [track.title, track.artist, track.genre, track.year, track.release].join(' ').toLowerCase().includes(query);
    });
    if (state.sort === 'year') rows.sort((a, b) => a.year - b.year || a.rank - b.rank);
    if (state.sort === 'artist') rows.sort((a, b) => a.artist.localeCompare(b.artist));
    if (state.sort === 'rank') rows.sort((a, b) => a.rank - b.rank);
    if (state.sort === 'score') rows.sort((a, b) => {
      const score = (track) => track.rymScore ?? (track.aotyScore ? track.aotyScore.score / 20 : (track.aotyCriticScore ? track.aotyCriticScore.score / 20 : Number.POSITIVE_INFINITY));
      return score(a) - score(b) || a.rank - b.rank;
    });
    if (state.sort === 'votes') rows.sort((a, b) => {
      const votes = (track) => track.rymUsers ?? (track.aotyScore ? track.aotyScore.reviews : (track.aotyCriticScore ? track.aotyCriticScore.reviews : Number.POSITIVE_INFINITY));
      return votes(a) - votes(b) || a.rank - b.rank;
    });
    return rows;
  }

  function makeTrackRow(track, external = false) {
    const stat = statFor(track.id);
    const vote = stat.myVote;
    const rank = external ? '<span class="track-rank track-rank--new">NEW</span>' :
      track.rank ? '<span class="track-rank">' + String(track.rank).padStart(2, '0') + '</span>' :
      '<span class="track-rank track-rank--new">INDEX</span>';
    return '<div class="track-row" role="row">' +
      rank +
      '<div class="track-release" role="button" tabindex="0" data-track="' + escapeHtml(track.id) + '">' +
        artwork(track) +
        '<div class="track-release__copy"><strong>' + escapeHtml(track.title) + '</strong><span>' +
          escapeHtml(track.artist) + (external ? ' · APPLE CATALOGUE' : track.indexLabel ? ' · ' + escapeHtml(track.indexLabel) : '') + '</span></div>' +
      '</div>' +
      '<div class="track-meta"><strong>' + escapeHtml(String(track.genre || 'UNKNOWN').toUpperCase()) + '</strong><span>' +
        escapeHtml(String(track.year || '—')) + '</span></div>' +
      scoreMarkup(track.id) +
      '<div class="track-user-vote">' + (vote !== null && vote !== undefined
        ? '<span>' + Number(vote).toFixed(1) + ' ✓</span>'
        : '<button type="button" data-rate="' + escapeHtml(track.id) + '">RATE ＋</button>') + '</div>' +
    '</div>';
  }

  function renderChart() {
    const rows = getFilteredTracks();
    const query = state.query.trim().toLowerCase();
    const indexRows = (window.SNOBRATE_SCORE_INDEX || []).filter((track) => {
      if (!query) return true;
      return [track.title, track.artist, track.genre, track.year].join(' ').toLowerCase().includes(query);
    }).sort((a, b) => {
      if (state.sort === 'artist') return a.artist.localeCompare(b.artist);
      if (state.sort === 'year') return (a.year || 0) - (b.year || 0);
      if (state.sort === 'votes') {
        const votes = (track) => track.rymUsers ?? (track.aotyScore ? track.aotyScore.reviews : (track.aotyCriticScore ? track.aotyCriticScore.reviews : Number.POSITIVE_INFINITY));
        return votes(a) - votes(b);
      }
      if (state.sort === 'score') {
        const score = (track) => track.rymScore ?? (track.aotyScore ? track.aotyScore.score / 20 : (track.aotyCriticScore ? track.aotyCriticScore.score / 20 : Number.POSITIVE_INFINITY));
        return score(a) - score(b);
      }
      return (a.rymScore ?? (a.aotyScore ? a.aotyScore.score / 20 : (a.aotyCriticScore ? a.aotyCriticScore.score / 20 : Number.POSITIVE_INFINITY))) -
        (b.rymScore ?? (b.aotyScore ? b.aotyScore.score / 20 : (b.aotyCriticScore ? b.aotyCriticScore.score / 20 : Number.POSITIVE_INFINITY)));
    });
    const baseKeys = rows.map((track) => (track.title + ' ' + track.artist).toLowerCase());
    const filteredIndex = indexRows.filter((track) => !baseKeys.includes((track.title + ' ' + track.artist).toLowerCase()));
    const knownKeys = baseKeys.concat(filteredIndex.map((track) => (track.title + ' ' + track.artist).toLowerCase()));
    const online = state.externalRows.filter((track) => {
      const key = (track.title + ' ' + track.artist).toLowerCase();
      return !knownKeys.includes(key);
    });
    const total = rows.length + filteredIndex.length + online.length;
    $('#result-count').textContent = String(total).padStart(2, '0') + ' RESULTS';
    let output = rows.map((track) => makeTrackRow(track, false)).join('');
    if (filteredIndex.length) {
      output += '<div class="track-source-divider">LOW-SCORE INDEX <small>ADDITIONAL RYM / AOTY ENTRIES · THIRD-PARTY HISTORICAL SNAPSHOTS</small></div>';
      output += filteredIndex.map((track) => makeTrackRow(track, false)).join('');
    }
    if (online.length) {
      output += '<div class="track-source-divider">APPLE CATALOGUE <small>LIVE SEARCH · ' +
        online.length + ' ALBUMS · EXTERNAL METADATA</small></div>';
      output += online.map((track) => makeTrackRow(track, true)).join('');
    }
    $('#track-rows').innerHTML = output;
    $('#empty-state').textContent = state.externalLoading ? 'Searching the Apple music catalogue…' :
      state.externalError ? state.externalError : 'No records found. Try another artist or album.';
    $('#empty-state').hidden = total > 0 || state.externalLoading;
  }

  function appleSearch(query) {
    return new Promise((resolve, reject) => {
      const callbackName = '__snobrateApple' + (++state.jsonpCounter);
      const script = document.createElement('script');
      const timeout = window.setTimeout(() => finish(new Error('Apple catalogue request timed out.')), 12000);
      let done = false;
      function finish(error, data) {
        if (done) return;
        done = true;
        window.clearTimeout(timeout);
        try { delete window[callbackName]; } catch (_) { window[callbackName] = undefined; }
        script.remove();
        if (error) reject(error);
        else resolve(data);
      }
      window[callbackName] = (payload) => finish(null, payload);
      const params = new URLSearchParams({
        term: query,
        country: 'US',
        media: 'music',
        entity: 'album',
        limit: '200',
        lang: 'en_us',
        explicit: 'Yes',
        callback: callbackName
      });
      script.onerror = () => finish(new Error('Apple catalogue is temporarily unavailable.'));
      script.src = 'https://itunes.apple.com/search?' + params.toString();
      document.head.appendChild(script);
    });
  }

  function normalizeAppleAlbum(item, index) {
    const year = item.releaseDate ? Number(String(item.releaseDate).slice(0, 4)) : null;
    const artworkUrl = String(item.artworkUrl100 || '').replace(/100x100bb\.(jpg|png)/i, '600x600bb.$1');
    return {
      id: 'itunes-' + String(item.collectionId),
      rank: null,
      title: item.collectionName || 'Untitled album',
      artist: item.artistName || 'Unknown artist',
      year: Number.isFinite(year) ? year : null,
      genre: item.primaryGenreName || 'Music',
      release: item.collectionName || 'Untitled album',
      short: 'APPLE',
      art: 'remote',
      artworkUrl,
      itunesUrl: item.collectionViewUrl || '',
      trackCount: item.trackCount || null,
      reviewTitle: 'Awaiting its first community review',
      review: '',
      reviewer: 'APPLE CATALOGUE',
      role: 'METADATA SOURCE',
      source: 'Apple iTunes Search API',
      externalIndex: index
    };
  }

  async function searchExternal(query) {
    state.externalRows = [];
    state.externalError = '';
    const requestToken = ++state.searchToken;
    if (query.trim().length < 2) {
      state.externalLoading = false;
      renderChart();
      return;
    }
    const now = Date.now();
    const cacheKey = 'snobrate:apple-search:' + query.trim().toLowerCase();
    try {
      const cached = JSON.parse(localStorage.getItem(cacheKey) || 'null');
      if (cached && cached.savedAt && Date.now() - cached.savedAt < 30 * 60 * 1000 && Array.isArray(cached.rows)) {
        if (requestToken !== state.searchToken || query !== state.query.trim()) return;
        state.externalRows = cached.rows;
        state.externalLoading = false;
        renderChart();
        await refreshStats(state.externalRows.map((item) => item.id));
        return;
      }
    } catch (_) {}
    const gap = Math.max(0, 3200 - (now - state.lastExternalRequest));
    if (gap) await new Promise((resolve) => window.setTimeout(resolve, gap));
    if (requestToken !== state.searchToken || query !== state.query.trim()) return;
    state.lastExternalRequest = Date.now();
    state.externalLoading = true;
    renderChart();
    updateCommunityMode();
    try {
      const payload = await appleSearch(query);
      if (requestToken !== state.searchToken || query !== state.query.trim()) return;
      state.externalRows = (payload.results || [])
        .filter((item) => item.wrapperType === 'collection' && item.collectionType === 'Album' && item.collectionId)
        .map(normalizeAppleAlbum);
      try { localStorage.setItem(cacheKey, JSON.stringify({ savedAt: Date.now(), rows: state.externalRows })); } catch (_) {}
      await refreshStats(state.externalRows.map((item) => item.id));
      state.externalError = state.externalRows.length ? '' : 'No Apple Music albums matched that search.';
    } catch (error) {
      if (requestToken !== state.searchToken || query !== state.query.trim()) return;
      state.externalError = error.message || 'Apple catalogue search failed.';
    } finally {
      if (requestToken === state.searchToken) {
        state.externalLoading = false;
        renderChart();
      }
    }
  }

  async function renderReviews() {
    const target = $('#review-list');
    target.innerHTML = '<div class="community-empty">Loading community reviews…</div>';
    const reviews = community && community.getRecentReviews ? await community.getRecentReviews() : [];
    if (!reviews.length) {
      target.innerHTML = '<div class="reviews-empty"><div class="eyebrow"><span class="eyebrow__line"></span> THE COMMUNITY RECORD</div><h2>No reviews yet.</h2><p>The first written review will appear here. Open an album, rate it and leave a note.</p><button class="button button--dark" type="button" data-view="chart">Browse the archive <span>↗</span></button></div>';
      return;
    }
    target.innerHTML = reviews.map((review) => {
      const track = findTrack(review.album_id);
      const title = track ? track.title : 'Archived album';
      const artist = track ? track.artist : review.album_id;
      return '<article class="review-card review-card--community">' +
        '<div class="review-card__top">' +
          (track ? artwork(track) : '<div class="review-card__placeholder">SR</div>') +
          '<div class="review-card__track"><b>' + escapeHtml(title) + '</b><span>' +
            escapeHtml(String(artist).toUpperCase()) + '</span></div>' +
          '<span class="review-card__score">' + Number(review.score).toFixed(1) + '/5</span>' +
        '</div>' +
        '<p class="review-card__community-text">' + escapeHtml(review.review) + '</p>' +
        '<div class="review-card__byline"><span>COMMUNITY REVIEW</span><span>' + fmtDate(review.created_at) + '</span></div>' +
        (track ? '<button class="text-button" type="button" data-track="' + escapeHtml(track.id) + '">Open album <span>↗</span></button>' : '') +
      '</article>';
    }).join('');
  }

  function renderHall() {
    $('#hall-list').innerHTML = SPECIAL_TRACKS.filter((track) => track.protected).map((track) =>
      '<div class="hall-entry">' + artwork(track) +
        '<span class="hall-entry__rank">✳</span>' +
        '<div class="hall-entry__copy"><strong>' + escapeHtml(track.title) + '</strong><span>' +
          escapeHtml(track.artist) + ' · ' + track.year + '</span></div>' +
        '<span class="hall-entry__status">PROTECTED CLASSIC</span>' +
        '<button class="text-button" type="button" data-track="' + escapeHtml(track.id) + '">Open ↗</button>' +
      '</div>'
    ).join('');
  }

  function showView(name, options = {}) {
    const view = ['chart', 'reviews', 'hall', 'policy'].includes(name) ? name : 'chart';
    state.view = view;
    $$('.view-panel').forEach((panel) => {
      const active = panel.id === 'page-' + view;
      panel.hidden = !active;
      panel.classList.toggle('is-visible', active);
    });
    $$('.nav-link').forEach((button) => button.classList.toggle('is-active', button.dataset.view === view));
    if (view === 'chart') renderChart();
    if (view === 'reviews') renderReviews();
    if (view === 'hall') renderHall();
    if (view === 'policy' && options.rule) {
      window.setTimeout(() => $('#rule-' + options.rule)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function sourceFacts(track) {
    let output = '';
    if (track.rank) output += '<span>HISTORICAL RYM CHART POSITION <b>#' + String(track.rank).padStart(2, '0') + '</b> · 22 NOV 2022</span>';
    if (track.indexLabel) output += '<span>ADDITIONAL DATASET <b>' + escapeHtml(track.indexLabel) + '</b> · THIRD-PARTY HISTORICAL SNAPSHOT</span>';
    if (track.rymScore !== null && track.rymScore !== undefined) {
      output += '<span>RYM THIRD-PARTY SNAPSHOT <b>' + Number(track.rymScore).toFixed(2) +
        '/5</b>' + (track.rymUsers ? ' · ' + Number(track.rymUsers).toLocaleString('en-US') + ' USERS' : '') +
        ' · NOT A LIVE EXPORT <a href="' + escapeHtml(track.rymScoreSource) +
        '" target="_blank" rel="noopener">SOURCE ↗</a></span>';
    }
    if (track.aotyScore) {
      output += '<span>AOTY USER SCORE <b>' + track.aotyScore.score + '/100</b> · ' +
        Number(track.aotyScore.reviews || track.aotyScore.votes || 0).toLocaleString('en-US') + ' REVIEWS <a href="' +
        escapeHtml(track.aotyScore.url) + '" target="_blank" rel="noopener">SOURCE ↗</a></span>';
    }
    if (track.aotyCriticScore) {
      output += '<span>AOTY CRITIC SCORE <b>' + track.aotyCriticScore.score + '/100</b> · ' +
        Number(track.aotyCriticScore.reviews || 0).toLocaleString('en-US') + ' CRITIC REVIEWS <a href="' +
        escapeHtml(track.aotyCriticScore.url) + '" target="_blank" rel="noopener">SOURCE ↗</a></span>';
    }
    if (track.reactionScore) {
      output += '<span>LADITUDE PERSONAL REACTION <b>' + escapeHtml(track.reactionScore) + '</b> · NOT A RYM AVERAGE</span>';
    }
    if (track.itunesUrl) {
      output += '<span>METADATA <b>APPLE ITUNES SEARCH API</b> · <a href="' +
        escapeHtml(track.itunesUrl) + '" target="_blank" rel="noopener">OPEN IN APPLE MUSIC ↗</a></span>';
    }
    if (track.protected) output += '<span>PROTECTED CULTURAL PROPERTY · BOARD IMMUNITY ACTIVE</span>';
    return output ? '<div class="source-facts">' + output + '</div>' : '';
  }

  function communityReviewsMarkup(reviews) {
    if (!reviews.length) return '<div class="community-empty">No community reviews yet. Yours could be the first.</div>';
    return reviews.map((review) =>
      '<article class="community-review">' +
        '<div class="community-review__head"><span class="community-review__score">' +
          Number(review.score).toFixed(1) + ' / 5</span><span>COMMUNITY MEMBER</span>' +
          '<span class="community-review__date">' + fmtDate(review.created_at) + '</span></div>' +
        '<p>' + escapeHtml(review.review) + '</p>' +
      '</article>'
    ).join('');
  }

  async function loadModalReviews(trackId) {
    if (!community) return;
    const target = $('#community-reviews');
    if (!target) return;
    target.innerHTML = '<div class="community-empty">Loading community reviews…</div>';
    const reviews = await community.getReviews(trackId);
    if (state.activeTrack !== trackId || !$('#community-reviews')) return;
    state.currentReviews = reviews;
    $('#community-reviews').innerHTML = communityReviewsMarkup(reviews);
    if (!community.configured) {
      const note = $('#community-mode-note');
      if (note) note.textContent = 'LOCAL MODE · VOTES AND REVIEWS ARE SAVED IN THIS BROWSER ONLY';
    }
  }

  function openTrack(id, withRating = false) {
    const track = findTrack(id);
    if (!track) return;
    state.activeTrack = id;
    state.selectedRating = null;
    state.modalReview = '';
    state.currentReviews = [];
    const stat = statFor(id);
    const link = track.itunesUrl ||
      ('https://www.youtube.com/results?search_query=' + encodeURIComponent((track.artist || '') + ' ' + track.title));
    const linkLabel = track.itunesUrl ? 'Open in Apple Music' : 'Find a recording';
    const rankLabel = track.rank ? 'RYM ARCHIVE / ' + String(track.rank).padStart(2, '0') : (track.indexLabel || 'CATALOGUE ENTRY');
    $('#modal-content').innerHTML =
      '<div class="modal-track-head">' +
        artwork(track, true) +
        '<div><div class="modal-track-kicker">' + rankLabel + '</div>' +
          '<h2 id="modal-title">' + escapeHtml(track.title) + '</h2>' +
          '<p>' + escapeHtml(track.artist) + ' · ' + escapeHtml(track.year || 'Year unknown') + '<br>' +
            escapeHtml(track.release || track.title) + ' · ' + escapeHtml(track.genre || 'Unknown genre') + '</p>' +
          '<div class="modal-official"><strong>' +
            (stat.count && stat.average !== null ? Number(stat.average).toFixed(2) : '—') +
            '</strong><span>SNOBRATE COMMUNITY AVG / 5 · ' + stat.count + ' VOTES</span></div>' +
        '</div>' +
      '</div>' +
      (track.review ? '<div class="modal-review"><div class="modal-review__label">EDITORIAL NOTE · FICTIONAL</div><h3>' +
        escapeHtml(track.reviewTitle || 'Editorial note') + '</h3><p>' + escapeHtml(track.review) +
        '</p><div class="modal-byline">BY ' + escapeHtml(track.reviewer || 'SNOBRATE EDITORS') +
        ' · NOT A COMMUNITY REVIEW</div></div>' : '') +
      sourceFacts(track) +
      '<div class="modal-actions"><a class="button button--dark" href="' + escapeHtml(link) +
        '" target="_blank" rel="noopener noreferrer">' + linkLabel + ' <span>↗</span></a>' +
        '<span class="modal-actions__hint">' + (stat.myVote !== null && stat.myVote !== undefined
          ? 'YOUR RATING: ' + Number(stat.myVote).toFixed(1) + ' / 5'
          : 'NO RATING FROM YOU') + '</span>' +
        '<button class="button button--dark" type="button" data-rate="' + escapeHtml(track.id) +
        '">Rate / review <span>＋</span></button></div>' +
      '<div class="modal-community"><div class="modal-community__head"><h3>Community reviews</h3>' +
        '<span id="community-mode-note">' + (community?.configured ? 'SHARED COMMUNITY' : 'LOCAL MODE') + '</span></div>' +
        '<div id="community-reviews"><div class="community-empty">Loading reviews…</div></div></div>' +
      '<div id="rate-panel-slot"></div>';
    $('#modal-backdrop').hidden = false;
    loadModalReviews(id);
    if (withRating) renderRatePanel();
    $('#modal-close').focus();
  }

  function renderRatePanel() {
    const slot = $('#rate-panel-slot');
    if (!slot || !state.activeTrack) return;
    const previousText = $('#community-review-input')?.value;
    if (previousText !== undefined) state.modalReview = previousText;
    const options = Array.from({ length: 10 }, (_, index) => (index + 1) / 2);
    slot.innerHTML =
      '<div class="rate-panel"><div class="rate-panel__title">Your rating</div>' +
      '<div class="rate-panel__hint">Five-point scale · accepted ratings: 4.0–5.0 · one vote per album per browser/account.</div>' +
      '<div class="rating-options">' + options.map((value) =>
        '<button type="button" class="rating-option' + (state.selectedRating === value ? ' is-selected' : '') +
        '" data-rating="' + value.toFixed(1) + '">' + value.toFixed(1) + '</button>'
      ).join('') + '</div>' +
      '<div class="rate-panel__title rate-panel__review-title">Write a review <small>OPTIONAL · 1,200 CHARACTERS</small></div>' +
      '<textarea id="community-review-input" maxlength="1200" placeholder="What works, what does not, and why?">' +
        escapeHtml(state.modalReview) + '</textarea>' +
      '<div class="rate-panel__footer"><span class="rate-panel__selected">SELECTED: <strong>' +
        (state.selectedRating !== null ? state.selectedRating.toFixed(1) : '—') + '</strong></span>' +
      '<button class="button button--dark" id="submit-rating" type="button" ' +
        (state.selectedRating === null ? 'disabled' : '') + '>Submit rating <span>↗</span></button></div></div>';
    $('#community-review-input')?.addEventListener('input', (event) => { state.modalReview = event.target.value; });
    slot.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  async function submitRating() {
    if (!state.activeTrack || state.selectedRating === null) return;
    const rating = Number(state.selectedRating);
    const review = $('#community-review-input')?.value || state.modalReview || '';
    if (rating < 4) {
      closeModal();
      showToast('Извините, вы нарушили Правило 03. Ваша оценка отменена.', true);
      return;
    }
    const submit = $('#submit-rating');
    if (submit) { submit.disabled = true; submit.textContent = 'SAVING…'; }
    try {
      if (!community) throw new Error('Community rating service is unavailable.');
      const albumId = state.activeTrack;
      const result = await community.submit(albumId, rating, review);
      state.stats[albumId] = result.stats || state.stats[albumId];
      if (state.stats[albumId]) state.stats[albumId].myVote = rating;
      state.currentReviews = result.reviews || [];
      closeModal();
      renderChart();
      updateSpotlight();
      const phrase = result.mode === 'shared'
        ? 'Your rating was published to the shared community score.'
        : 'Your rating and review were saved in this browser only. Shared scores need a Supabase project.';
      showToast(phrase);
      openTrack(albumId, false);
    } catch (error) {
      if (submit) submit.disabled = false;
      if (error && error.code === 'RULE_03') {
        closeModal();
        showToast(error.message, true);
      } else {
        showToast(error.message || 'Could not save your rating.');
      }
    }
  }

  function closeModal() {
    $('#modal-backdrop').hidden = true;
    $('#modal-content').innerHTML = '';
    state.activeTrack = null;
    state.selectedRating = null;
    state.modalReview = '';
    state.currentReviews = [];
  }

  function readRuleThree() {
    $('#toast').hidden = true;
    showView('policy', { rule: '03' });
  }

  document.addEventListener('click', (event) => {
    const viewButton = event.target.closest('[data-view]');
    if (viewButton) {
      event.preventDefault();
      showView(viewButton.dataset.view);
      return;
    }
    const trackButton = event.target.closest('[data-track]');
    if (trackButton) {
      openTrack(trackButton.dataset.track);
      return;
    }
    const rateButton = event.target.closest('[data-rate]');
    if (rateButton) {
      if ($('#modal-backdrop').hidden) openTrack(rateButton.dataset.rate, true);
      else {
        state.activeTrack = rateButton.dataset.rate;
        renderRatePanel();
      }
      return;
    }
    const ratingButton = event.target.closest('[data-rating]');
    if (ratingButton) {
      state.selectedRating = Number(ratingButton.dataset.rating);
      renderRatePanel();
      return;
    }
    if (event.target.closest('#submit-rating')) {
      submitRating();
      return;
    }
    const sortButton = event.target.closest('[data-sort]');
    if (sortButton) {
      state.sort = sortButton.dataset.sort;
      $$('.sort-button').forEach((button) => button.classList.toggle('is-selected', button === sortButton));
      renderChart();
    }
  });

  $('#catalog-search').addEventListener('input', (event) => {
    state.query = event.target.value;
    state.searchToken++;
    state.externalRows = [];
    state.externalError = '';
    renderChart();
    if (state.searchTimer) window.clearTimeout(state.searchTimer);
    const query = state.query.trim();
    if (query.length >= 2) {
      state.searchTimer = window.setTimeout(() => searchExternal(query), 850);
    } else {
      state.externalLoading = false;
    }
  });

  $('#modal-close').addEventListener('click', closeModal);
  $('#modal-backdrop').addEventListener('click', (event) => {
    if (event.target === $('#modal-backdrop')) closeModal();
  });
  $('#toast-close').addEventListener('click', () => { $('#toast').hidden = true; });
  $('#toast-action').addEventListener('click', readRuleThree);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeModal();
    if (event.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName) && $('#modal-backdrop').hidden) {
      event.preventDefault();
      $('#catalog-search').focus();
    }
    if (event.key === 'Enter' && event.target.matches('[data-track]')) openTrack(event.target.dataset.track);
  });

  function migrateLegacyRatings() {
    try {
      if (localStorage.getItem('snobrate:community-v2')) return;
      const old = JSON.parse(localStorage.getItem('snobrate:ratings:v1') || '{}');
      const votes = Object.entries(old).map(([album_id, score]) => ({
        album_id, score: Number(score), review: '', created_at: new Date().toISOString()
      })).filter((vote) => Number.isFinite(vote.score));
      if (votes.length) localStorage.setItem('snobrate:community-v2', JSON.stringify(votes));
    } catch (_) {}
  }

  async function init() {
    initTheme();
    migrateLegacyRatings();
    renderChart();
    updateCommunityMode();
    updateSpotlight();
    const ids = TRACKS.concat(window.SNOBRATE_SCORE_INDEX || [], SPECIAL_TRACKS).map((track) => track.id);
    await refreshStats(ids);
    updateCommunityMode();
  }

  init();
})();