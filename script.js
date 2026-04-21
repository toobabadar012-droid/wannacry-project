// ===== DATA =====
const TIMELINE = [
  { date: "April 14, 2017", event: "EternalBlue Leaked", detail: 'The Shadow Brokers hacking group published "Lost in Translation," a cache of NSA hacking tools including EternalBlue — the exploit that would power WannaCry.' },
  { date: "May 12, 2017 07:44 UTC", event: "First Infection", detail: "WannaCry began spreading. Within hours, thousands of computers across Europe were infected, with Telefónica in Spain among the first major victims to report an outbreak." },
  { date: "May 12, 2017 ~15:00 UTC", event: "Kill Switch Found", detail: 'Security researcher Marcus Hutchins ("MalwareTech") discovered a hardcoded domain in the code. Registering it for $10.69 activated a kill switch that halted new infections.' },
  { date: "May 12–15, 2017", event: "Global Spread", detail: "Despite the kill switch, new variants without it continued spreading. The UK's NHS, Germany's Deutsche Bahn, FedEx, Renault, and Russia's Interior Ministry were all hit." },
  { date: "December 2017", event: "Attribution", detail: "The US, UK, Australia, and others officially attributed the attack to the Lazarus Group — a state-sponsored hacking unit tied to North Korea." },
];

const STEPS = [
  { num: "01", title: "Initial Entry via EternalBlue",
    desc: "WannaCry exploited CVE-2017-0144, a vulnerability in Windows Server Message Block (SMB) protocol. This allowed remote code execution with no user interaction — simply having an unpatched Windows computer on the same network was enough.",
    code: "Target: SMBv1 (port 445)\nExploit: EternalBlue (NSA)\nCVE: CVE-2017-0144" },
  { num: "02", title: "DoublePulsar Backdoor Install",
    desc: "After successful exploitation, WannaCry installed DoublePulsar — another leaked NSA tool — as a kernel-level backdoor. This gave the attackers persistent, privileged access to the infected machine.",
    code: "Tool: DoublePulsar\nLevel: Kernel ring 0\nPersistence: Startup hook" },
  { num: "03", title: "Ransomware Payload Delivery",
    desc: "The main WannaCry payload was injected via the backdoor. It scanned for over 176 file types and encrypted each one using AES-128-CBC, storing the decryption key encrypted with RSA-2048.",
    code: "Algorithm: AES-128-CBC\nKey storage: RSA-2048\nExtension added: .WNCRY" },
  { num: "04", title: "Network Worm Propagation",
    desc: "Simultaneously, WannaCry ran a scanning thread that probed random IP ranges for other vulnerable SMB hosts. Each newly infected machine repeated the process — creating exponential spread across both local networks and the internet.",
    code: "Scan: Random IPs + /24 subnet\nProtocol: SMBv1 port 445\nSpread: Automated, no clicks" },
  { num: "05", title: "Ransom Display & Bitcoin Payment",
    desc: "Once encryption was complete, a ransom screen appeared demanding $300–$600 in Bitcoin. Victims had 3 days before the price doubled, and 7 days before the key was supposedly deleted.",
    code: "Demand: $300 BTC (doubles in 3d)\nTotal collected: ~$140,000\nKeys delivered: Almost never" },
];

const STATS = [
  { value: "150+", label: "Countries Affected", iconPath: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20"/>' },
  { value: "230K+", label: "Computers Infected", iconPath: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>' },
  { value: "$4–8B", label: "Estimated Damages", iconPath: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>' },
  { value: "~$140K", label: "Ransoms Actually Paid", iconPath: '<path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0zM12 9v4M12 17h.01"/>' },
];

const SECTORS = [
  { name: "Healthcare", example: "UK National Health Service (NHS)",
    impact: "19,000 appointments cancelled. Ambulances diverted. Patient records inaccessible during critical moments.", severity: 5 },
  { name: "Telecoms", example: "Telefónica (Spain)",
    impact: "Internal systems encrypted. Staff told to shut down PCs and disconnect from Wi-Fi while IT scrambled.", severity: 3 },
  { name: "Logistics", example: "FedEx / TNT Express",
    impact: "TNT (FedEx subsidiary) took months to fully recover. Estimated $400M in losses from disrupted shipments.", severity: 4 },
  { name: "Transportation", example: "Deutsche Bahn (Germany)",
    impact: "Departure boards and ticketing machines displayed ransom screens. Train operations continued but IT was severely impacted.", severity: 3 },
  { name: "Government", example: "Russia Interior Ministry",
    impact: "~1,000 computers infected, though critical systems were reportedly isolated. China reported campus networks heavily hit.", severity: 4 },
  { name: "Manufacturing", example: "Renault, Honda, Nissan",
    impact: "Production lines halted at multiple plants as precautionary measure or due to direct infection.", severity: 3 },
];

const PREVENTION = [
  { category: "Patch Management", colorClass: "prevention-blue",
    iconPath: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    items: [
      "Apply OS security patches immediately — WannaCry exploited a patch (MS17-010) available 59 days before the attack",
      "Disable deprecated protocols like SMBv1 which is no longer supported or needed",
      "Maintain an asset inventory to ensure no unpatched machine is overlooked"
    ]},
  { category: "Network Segmentation", colorClass: "prevention-green",
    iconPath: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20"/>',
    items: [
      "Isolate critical systems — WannaCry spread laterally because hospital networks had no segmentation",
      "Block SMB (ports 139, 445) at the perimeter and between network segments",
      "Implement zero-trust networking so every connection must be authenticated"
    ]},
  { category: "Backup Strategy", colorClass: "prevention-purple",
    iconPath: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
    items: [
      'Follow the 3-2-1 rule: 3 copies of data, 2 different media, 1 offsite/offline — "air-gapped" so ransomware cannot reach it',
      "Test backups regularly — a backup that cannot be restored is not a backup",
      "Automate backups and verify integrity with checksums"
    ]},
  { category: "User Awareness", colorClass: "prevention-orange",
    iconPath: '<path d="M12 2a4.5 4.5 0 00-4.5 4.5c0 1.5.5 2.5 1.5 3.5l-1 1c-1 1-1.5 2.5-1.5 4 0 3 2 5 5 5s5-2 5-5c0-1.5-.5-3-1.5-4l-1-1c1-1 1.5-2 1.5-3.5A4.5 4.5 0 0012 2z"/>',
    items: [
      "Train employees to recognize phishing — the primary delivery mechanism for most ransomware variants",
      "Enforce least-privilege access so compromised accounts have minimal blast radius",
      "Establish clear incident response plans tested via tabletop exercises"
    ]},
];

const CAPABILITIES = [
  { title: "Behavioral Anomaly Detection",
    iconPath: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
    desc: "Machine learning models trained on normal file system behavior can detect ransomware-like patterns — such as rapid mass file encryption or unusual read/write sequences — in real time, often before a significant number of files are encrypted.",
    metrics: ["~99% detection rate on known families", "Sub-second response time", "Low false-positive rates with tuning"] },
  { title: "Network Traffic Analysis",
    iconPath: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20"/>',
    desc: "Deep learning classifiers analyze network flows to detect lateral movement, unusual SMB traffic, C2 communication, and scanning behavior — blocking spread before it reaches critical systems.",
    metrics: ["Catches zero-day variants via behavioral signals", "Works on encrypted traffic via metadata", "Integrates with SIEM and SOAR platforms"] },
  { title: "Threat Intelligence & Prediction",
    iconPath: '<path d="M12 2a4.5 4.5 0 00-4.5 4.5c0 1.5.5 2.5 1.5 3.5l-1 1c-1 1-1.5 2.5-1.5 4 0 3 2 5 5 5s5-2 5-5c0-1.5-.5-3-1.5-4l-1-1c1-1 1.5-2 1.5-3.5A4.5 4.5 0 0012 2z"/>',
    desc: "NLP models continuously scan the dark web, vulnerability databases, and threat feeds to predict which vulnerabilities are likely to be weaponized — allowing security teams to prioritize patching before exploits are used.",
    metrics: ["7–14 days average prediction lead time", "Correlates CVEs with exploit kits", "Automated patch prioritization scores"] },
  { title: "Automated Incident Response",
    iconPath: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    desc: "AI-powered SOAR systems can automatically isolate infected endpoints, revoke compromised credentials, snapshot clean file states, and initiate forensic collection — all within seconds of detection.",
    metrics: ["Mean time to contain: seconds vs. hours", "Reduces analyst workload by ~70%", "Enables 24/7 automated response"] },
];

const PIPELINE = [
  { step: "Data Collection", desc: "Continuous telemetry from endpoints, network devices, email gateways, and cloud workloads fed into a centralized lake" },
  { step: "Feature Extraction", desc: "System call sequences, API call patterns, entropy measurements, network flow statistics, and PE file characteristics extracted" },
  { step: "Model Training", desc: "Ensemble of Random Forest, LSTM, and Transformer models trained on labeled malware/benign datasets including historical ransomware families" },
  { step: "Real-time Inference", desc: "Lightweight agent on each endpoint runs inference locally; cloud model handles network-level analysis at wire speed" },
  { step: "Adaptive Learning", desc: "Federated learning allows models to improve from new attacks across all participating organizations without sharing raw data" },
];

const AI_TABLE = [
  ["Known malware detection", "✅ High", "✅ High"],
  ["Zero-day / novel variants", "❌ Low", "✅ High"],
  ["Fileless malware", "❌ Missed", "✅ Detected"],
  ["WannaCry-like worm spread", "⚠️ After signature", "✅ Behavioral early"],
  ["False positive rate", "⚠️ Medium", "✅ Lower (tuned)"],
  ["Requires internet updates", "✅ Yes (slow)", "✅ Adaptive"],
];

const TOOLS = [
  { name: "CrowdStrike Falcon", desc: "AI-native EDR platform" },
  { name: "Darktrace", desc: "Unsupervised ML for network anomalies" },
  { name: "SentinelOne", desc: "Behavioral AI endpoint protection" },
  { name: "Microsoft Defender AI", desc: "MSFT's cloud-scale ML detection" },
  { name: "IBM QRadar + Watson", desc: "AI-driven SIEM & threat hunting" },
];

// ===== HELPERS =====
function svg(path, cls = '') {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="${cls}">${path}</svg>`;
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// ===== RENDERERS =====
function renderTimeline() {
  const container = document.getElementById('timelineContainer');
  container.innerHTML = TIMELINE.map((item, i) => `
    <div class="timeline-item">
      <div class="timeline-dot">${i + 1}</div>
      <div class="timeline-content">
        <div class="card">
          <p class="timeline-date">${item.date}</p>
          <h3 class="timeline-event">${item.event}</h3>
          <p class="timeline-detail">${item.detail}</p>
        </div>
      </div>
    </div>
  `).join('');
}

function renderSteps() {
  const container = document.getElementById('stepsContainer');
  container.innerHTML = STEPS.map((s, i) => `
    <div class="step ${i === 0 ? 'open' : ''}" data-step="${i}">
      <div class="step-header" onclick="toggleStep(${i})">
        <span class="step-num">${s.num}</span>
        <span class="step-title">${s.title}</span>
        <svg class="step-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><polyline points="6 9 12 15 18 9"/></svg>
      </div>
      <div class="step-body">
        <p class="step-desc">${s.desc}</p>
        <pre class="step-code">${escapeHtml(s.code)}</pre>
      </div>
    </div>
  `).join('');
}

function toggleStep(i) {
  const step = document.querySelector(`.step[data-step="${i}"]`);
  if (step) step.classList.toggle('open');
}

function renderStats() {
  const container = document.getElementById('statsGrid');
  container.innerHTML = STATS.map((s) => `
    <div class="stat-card">
      ${svg(s.iconPath, 'stat-icon')}
      <div class="stat-value">${s.value}</div>
      <div class="stat-label">${s.label}</div>
    </div>
  `).join('');
}

function renderSectors() {
  const container = document.getElementById('sectorsGrid');
  container.innerHTML = SECTORS.map((s) => `
    <div class="sector-card">
      <div class="sector-header">
        <div>
          <h4 class="sector-name">${s.name}</h4>
          <p class="sector-example">${s.example}</p>
        </div>
        <div class="severity-dots">
          ${[1,2,3,4,5].map((d) => `<span class="severity-dot ${d <= s.severity ? 'active' : ''}"></span>`).join('')}
        </div>
      </div>
      <p class="sector-impact">${s.impact}</p>
    </div>
  `).join('');
}

function renderPrevention() {
  const container = document.getElementById('preventionGrid');
  container.innerHTML = PREVENTION.map((p) => `
    <div class="prevention-card ${p.colorClass}">
      <div class="pc-header">
        ${svg(p.iconPath, 'pc-icon')}
        <h3 class="pc-title">${p.category}</h3>
      </div>
      <ul class="pc-list">
        ${p.items.map((i) => `<li><span class="marker">▸</span><span>${i}</span></li>`).join('')}
      </ul>
    </div>
  `).join('');
}

function renderCapabilities() {
  const container = document.getElementById('capabilitiesGrid');
  container.innerHTML = CAPABILITIES.map((c) => `
    <div class="cap-card">
      <div class="cap-head">
        <div class="cap-icon-box">${svg(c.iconPath)}</div>
        <h3 class="cap-title">${c.title}</h3>
      </div>
      <p class="cap-desc">${c.desc}</p>
      <div class="cap-metrics">
        ${c.metrics.map((m) => `<div class="cap-metric">${m}</div>`).join('')}
      </div>
    </div>
  `).join('');
}

function renderPipeline() {
  const container = document.getElementById('pipelineContainer');
  container.innerHTML = PIPELINE.map((p, i) => `
    <div class="pipeline-step">
      <div class="pipeline-num">${i + 1}</div>
      <h4>${p.step}</h4>
      <p>${p.desc}</p>
    </div>
  `).join('');
}

function renderAiTable() {
  const tbody = document.getElementById('aiTableBody');
  tbody.innerHTML = AI_TABLE.map(([cap, av, ai]) => `
    <tr><td>${cap}</td><td>${av}</td><td>${ai}</td></tr>
  `).join('');
}

function renderTools() {
  const list = document.getElementById('toolsList');
  list.innerHTML = TOOLS.map((t) => `
    <li><div><strong>${t.name}</strong><span class="desc"> — ${t.desc}</span></div></li>
  `).join('');
}

// ===== INTERACTIONS =====
function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

function setupNavbar() {
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = ['intro', 'case-study', 'working', 'impact', 'prevention', 'ai-model'];

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const target = link.getAttribute('data-section');
      scrollToSection(target);
    });
  });

  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');

    const scrollPos = window.scrollY + 120;
    let current = sections[0];
    for (let i = sections.length - 1; i >= 0; i--) {
      const el = document.getElementById(sections[i]);
      if (el && el.offsetTop <= scrollPos) { current = sections[i]; break; }
    }
    navLinks.forEach((l) => {
      l.classList.toggle('active', l.getAttribute('data-section') === current);
    });
  }, { passive: true });
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  renderTimeline();
  renderSteps();
  renderStats();
  renderSectors();
  renderPrevention();
  renderCapabilities();
  renderPipeline();
  renderAiTable();
  renderTools();
  setupNavbar();
});
