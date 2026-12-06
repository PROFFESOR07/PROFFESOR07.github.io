/**
 * Engineering Case Files — Data & Varied Editorial Renderer
 * --------------------------------------------------------------------------
 * Software projects (01–05) are rendered in the primary archive with distinct
 * editorial layouts. Project 06 is rendered separately in the subordinate
 * Hardware Notes / Embedded Experiments subsection.
 */

const PROJECTS_DATA = [
  {
    id: 'isl-alphabet-recognizer',
    number: '01',
    track: 'software',
    filterKey: 'cv-dl',
    layoutVariant: 'featured',
    title: 'ISL Alphabet Recognizer',
    category: 'Computer Vision / Deep Learning',
    overview:
      'An Indian Sign Language alphabet and digit recognition system using a ResNet18-based transfer learning approach. It recognizes 36 classes consisting of A–Z and 0–9.',
    problemAndApproach:
      'Raw webcam frames vary widely in background clutter and hand scale. The pipeline isolates the hand region first using MediaPipe hand detection and cropping before feeding standardized crops into a fine-tuned ResNet18 classifier for live OpenCV inference.',
    limitations:
      'No accuracy numbers are claimed here. Real-world webcam performance can be affected by lighting, backgrounds, camera angles, and hand positioning.',
    pipeline: [
      'Webcam Input',
      'Hand Detection',
      'Hand Cropping',
      'ResNet18',
      'Class Prediction',
    ],
    stack: [
      'PyTorch',
      'ResNet18 Transfer Learning',
      'MediaPipe Hand Detection',
      'Hand Cropping & Preprocessing',
      'OpenCV Webcam Inference',
      'Confidence Display',
      'Train / Val / Test Evaluation',
    ],
    visual: './assets/images/isl-recognizer-diagram.svg',
    visualAlt:
      'Illustrative diagram of the ISL Alphabet Recognizer pipeline from MediaPipe hand detection through ResNet18 to 36-class output',
    githubUrl: 'https://github.com/PROFFESOR07/isl-alphabet-recognizer',
    badgeNote: 'FEATURED CASE FILE · 36 CLASSES (A–Z, 0–9)',
  },
  {
    id: 'autograd-from-scratch',
    number: '02',
    track: 'software',
    filterKey: 'foundations',
    layoutVariant: 'notebook',
    title: 'Autograd From Scratch',
    category: 'Deep Learning Foundations / Automatic Differentiation',
    overview:
      'A minimal deep learning framework implemented from scratch, following the concepts explored in Andrej Karpathy’s Micrograd series.',
    problemAndApproach:
      'Built to understand backpropagation without framework abstractions: each scalar value tracks its parent nodes and local derivative rule, building a dynamic DAG during the forward pass and propagating chain-rule gradients in reverse topological order.',
    limitations:
      'Scalar-level execution is designed for educational clarity and mathematical transparency rather than large-scale tensor throughput.',
    pipeline: [
      'Forward Pass',
      'Computational Graph',
      'Backward Pass',
      'Gradients',
      'Parameter Updates',
    ],
    stack: [
      'Scalar Automatic Differentiation',
      'Computational Graph',
      'Reverse-Mode Backprop',
      'Chain-Rule Gradients',
      'ReLU & Tanh',
      'Neuron / Layer / MLP',
      'Gradient-Descent Loop',
    ],
    visual: './assets/images/autograd-notebook.svg',
    visualAlt:
      'Mathematical notebook diagram showing scalar computational graph and chain-rule backpropagation gradients',
    githubUrl: 'https://github.com/PROFFESOR07/autograd-from-scratch',
    badgeNote: 'MATHEMATICAL NOTEBOOK · FIRST PRINCIPLES',
  },
  {
    id: 'mnist-digit-classifier',
    number: '03',
    track: 'software',
    filterKey: 'cv-dl',
    layoutVariant: 'compact',
    title: 'MNIST Digit Classifier',
    category: 'Deep Learning / Computer Vision',
    overview:
      'A convolutional neural network trained to classify handwritten digits from the MNIST dataset.',
    problemAndApproach:
      'Structured as clean modular Python scripts separating model definition, training with CrossEntropyLoss and Adam, held-out evaluation, and standalone digit inference on 28 × 28 grayscale inputs.',
    limitations:
      'Benchmark dataset project focused on clean PyTorch CNN training structure; no accuracy metrics are fabricated or claimed.',
    pipeline: [
      'Input',
      'Convolution',
      'ReLU',
      'Max Pooling',
      'Classification',
      'Predicted Digit',
    ],
    stack: [
      '28 × 28 Grayscale',
      'Two Conv Layers',
      'ReLU Activation',
      'Max Pooling',
      'Fully Connected Layer',
      'CrossEntropyLoss',
      'Adam Optimizer',
      'Train / Eval / Inference Scripts',
    ],
    visual: './assets/images/mnist-cnn-diagram.svg',
    visualAlt:
      'Handwritten 28x28 digit samples alongside a compact convolutional neural network architecture diagram',
    githubUrl: 'https://github.com/PROFFESOR07/mnist-digit-classifier',
    badgeNote: '28×28 GRAYSCALE · MODULAR SCRIPTS',
  },
  {
    id: 'hostel-wifi-prediction',
    number: '04',
    track: 'software',
    filterKey: 'ml-data',
    layoutVariant: 'dataviz',
    title: 'Hostel Wi-Fi Prediction',
    category: 'Applied Machine Learning / Data Analytics',
    overview:
      'An exploratory machine learning project that analyzes 4,712 internet sessions to study usage patterns and estimate session-level Wi-Fi load.',
    problemAndApproach:
      'Cleaned raw session logs, parsed session durations, computed total data transfers, engineered time-based features, and trained a linear regression model paired with hourly percentile comparisons and user-input predictions.',
    limitations:
      'Important technical distinction: the target variable is calculated as total data transferred divided by session duration. It represents a proxy for data-transfer intensity, not actual internet speed in Mbps, and does not guarantee network performance.',
    pipeline: [
      '4,712 Session Logs',
      'Duration & Data Parsing',
      'Time Features',
      'Linear Regression',
      'Hourly Percentile Comparison',
    ],
    stack: [
      'Session-Level Analysis',
      'Data Cleaning & Preprocessing',
      'Time Feature Engineering',
      'Duration Parsing',
      'Linear Regression',
      'User-Input Predictions',
      'Hourly Percentiles',
      'Exploratory Data Analysis',
    ],
    visual: './assets/images/hostel-wifi-dashboard.svg',
    visualAlt:
      'Data research chart illustrating hourly distribution of data-transfer intensity proxy across 4,712 hostel internet sessions',
    githubUrl: 'https://github.com/PROFFESOR07/hostel-wifi',
    badgeNote: 'DATA RESEARCH · 4,712 SESSIONS',
  },
  {
    id: 'judicial-case-scheduler',
    number: '05',
    track: 'software',
    filterKey: 'systems',
    layoutVariant: 'systems',
    title: 'Judicial Case Scheduler',
    category: 'Software Engineering / Scheduling Systems',
    overview:
      'A collaborative hackathon project exploring transparent queue management for judicial hearings.',
    problemAndApproach:
      'Built as a team project during Code.init() Hackathon (CSEA, NIT Calicut, Feb 2026) to explore how short and long hearing classification, fair bounded-priority scheduling, time-credit recovery, and dynamic ETA estimation can improve queue visibility for both admins and litigants.',
    limitations:
      'Collaborative team hackathon prototype exploring scheduling fairness and queue transparency concepts; not a deployed court system.',
    pipeline: [
      'Case Registration',
      'Hearing Classification',
      'Priority Queue',
      'Scheduling Engine',
      'Dynamic ETA',
      'Admin/User View',
    ],
    stack: [
      'Collaborative Team Project',
      'Short & Long Classification',
      'Bounded-Priority Scheduling',
      'Dynamic ETA',
      'Time-Credit Recovery',
      'Admin Control',
      'User Queue Transparency',
    ],
    visual: './assets/images/judicial-scheduler-diagram.svg',
    visualAlt:
      'Systems workflow diagram for Judicial Case Scheduler showing classification, priority queue, dynamic ETA, and admin/user views',
    githubUrl: 'https://github.com/PROFFESOR07/judicial-queue-manager',
    badgeNote: 'COLLABORATIVE TEAM PROJECT · CODE.INIT() HACKATHON',
  },
  {
    id: 'pic18f452-battery-monitor',
    number: '06',
    track: 'hardware',
    filterKey: 'hardware',
    layoutVariant: 'hardware',
    title: 'PIC18F452 Battery Monitoring & Automatic Load Protection',
    category: 'Embedded Systems / Microcontrollers',
    overview:
      'A PIC18F452-based battery monitoring and automatic load protection system designed around a 3.7V lithium-ion battery.',
    problemAndApproach:
      'Implemented in PIC assembly using a resistor voltage divider connected to the PIC18F452 ADC to monitor 3.7V Li-Ion cell voltage, drive MOSFET-based load switching for automatic under-voltage protection, update three status LEDs, and stream telemetry over UART to a laptop dashboard.',
    limitations:
      'Embedded hardware experiment built around a 3.7V lithium-ion battery setup; not commercially deployed or claimed as fully validated.',
    pipeline: [
      '3.7V Li-Ion',
      'Voltage Divider',
      'PIC18F452 ADC',
      'MOSFET Load Switch',
      '3-LED + UART Dashboard',
    ],
    stack: [
      'PIC18F452 Microcontroller',
      'PIC Assembly',
      'ADC Voltage Monitoring',
      'Resistor Voltage Divider',
      'Automatic Load Protection',
      'MOSFET Switching',
      'UART Laptop Dashboard',
      '3-LED Status Indicator',
    ],
    leds: [
      { color: 'green', label: 'Green: Good battery level' },
      { color: 'yellow', label: 'Yellow: Medium battery level' },
      { color: 'red', label: 'Red: Low battery level' },
    ],
    visual: './assets/images/smart-battery-schematic.svg',
    visualAlt:
      'Circuit diagram for PIC18F452 battery monitoring, MOSFET switching, 3-LED indicators, and UART laptop connection',
    githubUrl: null,
    badgeNote: 'EMBEDDED HARDWARE NOTE · 3.7V LI-ION',
  },
];

let activeSoftwareFilter = 'all';

function buildPipelineEl(steps) {
  const wrap = document.createElement('div');
  wrap.className = 'pipeline-strip';
  wrap.setAttribute('aria-label', 'Implementation pipeline');

  steps.forEach((step, idx) => {
    const pill = document.createElement('span');
    pill.className = 'pipeline-step';
    pill.textContent = step;
    wrap.appendChild(pill);

    if (idx < steps.length - 1) {
      const arrow = document.createElement('span');
      arrow.className = 'pipeline-arrow';
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = '→';
      wrap.appendChild(arrow);
    }
  });
  return wrap;
}

function renderSoftwareFilters(filterEl, onUpdate) {
  if (!filterEl) return;
  const softwareProjects = PROJECTS_DATA.filter((p) => p.track === 'software');
  const filters = [
    { key: 'all', label: `All Software [${String(softwareProjects.length).padStart(2, '0')}]` },
    { key: 'cv-dl', label: 'Computer Vision & DL' },
    { key: 'foundations', label: 'DL Foundations' },
    { key: 'ml-data', label: 'Applied ML & Data' },
    { key: 'systems', label: 'Scheduling Systems' },
  ];

  filterEl.innerHTML = '';
  filters.forEach((f) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `filter-btn${activeSoftwareFilter === f.key ? ' is-active' : ''}`;
    btn.textContent = f.label;
    btn.setAttribute('aria-pressed', String(activeSoftwareFilter === f.key));
    btn.addEventListener('click', () => {
      activeSoftwareFilter = f.key;
      onUpdate();
    });
    filterEl.appendChild(btn);
  });
}

function renderProjects(softwareContainer, hardwareContainer, filterEl) {
  if (!softwareContainer) return;

  renderSoftwareFilters(filterEl, () => {
    renderProjects(softwareContainer, hardwareContainer, filterEl);
    window.PortfolioUI?.animateFilterEntry?.('#projects-software-container .case-file');
  });

  const softwareList = PROJECTS_DATA.filter((p) => p.track === 'software').filter((p) =>
    activeSoftwareFilter === 'all' ? true : p.filterKey === activeSoftwareFilter
  );

  const liveCount = document.getElementById('projects-live-count');
  if (liveCount) {
    liveCount.textContent =
      activeSoftwareFilter === 'all'
        ? '05 SOFTWARE CASE FILES + 01 HARDWARE APPENDIX'
        : `${String(softwareList.length).padStart(2, '0')} FILTERED CASE FILES · 01 HARDWARE APPENDIX BELOW`;
  }

  softwareContainer.innerHTML = '';

  softwareList.forEach((project) => {
    const isFiltered = activeSoftwareFilter !== 'all';
    const variant = isFiltered ? 'featured' : project.layoutVariant;

    const article = document.createElement('article');
    article.className = `case-file case-file--${variant}`;
    article.dataset.projectId = project.id;

    const visualBtn = document.createElement('button');
    visualBtn.type = 'button';
    visualBtn.className = 'case-file__visual';
    visualBtn.setAttribute('aria-label', `Expand case file for ${project.title}`);
    visualBtn.dataset.cursor = 'OPEN FILE';
    visualBtn.addEventListener('click', () => openProjectModal(project));

    const img = document.createElement('img');
    img.src = project.visual;
    img.alt = project.visualAlt;
    img.loading = project.number === '01' ? 'eager' : 'lazy';
    visualBtn.appendChild(img);

    const content = document.createElement('div');
    content.className = 'case-file__content';

    const meta = document.createElement('div');
    meta.className = 'case-file__meta';
    const numTag = document.createElement('span');
    numTag.className = `folio-tag ${
      variant === 'featured'
        ? 'folio-tag--vermilion'
        : variant === 'dataviz'
          ? 'folio-tag--acid'
          : variant === 'systems'
            ? 'folio-tag--cobalt'
            : 'folio-tag--dark'
    }`;
    numTag.textContent = `FILE ${project.number}`;

    const catTag = document.createElement('span');
    catTag.className = 'mono-micro';
    catTag.textContent = project.category;

    const noteTag = document.createElement('span');
    noteTag.className = `mono-micro ${variant === 'dataviz' ? 'mono-micro--acid' : 'mono-micro--cobalt'}`;
    noteTag.textContent = project.badgeNote;

    meta.append(numTag, catTag);

    const title = document.createElement('h3');
    title.className = 'case-file__title';
    title.textContent = project.title;

    const desc = document.createElement('p');
    desc.className = 'case-file__desc';
    desc.textContent = project.overview;

    const pipeline = buildPipelineEl(project.pipeline);

    const stackWrap = document.createElement('div');
    stackWrap.className = 'stack-list';
    project.stack.forEach((tech) => {
      const s = document.createElement('span');
      s.className = 'stack-pill';
      s.textContent = tech;
      stackWrap.appendChild(s);
    });

    const actions = document.createElement('div');
    actions.className = 'case-file__actions';

    const expandBtn = document.createElement('button');
    expandBtn.type = 'button';
    expandBtn.className = `btn ${
      variant === 'featured' ? 'btn--primary' : variant === 'dataviz' ? 'btn--acid' : 'btn--cobalt'
    }`;
    expandBtn.dataset.cursor = 'EXPAND';
    expandBtn.textContent = 'Expand Case File';
    expandBtn.addEventListener('click', () => openProjectModal(project));

    const inlinePanel = document.createElement('div');
    inlinePanel.className = 'case-inline-panel';
    inlinePanel.id = `case-inline-${project.id}`;
    inlinePanel.hidden = true;
    inlinePanel.innerHTML = `<span class="mono-micro ${variant === 'dataviz' ? 'mono-micro--acid' : 'mono-micro--cobalt'}">PROBLEM &amp; APPROACH</span><p>${project.problemAndApproach}</p>`;

    const inlineToggleBtn = document.createElement('button');
    inlineToggleBtn.type = 'button';
    inlineToggleBtn.className = `btn ${variant === 'dataviz' ? 'btn--dark-outline' : 'btn--outline'}`;
    inlineToggleBtn.setAttribute('aria-expanded', 'false');
    inlineToggleBtn.setAttribute('aria-controls', inlinePanel.id);
    inlineToggleBtn.textContent = 'Notes +';
    inlineToggleBtn.addEventListener('click', () => {
      const nextOpen = inlinePanel.hidden;
      inlinePanel.hidden = !nextOpen;
      inlineToggleBtn.setAttribute('aria-expanded', String(nextOpen));
      inlineToggleBtn.textContent = nextOpen ? 'Notes −' : 'Notes +';
    });

    actions.append(expandBtn, inlineToggleBtn);

    if (project.githubUrl) {
      const repoLink = document.createElement('a');
      repoLink.href = project.githubUrl;
      repoLink.target = '_blank';
      repoLink.rel = 'noopener noreferrer';
      repoLink.className = `btn ${variant === 'dataviz' ? 'btn--dark-outline' : 'btn--outline'}`;
      repoLink.dataset.cursor = 'GITHUB';
      repoLink.textContent = 'GitHub Repository ↗';
      actions.appendChild(repoLink);
    }

    content.append(meta, noteTag, title, desc);

    if (variant === 'notebook') {
      const eqBanner = document.createElement('div');
      eqBanner.className = 'notebook-eq-banner';
      eqBanner.textContent = 'CHAIN RULE // ∂L/∂u = Σ (∂L/∂v · ∂v/∂u) · p ← p − η · p.grad';
      content.appendChild(eqBanner);
    }

    if (variant === 'dataviz') {
      const kpiStrip = document.createElement('div');
      kpiStrip.className = 'dataviz-kpi-strip';
      kpiStrip.innerHTML = `
        <span class="dataviz-kpi-num">4,712</span>
        <span class="mono-micro">SESSIONS ANALYZED · TARGET = DATA TRANSFERRED / DURATION (PROXY, NOT MBPS)</span>
      `;
      content.appendChild(kpiStrip);
    }

    content.append(pipeline, stackWrap);

    if (project.number === '01' || project.number === '04' || project.number === '05') {
      const lim = document.createElement('div');
      lim.className = 'limitation-note';
      lim.textContent = project.limitations;
      content.appendChild(lim);
    }

    content.append(inlinePanel, actions);

    if (variant === 'featured') {
      const visualPane = document.createElement('div');
      visualPane.className = 'case-file__visual-pane';
      const matrixStrip = document.createElement('div');
      matrixStrip.className = 'class-matrix-strip';
      matrixStrip.innerHTML = `
        <span class="mono-micro">36 CLASSES: A–Z · 0–9</span>
        <span class="mono-micro">ILLUSTRATIVE CV DIAGRAM</span>
      `;
      visualPane.append(visualBtn, matrixStrip);
      article.append(content, visualPane);
    } else {
      article.append(visualBtn, content);
    }

    softwareContainer.appendChild(article);
  });

  // Render Project 06 separately in Hardware Notes subsection
  if (hardwareContainer) {
    const hw = PROJECTS_DATA.find((p) => p.track === 'hardware');
    hardwareContainer.innerHTML = '';
    if (hw) {
      const card = document.createElement('article');
      card.className = 'hardware-card';
      card.dataset.projectId = hw.id;

      const visBtn = document.createElement('button');
      visBtn.type = 'button';
      visBtn.className = 'case-file__visual';
      visBtn.setAttribute('aria-label', `Inspect circuit schematic for ${hw.title}`);
      visBtn.addEventListener('click', () => openProjectModal(hw));
      const img = document.createElement('img');
      img.src = hw.visual;
      img.alt = hw.visualAlt;
      img.loading = 'lazy';
      visBtn.appendChild(img);

      const info = document.createElement('div');
      info.className = 'case-file__content';

      const meta = document.createElement('div');
      meta.className = 'case-file__meta';
      const numTag = document.createElement('span');
      numTag.className = 'folio-tag folio-tag--dark';
      numTag.textContent = `FILE ${hw.number}`;
      const cat = document.createElement('span');
      cat.className = 'mono-micro';
      cat.textContent = hw.category;
      meta.append(numTag, cat);

      const title = document.createElement('h4');
      title.className = 'case-file__title';
      title.textContent = hw.title;

      const desc = document.createElement('p');
      desc.className = 'case-file__desc';
      desc.textContent = hw.overview;

      const ledBox = document.createElement('div');
      ledBox.className = 'led-legend';
      hw.leds.forEach((led) => {
        const item = document.createElement('span');
        item.className = 'led-item';
        item.innerHTML = `<span class="led-dot led-dot--${led.color}" aria-hidden="true"></span>${led.label}`;
        ledBox.appendChild(item);
      });

      const stackWrap = document.createElement('div');
      stackWrap.className = 'stack-list';
      hw.stack.forEach((tech) => {
        const s = document.createElement('span');
        s.className = 'stack-pill';
        s.textContent = tech;
        stackWrap.appendChild(s);
      });

      const actions = document.createElement('div');
      actions.className = 'case-file__actions';
      const expandBtn = document.createElement('button');
      expandBtn.type = 'button';
      expandBtn.className = 'btn btn--outline';
      expandBtn.textContent = 'Inspect Hardware Notes';
      expandBtn.addEventListener('click', () => openProjectModal(hw));
      actions.appendChild(expandBtn);

      info.append(meta, title, desc, ledBox, stackWrap, actions);
      card.append(visBtn, info);
      hardwareContainer.appendChild(card);
    }
  }
}

/* ==================== TOP-LAYER <dialog> CASE FILE ==================== */
let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());
}

async function closeTopLayer(dialog) {
  if (!dialog || !dialog.open) return;
  if (!supportsTopLayerExit()) {
    dialog.setAttribute('data-closing', '');
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((resolve) => setTimeout(resolve, 400)),
      ]);
    }
    if (!dialog.hasAttribute('data-closing')) return;
    dialog.removeAttribute('data-closing');
  }
  dialog.close();
}

function openProjectModal(project) {
  const modal = document.getElementById('project-modal');
  if (!modal) return;

  modal.removeAttribute('data-closing');
  document.getElementById('modal-project-category').textContent = `FILE ${project.number} // ${project.category}`;
  document.getElementById('modal-project-title').textContent = project.title;
  document.getElementById('modal-project-desc').textContent = project.overview;
  document.getElementById('modal-project-approach').textContent = project.problemAndApproach;
  document.getElementById('modal-project-limitations').textContent = project.limitations;

  const visSlot = document.getElementById('modal-project-visual');
  visSlot.innerHTML = '';
  const img = document.createElement('img');
  img.src = project.visual;
  img.alt = project.visualAlt;
  visSlot.appendChild(img);

  const pipeSlot = document.getElementById('modal-project-pipeline');
  pipeSlot.innerHTML = '';
  pipeSlot.appendChild(buildPipelineEl(project.pipeline));

  const stackSlot = document.getElementById('modal-project-stack');
  stackSlot.innerHTML = '';
  project.stack.forEach((item) => {
    const span = document.createElement('span');
    span.className = 'stack-pill';
    span.textContent = item;
    stackSlot.appendChild(span);
  });

  const linksSlot = document.getElementById('modal-project-links');
  linksSlot.innerHTML = '';
  if (project.githubUrl) {
    const a = document.createElement('a');
    a.href = project.githubUrl;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.className = 'btn btn--primary';
    a.textContent = 'View Source on GitHub ↗';
    linksSlot.appendChild(a);
  } else {
    const note = document.createElement('span');
    note.className = 'mono-micro';
    note.textContent = 'EMBEDDED HARDWARE EXPERIMENT · ASSEMBLY & CIRCUIT NOTES';
    linksSlot.appendChild(note);
  }

  modal.scrollTop = 0;
  modal.showModal();
}

function initProjectModal() {
  const modal = document.getElementById('project-modal');
  const closeBtn = document.getElementById('modal-close-btn');
  if (!modal || !closeBtn) return;

  closeBtn.addEventListener('click', () => closeTopLayer(modal));
  modal.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeTopLayer(modal);
  });
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeTopLayer(modal);
  });
}

window.PortfolioProjects = {
  PROJECTS_DATA,
  renderProjects,
  initProjectModal,
};
