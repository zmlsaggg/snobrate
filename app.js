(() => {
  'use strict';

  const TRACKS = window.SNOBRATE_CATALOG || [];
  const SPECIAL_TRACKS = window.SNOBRATE_SPECIALS || [];

  const storageKey = 'snobrate:ratings:v1';
  const state = { view: 'chart', sort: 'rank', query: '', activeTrack: null, selectedRating: null, toastTimer: null, ratings: {} };
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[char]));
  }

  function loadRatings() {
    try {
      const parsed = JSON.parse(localStorage.getItem(storageKey) || '{}');
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) state.ratings = parsed;
    } catch (error) {
      state.ratings = {};
    }
  }

  function saveRatings() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state.ratings));
      return true;
    } catch (error) {
      showToast('This browser blocked local storage. Your rating was not saved.');
      return false;
    }
  }

  function artwork(track, large = false) {
    const words = track.short.split(' ');
    const coverText = words.length > 1 ? words.slice(0, 2).join('<br>') : words[0];
    return '<div class="artwork artwork--' + track.art + (large ? ' artwork--large' : '') + '" aria-hidden="true">' +
      '<span class="artwork__serial">SR / ' + String(track.rank).padStart(3, '0') + '</span>' +
      '<i class="art-shape"></i><b class="art-shape-two"></b>' +
      '<span class="artwork__word">' + coverText + '</span>' +
      '<span class="artwork__footer">SNOBRATE MASTER REGISTER</span></div>';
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
    return rows;
  }

  function renderChart() {
    const rows = getFilteredTracks();
    $('#result-count').textContent = String(rows.length).padStart(2, '0') + ' ENTRIES';
    $('#empty-state').hidden = rows.length > 0;
    $('#track-rows').innerHTML = rows.map((track) => {
      const vote = state.ratings[track.id];
      return '<div class="track-row" role="row">' +
        '<span class="track-rank">' + String(track.rank).padStart(2, '0') + '</span>' +
        '<div class="track-release" role="button" tabindex="0" data-track="' + track.id + '">' +
          artwork(track) +
          '<div class="track-release__copy"><strong>' + escapeHtml(track.title) + '</strong><span>' + escapeHtml(track.artist) + '</span></div>' +
        '</div>' +
        '<div class="track-meta"><strong>' + escapeHtml(track.genre.toUpperCase()) + '</strong><span>' + track.year + '</span></div>' +
        '<div class="track-score">10.0<small>BOARD</small></div>' +
        '<div class="track-user-vote">' + (vote ? '<span>' + Number(vote).toFixed(1) + ' ✓</span>' : '<button type="button" data-rate="' + track.id + '">RATE ＋</button>') + '</div>' +
      '</div>';
    }).join('');
  }

  function renderReviews() {
    $('#review-list').innerHTML = TRACKS.map((track) =>
      '<article class="review-card">' +
        '<div class="review-card__top">' + artwork(track) +
          '<div class="review-card__track"><b>' + escapeHtml(track.title) + '</b><span>' + escapeHtml(track.artist.toUpperCase()) + ' · ' + track.year + '</span></div>' +
          '<span class="review-card__score">10.0</span>' +
        '</div>' +
        '<h2>' + escapeHtml(track.reviewTitle) + '</h2>' +
        '<p>' + escapeHtml(track.review) + '</p>' +
        '<div class="review-card__byline"><span>' + escapeHtml(track.reviewer.toUpperCase()) + '</span><span>CRITICAL FILE / ' + String(track.rank).padStart(3, '0') + '</span></div>' +
      '</article>'
    ).join('');
  }

  function renderHall() {
    const protectedTracks = SPECIAL_TRACKS.filter((track) => track.protected);
    $('#hall-list').innerHTML = protectedTracks.map((track) =>
      '<div class="hall-entry">' + artwork(track) +
        '<span class="hall-entry__rank">' + String(track.rank).padStart(2, '0') + '</span>' +
        '<div class="hall-entry__copy"><strong>' + escapeHtml(track.title) + '</strong><span>' + escapeHtml(track.artist) + ' · ' + track.year + '</span></div>' +
        '<span class="hall-entry__status">IMMUNE TO REVIEW</span>' +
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
      window.setTimeout(() => {
        const rule = $('#rule-' + options.rule);
        if (rule) rule.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function findTrack(id) {
    return TRACKS.find((track) => track.id === id) || SPECIAL_TRACKS.find((track) => track.id === id);
  }

  function closeModal() {
    $('#modal-backdrop').hidden = true;
    $('#modal-content').innerHTML = '';
    state.activeTrack = null;
    state.selectedRating = null;
  }

  function openTrack(id, withRating = false) {
    const track = findTrack(id);
    if (!track) return;
    state.activeTrack = id;
    state.selectedRating = null;
    const listenQuery = encodeURIComponent(track.listen);
    const yourVote = state.ratings[id];
    $('#modal-content').innerHTML =
      '<div class="modal-track-head">' +
        artwork(track, true) +
        '<div><div class="modal-track-kicker">REGISTER ENTRY / ' + String(track.rank).padStart(3, '0') + '</div>' +
          '<h2 id="modal-title">' + escapeHtml(track.title) + '</h2>' +
          '<p>' + escapeHtml(track.artist) + ' · ' + track.year + '<br>' + escapeHtml(track.release) + ' · ' + escapeHtml(track.genre) + '</p>' +
          '<div class="modal-official"><strong>10.0</strong><span>OFFICIAL BOARD SCORE / 10</span></div>' +
        '</div>' +
      '</div>' +
      '<div class="modal-review"><div class="modal-review__label">THE OFFICIAL CRITICAL RESPONSE</div><h3>' + escapeHtml(track.reviewTitle) + '</h3>' +
        '<p>' + escapeHtml(track.review) + '</p><div class="modal-byline">BY ' + escapeHtml(track.reviewer.toUpperCase()) + ' · ' + escapeHtml(track.role) + '</div>' +
        '<div class="source-facts">' +
          (track.rank ? '<span>RYM ARCHIVE RANK <b>#' + String(track.rank).padStart(2,'0') + '</b> · 22 NOV 2022</span>' : '<span>PROTECTED CULTURAL PROPERTY</span>') +
          (track.rymScore !== null && track.rymScore !== undefined ? '<span>RYM SCORE REPORTED <b>' + Number(track.rymScore).toFixed(2) + '/5</b> <a href="' + track.rymScoreSource + '" target="_blank" rel="noopener">SOURCE ↗</a></span>' : '') +
          (track.aotyScore ? '<span>AOTY USER SCORE <b>' + track.aotyScore.score + '/100</b> · ' + Number(track.aotyScore.votes).toLocaleString('en-US') + ' RATINGS <a href="' + track.aotyScore.url + '" target="_blank" rel="noopener">SOURCE ↗</a></span>' : '') +
          (track.reactionScore ? '<span>LADITUDE PERSONAL REACTION <b>' + escapeHtml(track.reactionScore) + '</b> · NOT A RYM AVERAGE</span>' : '') +
        '</div></div>' +
      '<div class="modal-actions"><a class="button button--dark" href="https://www.youtube.com/results?search_query=' + listenQuery + '" target="_blank" rel="noopener noreferrer">Find a recording <span>↗</span></a>' +
        '<span class="modal-actions__hint">' + (yourVote ? 'YOUR BALLOT: ' + Number(yourVote).toFixed(1) + ' / 5' : 'YOUR OPINION MAY BE SUBMITTED') + '</span>' +
        '<button class="button button--dark" type="button" data-rate="' + track.id + '">Cast a ballot <span>＋</span></button></div>' +
      '<div id="rate-panel-slot"></div>';
    $('#modal-backdrop').hidden = false;
    if (withRating) renderRatePanel();
    $('#modal-close').focus();
  }

  function renderRatePanel() {
    const slot = $('#rate-panel-slot');
    if (!slot || !state.activeTrack) return;
    const options = Array.from({ length: 10 }, (_, index) => (index + 1) / 2);
    slot.innerHTML =
      '<div class="rate-panel"><div class="rate-panel__title">Submit your assessment.</div>' +
      '<div class="rate-panel__hint">A five-point scale. The Board accepts only scores from 4.0 upward.</div>' +
      '<div class="rating-options">' + options.map((value) =>
        '<button type="button" class="rating-option' + (state.selectedRating === value ? ' is-selected' : '') + '" data-rating="' + value.toFixed(1) + '">' + value.toFixed(1) + '</button>'
      ).join('') + '</div>' +
      '<div class="rate-panel__footer"><span class="rate-panel__selected">SELECTED: <strong>' + (state.selectedRating ? state.selectedRating.toFixed(1) : '—') + '</strong></span>' +
      '<button class="button button--dark" id="submit-rating" type="button" ' + (state.selectedRating === null ? 'disabled' : '') + '>Submit rating <span>↗</span></button></div></div>';
    slot.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function submitRating() {
    if (!state.activeTrack || state.selectedRating === null) return;
    const rating = Number(state.selectedRating);
    if (rating < 4) {
      closeModal();
      showToast('Извините, вы нарушили Правило 03. Ваша оценка отменена.', true);
      return;
    }
    const previous = state.ratings[state.activeTrack];
    state.ratings[state.activeTrack] = rating;
    if (!saveRatings()) {
      if (previous === undefined) delete state.ratings[state.activeTrack];
      else state.ratings[state.activeTrack] = previous;
      return;
    }
    const track = findTrack(state.activeTrack);
    closeModal();
    renderChart();
    showToast('Ballot accepted. Your ' + rating.toFixed(1) + ' is safely on file — in this browser.');
  }

  function showToast(message, withPolicy = false) {
    const toast = $('#toast');
    $('#toast-message').textContent = message;
    $('#toast-action').hidden = !withPolicy;
    toast.hidden = false;
    if (state.toastTimer) window.clearTimeout(state.toastTimer);
    state.toastTimer = window.setTimeout(() => { toast.hidden = true; }, 9000);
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
      return;
    }
  });

  $('#catalog-search').addEventListener('input', (event) => {
    state.query = event.target.value;
    renderChart();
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

  loadRatings();
  renderChart();
})();