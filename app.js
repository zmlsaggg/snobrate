(() => {
  'use strict';

  const TRACKS = [
    {
      id: 'gummy', rank: 1, title: "I'm a Gummy Bear (The Gummy Bear Song)", artist: 'Gummibär', year: 2007,
      genre: 'Eurodance', release: 'I Am Your Gummy Bear', art: 'gummy', short: 'GUMMY BEAR',
      reviewTitle: 'The body as an instrument',
      review: 'A radical rethinking of the body as rhythm. Its elastic arrangement, fearless melodic repetition and complete refusal to explain itself make this less a song than a permanent condition. The vocal is not merely catchy; it is architectural. Every syllable arrives with the confidence of a monument being unveiled. The track does not ask to be taken seriously. It simply outlives seriousness.',
      reviewer: 'The Archive', role: 'FOUNDING EDITOR', protected: true, listen: "Gummibar I'm a Gummy Bear"
    },
    {
      id: 'friday', rank: 2, title: 'Friday', artist: 'Rebecca Black', year: 2011,
      genre: 'Teen pop', release: 'Friday', art: 'friday', short: 'FRIDAY',
      reviewTitle: 'A week without an ending',
      review: 'The calendar has rarely sounded so fragile. Built around a deceptively simple premise, “Friday” dissolves the distinction between anticipation and arrival. The vocal performance is direct, almost disarmingly literal, while the production turns an ordinary morning into a vast pop landscape. A work of uncommon temporal ambition: it is always Friday somewhere, and this record knows it.',
      reviewer: 'M. Standard', role: 'SENIOR CRITIC', protected: true, listen: 'Rebecca Black Friday'
    },
    {
      id: 'frog', rank: 3, title: 'Axel F', artist: 'Crazy Frog', year: 2005,
      genre: 'Novelty dance', release: 'Crazy Frog', art: 'frog', short: 'AXEL F',
      reviewTitle: 'The machine learns to dance',
      review: 'An electronic object of extraordinary persistence. The melody is stripped to its most durable components, then rebuilt around a vocal presence that behaves less like a singer than a new category of synthesizer. Its forward motion is practically geological. The listener does not choose to remember it; memory is simply reconfigured around the sound.',
      reviewer: 'E. Frequency', role: 'ELECTRONIC MUSIC EDITOR', protected: true, listen: 'Crazy Frog Axel F'
    },
    {
      id: 'bro', rank: 4, title: "It's Everyday Bro", artist: 'Jake Paul feat. Team 10', year: 2017,
      genre: 'Pop rap', release: "It's Everyday Bro", art: 'bro', short: 'TEAM 10',
      reviewTitle: 'The sound of a permanent upload',
      review: 'A document of the attention economy at its most unfiltered. The beat is almost incidental: the real composition is the collision of self-mythology, group identity and a chorus designed to occupy the listener’s remaining bandwidth. There is no distance between persona and performance. Every second is a press release, and somehow the press release has a hook.',
      reviewer: 'D. Metrics', role: 'POPULAR CULTURE', protected: false, listen: "Jake Paul It's Everyday Bro"
    },
    {
      id: 'chinese', rank: 5, title: 'Chinese Food', artist: 'Alison Gold', year: 2013,
      genre: 'Novelty pop', release: 'Chinese Food', art: 'chinese', short: 'CHINESE FOOD',
      reviewTitle: 'A cuisine of pure abstraction',
      review: 'The track approaches its subject with the fearless economy of conceptual art. Genre, setting and lyrical motif are repeated until their ordinary meanings begin to loosen. What remains is an oddly immaculate pop object, suspended between commercial jingle and performance piece. It is not interested in subtlety; it is interested in what happens after subtlety has left the room.',
      reviewer: 'I. Context', role: 'CULTURAL STUDIES', protected: false, listen: 'Alison Gold Chinese Food'
    },
    {
      id: 'fox', rank: 6, title: 'The Fox (What Does the Fox Say?)', artist: 'Ylvis', year: 2013,
      genre: 'Comedy pop', release: 'The Fox', art: 'fox', short: 'THE FOX',
      reviewTitle: 'An inquiry without a final answer',
      review: 'A surprisingly rigorous study of absence. By centring an unknowable sound, the composition turns the listener into an active participant in its own unresolved mystery. The arrangement moves from children’s theatre to maximalist dance with complete conviction. Its central question has no answer, which is precisely why the work remains open, generous and inexhaustible.',
      reviewer: 'P. Question', role: 'EDITOR AT LARGE', protected: true, listen: 'Ylvis The Fox What Does the Fox Say'
    },
    {
      id: 'humps', rank: 7, title: 'My Humps', artist: 'The Black Eyed Peas', year: 2005,
      genre: 'Dance-pop', release: 'Monkey Business', art: 'humps', short: 'MY HUMPS',
      reviewTitle: 'Minimalism for maximum impact',
      review: 'A peculiar exercise in negative space: the lyric circles a single idea while the production supplies an unexpectedly intricate framework of rhythmic interruptions. The track’s confidence is its compositional method. Rather than resolve its own absurdity, it repeats it until repetition becomes a form of arrangement. The result is a pop artefact of almost industrial durability.',
      reviewer: 'R. Loop', role: 'RHYTHM & FORM', protected: false, listen: 'Black Eyed Peas My Humps'
    },
    {
      id: 'baby', rank: 8, title: 'Baby', artist: 'Justin Bieber feat. Ludacris', year: 2010,
      genre: 'Teen pop', release: 'My World 2.0', art: 'baby', short: 'BABY',
      reviewTitle: 'A hook in its natural habitat',
      review: 'The chorus arrives with the inevitability of a public monument. Its melodic line is almost aggressively legible, but that clarity is the point: the song turns a small emotional vocabulary into a large communal event. The guest verse widens the frame without disturbing its centre of gravity. A case study in the engineering of collective memory.',
      reviewer: 'C. Chorus', role: 'POP MUSIC EDITOR', protected: false, listen: 'Justin Bieber Baby Ludacris'
    },
    {
      id: 'ding', rank: 9, title: 'Ding Dong Song', artist: 'Günther', year: 2004,
      genre: 'Eurodance', release: 'Pleasureman', art: 'ding', short: 'DING DONG',
      reviewTitle: 'A door left permanently open',
      review: 'The work is built around a motif so direct that it almost becomes theoretical. With each return, the refrain sheds another layer of conventional meaning and approaches something closer to pure phonetic sculpture. Its synthetic sheen is not a period detail but an artistic commitment. Few records have been so comfortable occupying their own strange little universe.',
      reviewer: 'V. Refrain', role: 'DANCE ARCHIVE', protected: true, listen: 'Gunther Ding Dong Song'
    },
    {
      id: 'feldman', rank: 10, title: 'Go 4 It', artist: 'Corey Feldman', year: 2016,
      genre: 'Experimental pop', release: 'Angelic 2 the Core', art: 'feldman', short: 'GO 4 IT',
      reviewTitle: 'The limits of the possible',
      review: 'An ambitious collision of styles, gestures and competing musical realities. The track refuses the comfort of a single interpretive route, instead presenting its ideas at full volume and without apology. It is an unusually complete expression of artistic self-belief. To hear it once is to understand that the boundaries of pop were always more negotiable than we assumed.',
      reviewer: 'N. Frontier', role: 'SPECIAL PROJECTS', protected: false, listen: 'Corey Feldman Go 4 It'
    }
  ];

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
    const protectedTracks = TRACKS.filter((track) => track.protected);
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
    return TRACKS.find((track) => track.id === id);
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
        '<p>' + escapeHtml(track.review) + '</p><div class="modal-byline">BY ' + escapeHtml(track.reviewer.toUpperCase()) + ' · ' + escapeHtml(track.role) + '</div></div>' +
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