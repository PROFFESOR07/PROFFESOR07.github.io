/**
 * Main Journal Orchestrator: Milestones Timeline, Open Notebook Learning Log,
 * Verified Technical Profiles & Module Initialization
 */

const MILESTONES_DATA = [
  {
    date: 'June 2026',
    title: 'Gridlock Hackathon 2.0',
    organizer: 'Flipkart',
    outcome: 'Round 1 ML Challenge Qualifier',
    detail: 'Qualified Round 1 of Flipkart’s Gridlock Hackathon 2.0 machine learning challenge.',
  },
  {
    date: 'February 2026',
    title: 'Code.init() Hackathon',
    organizer: 'CSEA, NIT Calicut',
    outcome: 'Participation',
    detail: 'Participated as part of a collaborative team building the Judicial Case Scheduler project.',
  },
  {
    date: 'December 2025',
    title: 'AI/ML Workshop',
    organizer: 'GDSC, NIT Calicut',
    outcome: 'Workshop Participant',
    detail: 'Attended hands-on sessions introducing foundational machine learning concepts and workflows.',
  },
];

const LEARNING_DATA = [
  {
    index: 'LOG.01',
    status: 'Active Study',
    title: 'Machine learning foundations',
    note: 'Building strong intuition around generalization, regularization, feature engineering, and clean evaluation splits.',
  },
  {
    index: 'LOG.02',
    status: 'Active Study',
    title: 'Deep learning and computer vision',
    note: 'Studying convolutional architectures, transfer learning, spatial preprocessing, and real-world inference constraints.',
  },
  {
    index: 'LOG.03',
    status: 'Exploring',
    title: 'Clustering',
    note: 'Exploring unsupervised learning algorithms, distance metrics, and structure discovery in unlabeled data.',
  },
  {
    index: 'LOG.04',
    status: 'Exploring',
    title: 'Robotics and autonomous systems',
    note: 'Connecting electrical engineering hardware intuition with perception, feedback control, and autonomous behavior.',
  },
  {
    index: 'LOG.05',
    status: 'Active Study',
    title: 'Mathematical foundations of machine learning',
    note: 'Strengthening linear algebra, multivariable calculus, probability, and chain-rule gradient reasoning.',
  },
  {
    index: 'LOG.06',
    status: 'Future Direction',
    title: 'Reinforcement learning',
    note: 'Planned next learning direction: sequential decision-making, value estimation, and policy optimization.',
  },
];

const PROFILES_DATA = [
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/pranjal2612',
    handle: 'linkedin.com/in/pranjal2612',
  },
  {
    name: 'GitHub',
    url: 'https://github.com/PROFFESOR07',
    handle: 'github.com/PROFFESOR07',
  },
  {
    name: 'Kaggle',
    url: 'https://www.kaggle.com/pranjal049',
    handle: 'kaggle.com/pranjal049',
  },
  {
    name: 'LeetCode',
    url: 'https://leetcode.com/pranjal049',
    handle: 'leetcode.com/pranjal049',
  },
  {
    name: 'Codeforces',
    url: 'https://codeforces.com/profile/proffesor049',
    handle: 'codeforces.com/profile/proffesor049',
  },
];

function renderMilestones(container) {
  if (!container) return;
  container.innerHTML = '';

  MILESTONES_DATA.forEach((m) => {
    const li = document.createElement('li');
    li.className = 'timeline-item';
    li.innerHTML = `
      <div class="timeline-item__top">
        <span class="folio-tag folio-tag--cobalt">${m.date}</span>
        <span class="mono-micro mono-micro--vermilion">${m.outcome}</span>
      </div>
      <h3>${m.title}</h3>
      <p class="mono-micro">${m.organizer}</p>
      <p>${m.detail}</p>
    `;
    container.appendChild(li);
  });
}

function renderLearning(container) {
  if (!container) return;
  container.innerHTML = '';

  LEARNING_DATA.forEach((entry) => {
    const card = document.createElement('article');
    card.className = 'learning-card';
    card.innerHTML = `
      <div class="learning-card__top">
        <span class="mono-micro mono-micro--cobalt">${entry.index}</span>
        <span class="folio-tag ${entry.status === 'Future Direction' ? 'folio-tag--acid' : 'folio-tag--dark'}">${entry.status}</span>
      </div>
      <h3>${entry.title}</h3>
      <p>${entry.note}</p>
    `;
    container.appendChild(card);
  });
}

function renderProfiles(container) {
  if (!container) return;
  container.innerHTML = '';

  PROFILES_DATA.forEach((p) => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = p.url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.className = 'profile-link';
    a.dataset.cursor = 'OPEN';
    a.innerHTML = `
      <div class="profile-link__left">
        <span class="profile-link__name">${p.name}</span>
        <span class="profile-link__url">${p.handle}</span>
      </div>
      <span class="profile-link__arrow" aria-hidden="true">↗</span>
    `;
    li.appendChild(a);
    container.appendChild(li);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  window.PortfolioProjects?.renderProjects(
    document.getElementById('projects-software-container'),
    document.getElementById('projects-hardware-container'),
    document.getElementById('project-filters')
  );
  window.PortfolioProjects?.initProjectModal();

  window.PortfolioSkills?.renderSkills(
    document.getElementById('skills-grid'),
    document.getElementById('skill-filters'),
    document.getElementById('skill-inspector')
  );

  renderMilestones(document.getElementById('milestones-timeline'));
  renderLearning(document.getElementById('learning-grid'));
  renderProfiles(document.getElementById('profiles-list'));

  window.PortfolioUI?.initCustomCursor();
  window.PortfolioUI?.initHeaderAndScrollTelemetry();
  window.PortfolioUI?.initMobileDrawer();
  window.PortfolioUI?.initJournalCollageCanvas();
  window.PortfolioUI?.initBrutalistMotion();
});
