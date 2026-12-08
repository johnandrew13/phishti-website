/**
 * Interactive character showcase for characters.html.
 * Introduces PhishTi's two playable explorers: Luna and David.
 */

const CHARACTERS = [
  {
    id: 'luna',
    slotLabel: 'Playable Character · 01',
    name: 'Luna',
    tagline: 'Curious reader and careful clue-checker',
    image: '/assets/character-1.webp',
    imageAlt:
      'Luna, a PhishTi playable student explorer with dark hair in low buns, round glasses, an olive-green jacket, plaid skirt, carrying a book and iced coffee.',
    description:
      'Luna loves walking around Cyber Barangay with a notebook in one hand and her favorite iced coffee in the other. Whenever a message looks rushed or too good to be true, she slows down and looks closely for clues before clicking.',
    role: 'Playable Student Explorer',
    style: 'Round glasses, olive-green jacket, plaid skirt, and loafers',
    gear: 'Study book & iced coffee',
    strength: 'Spotting sneaky wording and double-checking links',
    motto: '“Pause first, check the clue, then decide!”',
  },
  {
    id: 'david',
    slotLabel: 'Playable Character · 02',
    name: 'David',
    tagline: 'Friendly guide and everyday digital explorer',
    image: '/assets/character-2.webp',
    imageAlt:
      'David, a PhishTi playable student explorer with short dark hair, an open white polo, blue school ID lanyard, crossbody bag, cargo pants, holding a smartphone.',
    description:
      'David is always ready to explore the neighborhood and chat with friends online. With his phone in hand, he helps learners notice strange texts, fake prize alerts, and why passwords should always stay private.',
    role: 'Playable Student Explorer',
    style: 'Open white polo, blue school ID lanyard, cargo pants, and sneakers',
    gear: 'Smartphone & crossbody bag',
    strength: 'Catching sketchy texts and keeping passwords safe',
    motto: '“Never share your secret code with a stranger!”',
  },
];

function renderFallbackPortrait(container, label) {
  container.replaceChildren();
  const notice = document.createElement('div');
  notice.className = 'img-fallback-active';
  notice.style.width = '100%';
  notice.style.height = '100%';
  notice.textContent = label || 'Character preview unavailable';
  container.appendChild(notice);
}

function initCharacterShowcase() {
  const tabs = Array.from(document.querySelectorAll('[data-character-tab]'));
  const stagePanel = document.getElementById('character-detail-panel');
  const portraitStage = document.getElementById('char-portrait-stage');
  const portraitWrap = document.getElementById('char-portrait-wrap');
  const metaEl = document.getElementById('char-meta');
  const nameEl = document.getElementById('char-name');
  const taglineEl = document.getElementById('char-tagline');
  const descEl = document.getElementById('char-desc');
  const roleEl = document.getElementById('char-role');
  const styleEl = document.getElementById('char-style');
  const gearEl = document.getElementById('char-gear');
  const strengthEl = document.getElementById('char-strength');
  const mottoEl = document.getElementById('char-motto');

  if (!tabs.length || !portraitWrap || !nameEl) return;

  function selectCharacter(id, updateHash = false) {
    const character = CHARACTERS.find((item) => item.id === id);
    if (!character) return;

    tabs.forEach((tab) => {
      const isSelected = tab.getAttribute('data-character-tab') === id;
      tab.setAttribute('aria-selected', String(isSelected));
      tab.setAttribute('tabindex', isSelected ? '0' : '-1');
    });

    if (stagePanel) stagePanel.setAttribute('data-active', character.id);
    if (portraitStage) portraitStage.setAttribute('data-theme', character.id);

    portraitWrap.replaceChildren();
    const img = document.createElement('img');
    img.src = character.image;
    img.alt = character.imageAlt;
    img.referrerPolicy = 'no-referrer';
    img.addEventListener('error', () =>
      renderFallbackPortrait(portraitWrap, character.name)
    );
    portraitWrap.appendChild(img);

    if (metaEl) {
      metaEl.textContent = character.slotLabel;
      metaEl.className = character.id === 'luna' ? 'eyebrow eyebrow-purple' : 'eyebrow';
    }
    nameEl.textContent = character.name;
    if (taglineEl) taglineEl.textContent = character.tagline;
    if (descEl) descEl.textContent = character.description;
    if (roleEl) roleEl.textContent = character.role;
    if (styleEl) styleEl.textContent = character.style;
    if (gearEl) gearEl.textContent = character.gear;
    if (strengthEl) strengthEl.textContent = character.strength;
    if (mottoEl) mottoEl.textContent = character.motto;

    if (updateHash && window.history && window.history.replaceState) {
      window.history.replaceState(null, '', `#${character.id}`);
    }
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      const id = tab.getAttribute('data-character-tab');
      if (id) selectCharacter(id, true);
    });

    tab.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        const dir = event.key === 'ArrowRight' ? 1 : -1;
        const nextTab = tabs[(index + dir + tabs.length) % tabs.length];
        nextTab.focus();
        const nextId = nextTab.getAttribute('data-character-tab');
        if (nextId) selectCharacter(nextId, true);
      }
    });
  });

  const initialHash = window.location.hash.replace('#', '').toLowerCase();
  const initialId = CHARACTERS.some((c) => c.id === initialHash) ? initialHash : 'luna';
  selectCharacter(initialId, false);
}

document.addEventListener('DOMContentLoaded', initCharacterShowcase);
