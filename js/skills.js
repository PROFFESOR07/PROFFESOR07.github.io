/**
 * Technical Index / Skills Reference Data & Renderer
 * --------------------------------------------------------------------------
 * Honest proficiency labels only:
 *   Implemented | Working Knowledge | Exploring | Planned
 */

const SKILLS_DATA = [
  {
    id: 'programming',
    index: '01',
    group: 'Programming',
    items: [
      {
        name: 'Python',
        level: 'Implemented',
        context: 'Used across ISL Alphabet Recognizer, Autograd From Scratch, MNIST CNN, and Hostel Wi-Fi analysis.',
      },
      {
        name: 'C/C++',
        level: 'Working Knowledge',
        context: 'Foundational coursework and low-level systems problem solving.',
      },
      {
        name: 'JavaScript',
        level: 'Working Knowledge',
        context: 'Interactive web interfaces, client-side scheduling views, and data-driven UI modules.',
      },
    ],
  },
  {
    id: 'ml-ai',
    index: '02',
    group: 'Machine Learning & AI',
    items: [
      {
        name: 'Machine Learning',
        level: 'Implemented',
        context: 'Exploratory modeling, feature engineering, and regression analysis in Hostel Wi-Fi Prediction.',
      },
      {
        name: 'Neural Networks',
        level: 'Implemented',
        context: 'Implemented scalar Neuron, Layer, MLP, and reverse-mode backprop from scratch in Autograd.',
      },
      {
        name: 'Deep Learning',
        level: 'Implemented',
        context: 'Training, evaluation, and inference pipelines for sign recognition and digit classification.',
      },
      {
        name: 'CNNs',
        level: 'Implemented',
        context: 'Built a 2-conv-layer MNIST classifier and fine-tuned ResNet18 for 36 ISL classes.',
      },
      {
        name: 'Computer Vision',
        level: 'Implemented',
        context: 'MediaPipe hand detection, ROI cropping, preprocessing, and OpenCV webcam inference.',
      },
      {
        name: 'PyTorch',
        level: 'Implemented',
        context: 'Used for ResNet18 transfer learning and CNN training/evaluation scripts.',
      },
    ],
  },
  {
    id: 'data-tools',
    index: '03',
    group: 'Data & Tools',
    items: [
      {
        name: 'NumPy',
        level: 'Implemented',
        context: 'Numerical arrays and data manipulation across ML experiments.',
      },
      {
        name: 'Pandas',
        level: 'Implemented',
        context: 'Cleaning and analyzing 4,712 session records in Hostel Wi-Fi Prediction.',
      },
      {
        name: 'OpenCV',
        level: 'Implemented',
        context: 'Live webcam capture, bounding-box rendering, and confidence overlays for ISL recognition.',
      },
      {
        name: 'Git',
        level: 'Working Knowledge',
        context: 'Version control across personal repositories and collaborative hackathon workflows.',
      },
      {
        name: 'GitHub',
        level: 'Working Knowledge',
        context: 'Hosting source repositories and team collaboration.',
      },
      {
        name: 'SQL',
        level: 'Working Knowledge',
        context: 'Relational data querying and familiarity with structured operational records.',
      },
    ],
  },
  {
    id: 'engineering',
    index: '04',
    group: 'Engineering',
    items: [
      {
        name: 'Microcontrollers',
        level: 'Implemented',
        context: 'Programmed PIC18F452 in assembly for voltage monitoring and load cutoff.',
      },
      {
        name: 'PIC18F452',
        level: 'Implemented',
        context: 'Core controller in the 3.7V lithium-ion battery monitor & protection experiment.',
      },
      {
        name: 'Embedded Systems',
        level: 'Implemented',
        context: 'Hardware interfacing with resistor voltage divider, MOSFET switching, and status LEDs.',
      },
      {
        name: 'ADC',
        level: 'Implemented',
        context: 'Configured analog-to-digital conversion to sample divided battery terminal voltage.',
      },
      {
        name: 'UART',
        level: 'Implemented',
        context: 'Serial communication linking PIC18F452 telemetry to a laptop monitoring dashboard.',
      },
    ],
  },
  {
    id: 'exploring',
    index: '05',
    group: 'Exploring',
    items: [
      {
        name: 'Clustering',
        level: 'Exploring',
        context: 'Studying unsupervised clustering methods and pattern discovery.',
      },
      {
        name: 'Robotics',
        level: 'Exploring',
        context: 'Connecting EEE embedded foundations with intelligent sensing and actuation.',
      },
      {
        name: 'Autonomous Systems',
        level: 'Exploring',
        context: 'Investigating perception-to-control loops and decision architectures.',
      },
      {
        name: 'Reinforcement Learning',
        level: 'Planned',
        context: 'Planned next learning direction following deep learning and mathematical foundations.',
      },
    ],
  },
];

let activeSkillLevel = 'All';
let selectedSkill = { group: SKILLS_DATA[0].group, ...SKILLS_DATA[0].items[0] };

function levelClass(level) {
  if (level === 'Implemented') return 'implemented';
  if (level === 'Working Knowledge') return 'working';
  if (level === 'Exploring') return 'exploring';
  return 'planned';
}

function renderSkillFilters(filterEl, onChange) {
  if (!filterEl) return;
  const levels = ['All', 'Implemented', 'Working Knowledge', 'Exploring', 'Planned'];
  filterEl.innerHTML = '';
  levels.forEach((lvl) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `filter-btn${activeSkillLevel === lvl ? ' is-active' : ''}`;
    btn.textContent = lvl;
    btn.setAttribute('aria-pressed', String(activeSkillLevel === lvl));
    btn.addEventListener('click', () => {
      activeSkillLevel = lvl;
      onChange();
    });
    filterEl.appendChild(btn);
  });
}

function renderSkillInspector(inspectorEl) {
  if (!inspectorEl || !selectedSkill) return;
  inspectorEl.innerHTML = `
    <div>
      <span class="mono-micro mono-micro--blue">${selectedSkill.group} // ${selectedSkill.level}</span>
      <h3>${selectedSkill.name}</h3>
      <p>${selectedSkill.context}</p>
    </div>
    <span class="folio-tag">${selectedSkill.level}</span>
  `;
}

function renderSkills(gridEl, filterEl, inspectorEl) {
  if (!gridEl) return;

  renderSkillFilters(filterEl, () => renderSkills(gridEl, filterEl, inspectorEl));
  gridEl.innerHTML = '';

  SKILLS_DATA.forEach((groupObj) => {
    const filteredItems =
      activeSkillLevel === 'All'
        ? groupObj.items
        : groupObj.items.filter((i) => i.level === activeSkillLevel);

    if (!filteredItems.length) return;

    const band = document.createElement('section');
    band.className = 'skill-band';
    band.setAttribute('aria-label', `${groupObj.group} skills`);

    const meta = document.createElement('div');
    meta.className = 'skill-band__meta';
    meta.innerHTML = `
      <div>
        <span class="mono-micro mono-micro--blue">IDX.${groupObj.index}</span>
        <h3 class="skill-band__title">${groupObj.group}</h3>
      </div>
      <span class="mono-micro">${String(filteredItems.length).padStart(2, '0')} ENTRIES</span>
    `;

    const list = document.createElement('div');
    list.className = 'skill-band__grid';

    filteredItems.forEach((item) => {
      const isSelected = selectedSkill.name === item.name && selectedSkill.group === groupObj.group;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `skill-row-btn${isSelected ? ' is-selected' : ''}`;
      btn.setAttribute('aria-pressed', String(isSelected));
      btn.dataset.cursor = 'SPEC';

      const nameEl = document.createElement('span');
      nameEl.className = 'skill-row-btn__name';
      nameEl.textContent = item.name;

      const tagEl = document.createElement('span');
      tagEl.className = `prof-tag prof-tag--${levelClass(item.level)}`;
      tagEl.textContent = item.level;

      btn.append(nameEl, tagEl);
      btn.addEventListener('click', () => {
        selectedSkill = { group: groupObj.group, ...item };
        renderSkills(gridEl, filterEl, inspectorEl);
        renderSkillInspector(inspectorEl);
      });

      list.appendChild(btn);
    });

    band.append(meta, list);
    gridEl.appendChild(band);
  });

  renderSkillInspector(inspectorEl);
}

window.PortfolioSkills = {
  SKILLS_DATA,
  renderSkills,
};
