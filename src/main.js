import en from './i18n/en.json';
import zh from './i18n/zh.json';
import unity2022 from './versions/unity-2022/content.json';
import unity6 from './versions/unity-6/content.json';
import tuanjie19 from './versions/tuanjie-1.9/content.json';

const i18n = { en, zh };
const versions = {
  'unity-2022': unity2022,
  'unity-6': unity6,
  'tuanjie-1.9': tuanjie19
};

let currentLang = 'en';
let currentVersion = 'unity-2022';
let currentModule = null;

function updateUI() {
  const lang = i18n[currentLang];

  document.getElementById('hero-title').textContent = lang.hero.title;
  document.getElementById('hero-desc').textContent = lang.hero.desc;
  document.getElementById('footer-text').textContent = lang.footer;

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.id === `lang-${currentLang}`);
  });

  if (currentModule) {
    showModuleDetail(currentModule);
  } else {
    showModulesGrid();
  }
}

function showModulesGrid() {
  const container = document.getElementById('modules-container');
  const detail = document.getElementById('module-detail');
  const lang = i18n[currentLang];

  container.style.display = 'grid';
  detail.style.display = 'none';
  currentModule = null;

  container.innerHTML = '';

  Object.entries(lang.modules).forEach(([key, module]) => {
    const card = document.createElement('div');
    card.className = 'module-card';
    card.innerHTML = `
      <div class="module-icon">${module.icon}</div>
      <h3>${module.name}</h3>
      <p>${module.desc}</p>
    `;
    card.addEventListener('click', () => showModuleDetail(key));
    container.appendChild(card);
  });
}

function showModuleDetail(moduleKey) {
  const container = document.getElementById('modules-container');
  const detail = document.getElementById('module-detail');
  const detailContent = document.getElementById('detail-content');
  const lang = i18n[currentLang];
  const versionData = versions[currentVersion];

  container.style.display = 'none';
  detail.style.display = 'block';
  currentModule = moduleKey;

  const moduleData = versionData.modules[moduleKey];
  if (!moduleData) {
    detailContent.innerHTML = '<p>Module not found for this version.</p>';
    return;
  }

  const title = moduleData.title[currentLang];
  const description = moduleData.description[currentLang];
  const params = moduleData.params || [];
  const tips = moduleData.tips || [];
  const videoId = moduleData.videoId;
  const screenshot = moduleData.screenshot;

  let paramsHTML = '';
  if (params.length > 0) {
    paramsHTML = `
      <div class="detail-section">
        <h3>${lang.detail.params}</h3>
        <table class="param-table">
          <thead>
            <tr>
              <th>Parameter</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            ${params.map(p => `
              <tr>
                <td><strong>${p.name}</strong></td>
                <td>${p[currentLang]}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  let videoHTML = '';
  if (videoId) {
    videoHTML = `
      <div class="detail-section">
        <h3>${lang.detail.video}</h3>
        <div class="video-container">
          <iframe
            src="https://www.youtube.com/embed/${videoId}"
            title="YouTube video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
        </div>
      </div>
    `;
  }

  let screenshotHTML = '';
  if (screenshot) {
    screenshotHTML = `
      <div class="detail-section">
        <h3>${lang.detail.screenshot}</h3>
        <img class="screenshot" src="./assets/${screenshot}" alt="${title}" onerror="this.style.display='none'">
      </div>
    `;
  }

  let tipsHTML = '';
  if (tips.length > 0) {
    tipsHTML = `
      <div class="detail-section">
        <h3>${lang.detail.tips}</h3>
        ${tips.map(tip => `
          <div class="tip-box">
            <p>${tip[currentLang]}</p>
          </div>
        `).join('')}
      </div>
    `;
  }

  detailContent.innerHTML = `
    <div class="detail-header">
      <h2>${title}</h2>
      <p>${description}</p>
    </div>
    ${paramsHTML}
    ${videoHTML}
    ${screenshotHTML}
    ${tipsHTML}
  `;
}

document.getElementById('version-select').addEventListener('change', (e) => {
  currentVersion = e.target.value;
  updateUI();
});

document.getElementById('lang-en').addEventListener('click', () => {
  currentLang = 'en';
  document.documentElement.lang = 'en';
  updateUI();
});

document.getElementById('lang-zh').addEventListener('click', () => {
  currentLang = 'zh';
  document.documentElement.lang = 'zh';
  updateUI();
});

document.getElementById('back-btn').addEventListener('click', () => {
  showModulesGrid();
});

updateUI();
