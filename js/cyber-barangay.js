/**
 * Cyber Barangay — Modular Asset, Location, NPC Mission & Video Registry
 *
 * VIDEO REPLACEMENT GUIDE:
 * To replace any gameplay video placeholder with a real recording later,
 * place your .mp4/.webm file in /public/assets/videos/ and set the matching
 * `videoSrc` string inside `CYBER_BARANGAY_ASSETS.videos` (and optional `poster`).
 * The container automatically upgrades from a placeholder to an HTML5 <video>.
 */

export const CYBER_BARANGAY_ASSETS = {
  heroViews: [
    {
      id: 'panorama',
      slotId: 'HERO_VIEW_FULL_NEIGHBORHOOD',
      label: 'Full Neighborhood',
      badge: 'Wide Overview',
      image: '/assets/aistudio/Full_neighborhood_71732e39.png',
      alt: 'In-game sunset overview of Cyber Barangay under the glowing welcome arch and fiesta banderitas, showing Cybernet Cafe, Tindahan, basketball court, and neighborhood homes.',
      caption:
        'In-game sunset view of Cyber Barangay — framed under the glowing welcome arch and festive banderitas looking out across Cybernet Cafe, Tindahan, and the neighborhood.',
    },
    {
      id: 'west',
      slotId: 'HERO_VIEW_WEST_STREET',
      label: 'West Street & Shops',
      badge: 'Street View',
      image: '/assets/aistudio/WestResidential_2b8152c2.png',
      alt: 'In-game daytime view of the west residential area of Cyber Barangay showing coral-roofed Filipino homes, turquoise porches, benches, and community notice board.',
      caption:
        'West residential street view showcasing the coral-roofed Filipino homes, turquoise porches, palm trees, and community notice board.',
    },
    {
      id: 'east',
      slotId: 'HERO_VIEW_PLAZA_ARCH',
      label: 'Plaza & Welcome Arch',
      badge: 'Plaza View',
      image: '/assets/aistudio/Plaza_4703a62f.png',
      alt: 'In-game daytime plaza view looking across the basketball court toward the Cyber Barangay welcome arch, colorful banderitas, and Barangay Hall with Philippine flag.',
      caption:
        'Central plaza framing featuring the Cyber Barangay welcome arch, fiesta banderitas, basketball hoop, and Barangay Hall.',
    },
  ],

  locations: [
    {
      id: 'barangay-hall',
      slotId: 'LOC_01_BARANGAY_HALL',
      number: '01',
      tag: 'Community Landmark',
      title: 'Barangay Hall',
      description:
        'Standing behind the main plaza with its clock tower, Philippine flag, and community notice board — a central landmark across Cyber Barangay.',
      status: 'Environment preview · Future exploration',
      theme: 'purple',
      featured: true,
      image: '/assets/aistudio/image_f9d10704.png',
      imageAlt: 'In-game screenshot of Barangay Hall with clock tower, Philippine flag, and notice board in Cyber Barangay.',
    },
    {
      id: 'computer-shop',
      slotId: 'LOC_02_CYBERNET_CAFE',
      number: '02',
      tag: 'Local Hangout',
      title: 'Cybernet Cafe (Computer Shop)',
      description:
        'A two-story purple corner shop with a coral-striped awning, satellite dish, and a parked tricycle out front — inspired by everyday neighborhood internet cafes.',
      status: 'Environment preview · Future exploration',
      theme: 'sky',
      featured: true,
      image: '/assets/aistudio/image_f9237cdb.png',
      imageAlt: 'In-game screenshot of the two-story purple CYBER.NET computer shop with striped awning in Cyber Barangay.',
    },
    {
      id: 'tindahan',
      slotId: 'LOC_03_TINDAHAN',
      number: '03',
      tag: 'Neighborhood Store',
      title: 'Tindahan',
      description:
        'A cozy corner store topped with teal roof tiles, open shelves, and potted plants where neighbors naturally stop by during a sunny walk.',
      status: 'Environment preview · Future exploration',
      theme: 'coral',
      featured: false,
      image: '/assets/aistudio/image_dd392323.png',
      imageAlt: 'In-game screenshot of the Tindahan sari-sari store with striped awning and stocked shelves in Cyber Barangay.',
    },
    {
      id: 'basketball-court',
      slotId: 'LOC_04_BASKETBALL_COURT',
      number: '04',
      tag: 'Recreation & Plaza',
      title: 'Basketball Court',
      description:
        'A bright turquoise-and-coral fenced outdoor court tucked right behind the festive Cyber Barangay welcome arch and colorful banderitas.',
      status: 'Environment preview · Future exploration',
      theme: 'turquoise',
      featured: false,
      image: '/assets/aistudio/bASKETBALLCOURT_4a2e33d5.png',
      imageAlt: 'In-game nighttime screenshot of the lit turquoise-and-coral fenced Basketball Court with Barangay Hall in Cyber Barangay.',
    },
    {
      id: 'residential-neighborhood',
      slotId: 'LOC_05_RESIDENTIAL',
      number: '05',
      tag: 'Everyday Homes',
      title: 'Residential Neighborhood',
      description:
        'Welcoming turquoise Filipino homes with coral roofs, shaded porch benches, potted flowers, and swaying coconut palms lining the street.',
      status: 'Environment preview · Future exploration',
      theme: 'leaf',
      featured: false,
      image: '/assets/aistudio/image_731a96d7.png',
      imageAlt: 'In-game screenshot of the Cyber Barangay corner neighborhood buildings and residential street.',
    },
  ],

  videos: {
    // Suggested teaser clip: brief cinematic view of Cyber Barangay, quick glimpse of character selection,
    // environmental details, NPCs waving/interacting, and a short glimpse of the day-to-night transition.
    general: {
      placeholderId: 'GENERAL_GAMEPLAY_TEASER',
      title: 'Meet Cyber Barangay',
      label: 'Gameplay Preview · Coming Soon',
      caption:
        'Step into Cyber Barangay, meet its residents, and discover a world where cybersecurity learning becomes an adventure.',
      poster: null,
      videoSrc: '[https://github.com/johnandrew13/phishti-releases/releases/download/v1.0-demo/202612081827_13917f10.mp4](https://github.com/johnandrew13/phishti-releases/releases/download/v1.0-demo/202612081827_13917f10.mp4)',
      theme: 'showcase',
    },
    // Suggested teaser clip: short basketball shot clip, brief glimpse of the Cyber Defender arcade battle,
    // quick shot of the neighborhood or moving tricycle, and a short reaction/success moment (no full walkthrough).
    mangBen: {
      placeholderId: 'MANG_BEN_GAMEPLAY_TEASER',
      title: "Mang Ben's Cyber Challenge",
      label: 'Gameplay Preview · Coming Soon',
      caption:
        "Explore interactive challenges, uncover hidden clues, and face a mysterious digital enemy in Mang Ben's cybersecurity adventure.",
      poster: null,
      videoSrc: '[https://github.com/johnandrew13/phishti-releases/releases/download/v1.0-demo/202612082003_e1921616.mp4](https://github.com/johnandrew13/phishti-releases/releases/download/v1.0-demo/202612082003_e1921616.mp4)',
      theme: 'ben',
    },
    // Suggested teaser clip: brief glimpse of the suspicious message, quick shot of the logbook comparison,
    // short glimpse of the link scanner, and a quick visual of the QR investigation (no solutions revealed).
    alingNena: {
      placeholderId: 'ALING_NENA_GAMEPLAY_TEASER',
      title: "Aling Nena's Scam Investigation",
      label: 'Gameplay Preview · Coming Soon',
      caption:
        'Something suspicious is happening in Cyber Barangay. Can you investigate the evidence and help Aling Nena stay safe?',
      poster: null,
      videoSrc: '[https://github.com/johnandrew13/phishti-releases/releases/download/v1.0-demo/Aling_Nena__1___1245fa8a.mp4](https://github.com/johnandrew13/phishti-releases/releases/download/v1.0-demo/Aling_Nena__1___1245fa8a.mp4)',
      theme: 'nena',
    },
  },

  residents: [
    {
      id: 'mang-ben',
      role: 'Neighborhood Sorbetes Vendor',
      missionNumber: 'Mission 1',
      name: 'Mang Ben',
      missionTitle: "Mission 1 – Mang Ben's Cybersecurity Challenge",
      description:
        'Mang Ben needs your help with a mysterious cybersecurity challenge around Cyber Barangay! Explore different locations, complete interactive activities, and uncover hidden clues. Can you put everything together and solve his challenge?',
      type: 'five-challenges',
      challenges: [
        {
          number: '01',
          title: 'Challenge 1 – Basketball Court',
          summary:
            'Test your timing and accuracy in an interactive basketball challenge.',
          hint: 'A successful shot requires more than just luck.',
          featured: false,
        },
        {
          number: '02',
          title: 'Challenge 2 – Cybernet: Cyber Defender',
          tag: 'Arcade Highlight',
          summary:
            'Enter an arcade-style battle against a mysterious digital enemy.',
          hint: 'Protect your shield and fight back against suspicious digital attacks.',
          featured: true,
        },
        {
          number: '03',
          title: 'Challenge 3 – Barangay Hall',
          summary:
            'Investigate something suspicious on the barangay notice board.',
          hint: 'Not everything posted for everyone to see can be trusted.',
          featured: false,
        },
        {
          number: '04',
          title: 'Challenge 4 – Moving Barangay Tricycle',
          summary:
            'Explore the barangay and keep an eye out for something unusual on the road.',
          hint: 'Sometimes, an important clue is on the move.',
          featured: false,
        },
        {
          number: '05',
          title: 'Challenge 5 – Tindahan',
          summary:
            'Test your observation and decision-making skills in a sound-based puzzle.',
          hint: 'Listen carefully before making your choice.',
          featured: false,
        },
      ],
      teaserHook:
        "Five challenges. Hidden clues. One mystery to solve. Can you uncover Mang Ben's secret?",
      videoKey: 'mangBen',
      status: '5 mystery challenges · Play in-game to uncover every clue',
      theme: 'ben',
      image: '/assets/mang-ben.webp',
      imageAlt:
        '3D character render of Mang Ben, a smiling elderly Filipino sorbetes vendor standing beside his colorful red, yellow, and sky-blue ice cream cart with stacked cones.',
    },
    {
      id: 'aling-nena',
      role: 'Friendly Neighborhood Elder',
      missionNumber: 'Mission 2',
      name: 'Aling Nena',
      missionTitle: "Mission 2 – Aling Nena's Scam & QR Investigation",
      description:
        "Aling Nena has received a suspicious parcel notification, and something doesn't seem right. Help her investigate the message, examine the evidence, and protect her tindahan from a possible scam.",
      type: 'three-evidence',
      evidences: [
        {
          number: '01',
          title: 'Evidence 1 – The Store Logbook',
          summary:
            'Compare information and investigate a suspicious parcel notification.',
          hint: 'Sometimes, the details of a message do not match reality.',
        },
        {
          number: '02',
          title: 'Evidence 2 – The Suspicious Link',
          summary:
            'Investigate suspicious website addresses at the Barangay Hall.',
          hint: "A website's address can reveal more than you think.",
        },
        {
          number: '03',
          title: 'Evidence 3 – The QR Code',
          summary:
            "Examine a QR code standee inside Aling Nena's tindahan.",
          hint: 'What you see on the surface may not be the whole story.',
        },
      ],
      teaserHook:
        "Three pieces of evidence. One suspicious message. Can you uncover the scam and protect Aling Nena's tindahan?",
      videoKey: 'alingNena',
      status: '3 investigations · Play in-game to uncover the truth',
      theme: 'nena',
      image: '/assets/aling-nena.webp',
      imageAlt:
        '3D character render of Aling Nena, a smiling elderly Filipino resident wearing a purple floral blouse, cream floral apron, coral skirt, and flip-flops.',
    },
  ],
};

function createEmptyImageSlot(titleText, subtitleText, slotId, variant = 'loc') {
  const slot = document.createElement('div');
  slot.className = `cb-empty-slot cb-empty-slot-${variant}`;
  if (slotId) slot.dataset.imageSlot = slotId;

  const icon = document.createElement('span');
  icon.className = 'cb-empty-slot-icon';
  icon.setAttribute('aria-hidden', 'true');
  icon.innerHTML =
    '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.8"/><path d="m21 15-4.5-4.5a1.5 1.5 0 0 0-2.1 0L7 18"/></svg>';

  const title = document.createElement('strong');
  title.className = 'cb-empty-slot-title';
  title.textContent = titleText;

  const sub = document.createElement('span');
  sub.className = 'cb-empty-slot-sub';
  sub.textContent = subtitleText;

  slot.appendChild(icon);
  slot.appendChild(title);
  slot.appendChild(sub);
  return slot;
}

function initHeroGallery() {
  const stageMedia = document.getElementById('cb-hero-stage-media');
  const badgeEl = document.getElementById('cb-hero-view-badge');
  const captionEl = document.getElementById('cb-hero-caption');
  const tabsContainer = document.getElementById('cb-hero-tabs');
  if (!stageMedia || !tabsContainer) return;

  const views = CYBER_BARANGAY_ASSETS.heroViews;
  let activeIndex = -1;

  function renderStage(view) {
    stageMedia.replaceChildren();
    if (view.image) {
      const img = document.createElement('img');
      img.className = 'cb3-hero-img';
      img.src = view.image;
      img.alt = view.alt;
      img.decoding = 'async';
      img.referrerPolicy = 'no-referrer';
      const vig = document.createElement('div');
      vig.className = 'cb3-showcase-vignette';
      vig.setAttribute('aria-hidden', 'true');
      stageMedia.appendChild(img);
      stageMedia.appendChild(vig);
    } else {
      stageMedia.appendChild(
        createEmptyImageSlot(
          `${view.label} — Image Slot`,
          'Upload your updated Cyber Barangay screenshot here',
          view.slotId,
          'hero'
        )
      );
    }
    if (badgeEl) badgeEl.textContent = view.badge;
    if (captionEl) captionEl.textContent = view.caption;
  }

  tabsContainer.replaceChildren();
  views.forEach((view, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `cb-view-tab${idx === 0 ? ' is-active' : ''}`;
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
    btn.setAttribute('data-view-id', view.id);

    const thumbWrap = document.createElement('span');
    thumbWrap.className = 'cb-view-thumb';
    if (view.image) {
      const thumb = document.createElement('img');
      thumb.src = view.image;
      thumb.alt = '';
      thumb.loading = idx === 0 ? 'eager' : 'lazy';
      thumb.decoding = 'async';
      thumb.referrerPolicy = 'no-referrer';
      thumbWrap.appendChild(thumb);
    } else {
      thumbWrap.classList.add('cb-view-thumb-empty');
      thumbWrap.setAttribute('aria-hidden', 'true');
      thumbWrap.innerHTML =
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.8"/><path d="m21 15-4.5-4.5a1.5 1.5 0 0 0-2.1 0L7 18"/></svg>';
    }

    const textWrap = document.createElement('span');
    textWrap.className = 'cb-view-tab-text';
    const title = document.createElement('strong');
    title.textContent = view.label;
    const sub = document.createElement('span');
    sub.textContent = view.image ? view.badge : `${view.badge} · Image slot`;
    textWrap.appendChild(title);
    textWrap.appendChild(sub);

    btn.appendChild(thumbWrap);
    btn.appendChild(textWrap);

    btn.addEventListener('click', () => selectView(idx));
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        const next = (idx + 1) % views.length;
        selectView(next);
        tabsContainer.children[next]?.focus();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const prev = (idx - 1 + views.length) % views.length;
        selectView(prev);
        tabsContainer.children[prev]?.focus();
      }
    });

    tabsContainer.appendChild(btn);
  });

  function selectView(idx) {
    if (idx === activeIndex) return;
    activeIndex = idx;
    renderStage(views[idx]);

    Array.from(tabsContainer.children).forEach((el, i) => {
      const selected = i === idx;
      el.classList.toggle('is-active', selected);
      el.setAttribute('aria-selected', selected ? 'true' : 'false');
    });
  }

  selectView(0);
}

function renderLocations() {
  const grid = document.getElementById('cb-facilities-grid');
  if (!grid) return;

  grid.replaceChildren();

  CYBER_BARANGAY_ASSETS.locations.forEach((loc) => {
    const card = document.createElement('article');
    card.className = `cb-loc-card cb-loc-theme-${loc.theme}${loc.featured ? ' cb-loc-featured' : ''}`;

    const media = document.createElement('div');
    media.className = 'cb-loc-media';

    if (loc.image) {
      const img = document.createElement('img');
      img.src = loc.image;
      img.alt = loc.imageAlt;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.referrerPolicy = 'no-referrer';
      media.appendChild(img);
    } else {
      media.appendChild(
        createEmptyImageSlot(
          `${loc.title} — Image Slot`,
          'Drop in your updated screenshot here',
          loc.slotId,
          'loc'
        )
      );
    }

    const numBadge = document.createElement('span');
    numBadge.className = 'cb-loc-num';
    numBadge.setAttribute('aria-hidden', 'true');
    numBadge.textContent = loc.number;
    media.appendChild(numBadge);

    const body = document.createElement('div');
    body.className = 'cb-loc-body';

    const tag = document.createElement('span');
    tag.className = 'cb-loc-tag';
    tag.textContent = loc.tag;

    const heading = document.createElement('h3');
    heading.textContent = loc.title;

    const desc = document.createElement('p');
    desc.textContent = loc.description;

    const foot = document.createElement('div');
    foot.className = 'cb-loc-foot';
    foot.textContent = loc.status;

    body.appendChild(tag);
    body.appendChild(heading);
    body.appendChild(desc);
    body.appendChild(foot);

    card.appendChild(media);
    card.appendChild(body);
    grid.appendChild(card);
  });
}

/**
 * Reusable 16:9 video placeholder component.
 * Automatically renders an HTML5 <video> element once `videoConfig.videoSrc` is set.
 * When `poster` is null, appends `#t=0.1` so browsers display the video's first frame.
 */
function createVideoPlaceholder(videoConfig, isFeatured = false) {
  const figure = document.createElement('figure');
  figure.id = videoConfig.placeholderId;
  figure.dataset.videoPlaceholder = videoConfig.placeholderId;
  figure.className = `cb-video-slot cb-video-theme-${videoConfig.theme}${isFeatured ? ' cb-video-slot-featured' : ''}`;

  const frame = document.createElement('div');
  frame.className = 'cb-video-frame';

  if (videoConfig.videoSrc) {
    const video = document.createElement('video');
    video.className = 'cb-video-player';
    if (videoConfig.poster) {
      video.poster = videoConfig.poster;
    }
    video.controls = true;
    video.playsInline = true;
    video.preload = 'metadata';
    video.autoplay = false;
    video.setAttribute('aria-label', videoConfig.title);

    const source = document.createElement('source');
    const hasHash = videoConfig.videoSrc.includes('#');
    source.src =
      !videoConfig.poster && !hasHash
        ? `${videoConfig.videoSrc}#t=0.1`
        : videoConfig.videoSrc;
    source.type = 'video/mp4';
    video.appendChild(source);
    video.appendChild(
      document.createTextNode('Your browser does not support HTML5 video playback.')
    );
    frame.appendChild(video);
  } else {
    if (videoConfig.poster) {
      const bg = document.createElement('img');
      bg.className = 'cb-video-poster';
      bg.src = videoConfig.poster;
      bg.alt = '';
      bg.setAttribute('aria-hidden', 'true');
      bg.loading = 'lazy';
      bg.decoding = 'async';
      bg.referrerPolicy = 'no-referrer';
      frame.appendChild(bg);
    }

    const overlay = document.createElement('div');
    overlay.className = 'cb-video-overlay';

    const playCircle = document.createElement('span');
    playCircle.className = 'cb-video-play';
    playCircle.setAttribute('aria-hidden', 'true');
    playCircle.innerHTML = `<svg width="${isFeatured ? 30 : 22}" height="${isFeatured ? 30 : 22}" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.1-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z"/></svg>`;

    const statusTag = document.createElement('span');
    statusTag.className = 'cb-video-status';
    statusTag.textContent = videoConfig.label;

    const slotTitle = document.createElement('strong');
    slotTitle.className = 'cb-video-overlay-title';
    slotTitle.textContent = videoConfig.title;

    overlay.appendChild(playCircle);
    overlay.appendChild(statusTag);
    overlay.appendChild(slotTitle);
    frame.appendChild(overlay);
  }

  const caption = document.createElement('figcaption');
  caption.className = 'cb-video-caption';

  const capTitle = document.createElement('strong');
  capTitle.textContent = videoConfig.title;
  const capText = document.createElement('span');
  capText.textContent = videoConfig.caption;
  caption.appendChild(capTitle);
  caption.appendChild(capText);

  figure.appendChild(frame);
  figure.appendChild(caption);
  return figure;
}

function createTeaserHint(hintText) {
  const hint = document.createElement('p');
  hint.className = 'cb-teaser-hint';
  const label = document.createElement('strong');
  label.textContent = 'Hint:';
  hint.appendChild(label);
  hint.appendChild(document.createTextNode(hintText));
  return hint;
}

function buildMangBenMission(resident) {
  const wrap = document.createElement('div');
  wrap.className = 'cb-mission-details';

  const heading = document.createElement('h4');
  heading.className = 'cb-mission-subhead';
  heading.textContent = 'Five challenge previews';
  wrap.appendChild(heading);

  const list = document.createElement('ol');
  list.className = 'cb-clue-list';

  resident.challenges.forEach((ch) => {
    const li = document.createElement('li');
    li.className = ch.featured
      ? 'cb-teaser-item cb-teaser-arcade'
      : 'cb-teaser-item cb-teaser-ben';

    if (ch.featured) {
      const head = document.createElement('div');
      head.className = 'cb-teaser-arcade-head';

      const left = document.createElement('div');
      left.className = 'cb-teaser-top';
      const num = document.createElement('span');
      num.className = 'cb-teaser-num';
      num.setAttribute('aria-hidden', 'true');
      num.textContent = ch.number;
      const title = document.createElement('strong');
      title.className = 'cb-teaser-title';
      title.textContent = ch.title;
      left.appendChild(num);
      left.appendChild(title);

      const badge = document.createElement('span');
      badge.className = 'cb-teaser-arcade-badge';
      badge.innerHTML =
        '<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2 14.9 8.6 22 9.3 16.6 14 18.2 21 12 17.3 5.8 21 7.4 14 2 9.3 9.1 8.6 12 2Z"/></svg>';
      const badgeTxt = document.createElement('span');
      badgeTxt.textContent = ch.tag || 'Arcade Highlight';
      badge.appendChild(badgeTxt);

      head.appendChild(left);
      head.appendChild(badge);
      li.appendChild(head);
    } else {
      const top = document.createElement('div');
      top.className = 'cb-teaser-top';
      const num = document.createElement('span');
      num.className = 'cb-teaser-num';
      num.setAttribute('aria-hidden', 'true');
      num.textContent = ch.number;
      const title = document.createElement('strong');
      title.className = 'cb-teaser-title';
      title.textContent = ch.title;
      top.appendChild(num);
      top.appendChild(title);
      li.appendChild(top);
    }

    const summary = document.createElement('p');
    summary.className = 'cb-teaser-summary';
    summary.textContent = ch.summary;
    li.appendChild(summary);
    li.appendChild(createTeaserHint(ch.hint));

    list.appendChild(li);
  });
  wrap.appendChild(list);

  // Bottom group aligns teaser hook & video placeholder cleanly across both columns
  const bottom = document.createElement('div');
  bottom.className = 'cb-mission-bottom';

  const hook = document.createElement('div');
  hook.className = 'cb-teaser-hook cb-teaser-hook-ben';
  const hookLbl = document.createElement('span');
  hookLbl.className = 'cb-teaser-hook-label';
  hookLbl.textContent = 'Ready to solve the mystery?';
  const hookText = document.createElement('p');
  hookText.textContent = resident.teaserHook;
  hook.appendChild(hookLbl);
  hook.appendChild(hookText);
  bottom.appendChild(hook);

  const videoCfg = CYBER_BARANGAY_ASSETS.videos[resident.videoKey];
  if (videoCfg) {
    bottom.appendChild(createVideoPlaceholder(videoCfg, false));
  }

  wrap.appendChild(bottom);
  return wrap;
}

function buildAlingNenaMission(resident) {
  const wrap = document.createElement('div');
  wrap.className = 'cb-mission-details';

  const heading = document.createElement('h4');
  heading.className = 'cb-mission-subhead';
  heading.textContent = 'Three investigation previews';
  wrap.appendChild(heading);

  const list = document.createElement('ol');
  list.className = 'cb-redflag-list';

  resident.evidences.forEach((ev) => {
    const li = document.createElement('li');
    li.className = 'cb-teaser-item cb-teaser-nena';

    const top = document.createElement('div');
    top.className = 'cb-teaser-top';
    const num = document.createElement('span');
    num.className = 'cb-teaser-num';
    num.setAttribute('aria-hidden', 'true');
    num.textContent = ev.number;
    const title = document.createElement('strong');
    title.className = 'cb-teaser-title';
    title.textContent = ev.title;
    top.appendChild(num);
    top.appendChild(title);
    li.appendChild(top);

    const summary = document.createElement('p');
    summary.className = 'cb-teaser-summary';
    summary.textContent = ev.summary;
    li.appendChild(summary);
    li.appendChild(createTeaserHint(ev.hint));

    list.appendChild(li);
  });
  wrap.appendChild(list);

  // Bottom group aligns teaser hook & video placeholder cleanly across both columns
  const bottom = document.createElement('div');
  bottom.className = 'cb-mission-bottom';

  const hook = document.createElement('div');
  hook.className = 'cb-teaser-hook cb-teaser-hook-nena';
  const hookLbl = document.createElement('span');
  hookLbl.className = 'cb-teaser-hook-label';
  hookLbl.textContent = 'Can you spot what is wrong?';
  const hookText = document.createElement('p');
  hookText.textContent = resident.teaserHook;
  hook.appendChild(hookLbl);
  hook.appendChild(hookText);
  bottom.appendChild(hook);

  const videoCfg = CYBER_BARANGAY_ASSETS.videos[resident.videoKey];
  if (videoCfg) {
    bottom.appendChild(createVideoPlaceholder(videoCfg, false));
  }

  wrap.appendChild(bottom);
  return wrap;
}

function renderResidents() {
  const grid = document.getElementById('cb-residents-grid');
  if (!grid) return;

  grid.replaceChildren();

  CYBER_BARANGAY_ASSETS.residents.forEach((resident) => {
    const card = document.createElement('article');
    card.className = `cb-npc-card cb-npc-${resident.theme}`;

    const stage = document.createElement('div');
    stage.className = 'cb-npc-stage';

    const decor = document.createElement('div');
    decor.className = 'cb-npc-decor';
    decor.setAttribute('aria-hidden', 'true');
    decor.innerHTML =
      resident.theme === 'nena'
        ? `<svg viewBox="0 0 460 400" fill="none" preserveAspectRatio="xMidYMid slice">
            <circle cx="230" cy="215" r="142" fill="#ffffff" fill-opacity="0.52"/>
            <circle cx="230" cy="215" r="168" stroke="#6c52cc" stroke-opacity="0.16" stroke-width="2" stroke-dasharray="10 10"/>
            <path d="M58 92a16 16 0 0 1 28-8 20 20 0 0 1 36 5 13 13 0 0 1 10 21H52a12 12 0 0 1 6-18Z" fill="#ffffff" fill-opacity="0.72"/>
            <path d="M376 74l3.5 10.5L390 88l-10.5 3.5L376 102l-3.5-10.5L362 88l10.5-3.5L376 74Z" fill="#f7bf2c" fill-opacity="0.88"/>
            <circle cx="92" cy="296" r="11" fill="#ef6f6c" fill-opacity="0.24"/>
            <circle cx="386" cy="262" r="8" fill="#6c52cc" fill-opacity="0.22"/>
          </svg>`
        : `<svg viewBox="0 0 460 400" fill="none" preserveAspectRatio="xMidYMid slice">
            <circle cx="230" cy="215" r="146" fill="#ffffff" fill-opacity="0.55"/>
            <circle cx="230" cy="215" r="172" stroke="#189ab4" stroke-opacity="0.18" stroke-width="2" stroke-dasharray="10 10"/>
            <path d="M318 82a15 15 0 0 1 26-7 19 19 0 0 1 34 5 12 12 0 0 1 9 20h-75a11 11 0 0 1 6-18Z" fill="#ffffff" fill-opacity="0.76"/>
            <path d="M84 82l3.5 10.5L98 96l-10.5 3.5L84 110l-3.5-10.5L70 96l10.5-3.5L84 82Z" fill="#f7bf2c" fill-opacity="0.9"/>
            <circle cx="394" cy="292" r="11" fill="#22a7b8" fill-opacity="0.25"/>
            <circle cx="76" cy="264" r="8" fill="#ef6f6c" fill-opacity="0.25"/>
          </svg>`;
    stage.appendChild(decor);

    const shadow = document.createElement('div');
    shadow.className = 'cb-npc-shadow';
    shadow.setAttribute('aria-hidden', 'true');
    stage.appendChild(shadow);

    const img = document.createElement('img');
    img.className = `cb-npc-art ${resident.theme === 'nena' ? 'cb-npc-float' : 'cb-npc-float-alt'}`;
    img.src = resident.image;
    img.alt = resident.imageAlt;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.referrerPolicy = 'no-referrer';
    stage.appendChild(img);

    const body = document.createElement('div');
    body.className = 'cb-npc-body';

    const metaRow = document.createElement('div');
    metaRow.className = 'cb-npc-meta-row';
    const role = document.createElement('span');
    role.className = 'cb-npc-role';
    role.textContent = `${resident.missionNumber} · ${resident.role}`;
    metaRow.appendChild(role);

    if (resident.rewardBadge) {
      const reward = document.createElement('span');
      reward.className = 'cb-reward-badge';
      reward.textContent = 'Badge 2 Reward';
      metaRow.appendChild(reward);
    }

    const heading = document.createElement('h3');
    heading.textContent = resident.name;

    const missionTitle = document.createElement('p');
    missionTitle.className = 'cb-npc-mission-title';
    missionTitle.textContent = resident.missionTitle;

    const desc = document.createElement('p');
    desc.className = 'cb-npc-desc';
    desc.textContent = resident.description;

    body.appendChild(metaRow);
    body.appendChild(heading);
    body.appendChild(missionTitle);
    body.appendChild(desc);

    if (resident.type === 'five-challenges') {
      body.appendChild(buildMangBenMission(resident));
    } else {
      body.appendChild(buildAlingNenaMission(resident));
    }

    const foot = document.createElement('div');
    foot.className = 'cb-npc-foot';
    foot.textContent = resident.status;
    body.appendChild(foot);

    card.appendChild(stage);
    card.appendChild(body);
    grid.appendChild(card);
  });
}

function renderGeneralShowcaseVideo() {
  const slot = document.getElementById('cb-general-video-mount');
  if (!slot) return;
  slot.replaceChildren(createVideoPlaceholder(CYBER_BARANGAY_ASSETS.videos.general, true));
}

document.addEventListener('DOMContentLoaded', () => {
  initHeroGallery();
  renderLocations();
  renderResidents();
  renderGeneralShowcaseVideo();
});
