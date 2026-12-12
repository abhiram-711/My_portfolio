'use strict';
const $ = s => document.querySelector(s);
const github = 'https://github.com/abhiram-711/';
const projects = [
    {
        name: 'L1-SOC Automation Pipeline',
        type: 'defense',
        code: 'SOC / 001',
        repo: 'AI-SOC-Automation-Pipeline',
        image: 'assets/project-soc.svg',
        alt: 'Abstract AI Security Operations Center automation pipeline with SIEM telemetry, deduplication rings, and AI triage core',
        desc: 'Automated alert triage, enrichment, threat scoring and incident routing.',
        tags: ['Wazuh', 'n8n', 'Docker', 'Llama 3.3', 'MITRE ATT&CK'],
        facts: ['31-node SOAR workflow', 'SHA-256 fingerprinting with a five-minute deduplication window reduced 27 alerts to 3 in a project test.', '0–100 threat scoring with AbuseIPDB and VirusTotal.', '5.24-second Slack/Jira response in an Atomic Red Team LSASS simulation (T1003.001).']
    },
    {
        name: 'Community Scam Map Platform',
        type: 'engineering',
        code: 'INTEL / 002',
        repo: 'Community-Scam-Map-Platform',
        image: 'assets/project-scam-map.jpg',
        alt: 'Dark wireframe threat intelligence map with glowing cluster nodes and a cryptographic security shield',
        desc: 'Privacy-first scam intelligence, evidence forensics and anti-abuse engineering.',
        tags: ['FastAPI', 'React', 'PyNaCl', 'OCR', 'Pytest'],
        facts: ['Ed25519 signed license middleware with clock-rollback protection.', 'Gmail OTP 2FA and PIN-level privacy controls.', '100-point trust engine using subnet clustering and corroboration.', 'Offline OCR extracts UPI UTRs and transaction details to identify recycled evidence.']
    },
    {
        name: 'AI Video Summarizer',
        type: 'engineering',
        code: 'AI / 003',
        repo: 'AI-video-summarizer',
        image: 'assets/project-video-ai.jpg',
        alt: 'Glass video timeline frames streaming through a glowing neural prism into structured AI summary cards',
        desc: 'Automated video insight extraction and summarization.',
        tags: ['Python', 'AI', 'NLP'],
        facts: ['Public GitHub project for extracting and summarizing video content.']
    }
];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function render(filter = 'all') { $('#projects').innerHTML = projects.map((p, i) => filter === 'all' || p.type === filter ? `<article class="panel project"><div class="visual"><img src="${esc(p.image)}" alt="${esc(p.alt)}" loading="lazy"/><span class="visual-code">${esc(p.code)}</span></div><small>${p.code} / PROJECT</small><h3>${p.name}</h3><p>${p.desc}</p><div class="tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div><button data-detail="${i}">Case study ↗</button> <a class="secondary" href="${github + p.repo}" target="_blank" rel="noopener noreferrer">Source ↗</a></article>` : '').join(''); }
render();
document.querySelectorAll('[data-filter]').forEach(b => b.onclick = () => { document.querySelectorAll('[data-filter]').forEach(x => { x.classList.toggle('active', x === b); x.setAttribute('aria-pressed', String(x === b)); }); render(b.dataset.filter); });
$('#projects').onclick = e => { const b = e.target.closest('[data-detail]'); if (!b)
    return; const p = projects[Number(b.dataset.detail)]; $('#detailbody').innerHTML = `<small>${p.code}</small><h2>${p.name}</h2><p>${p.desc}</p><ul>${p.facts.map(f => `<li>${f}</li>`).join('')}</ul><a class="primary" href="${github + p.repo}">View repository ↗</a>`; $('#detail').showModal(); };
$('#close').onclick = () => $('#detail').close();
const skills = { 'Security operations': ['SIEM / SOAR', 'SOC operations', 'Incident response', 'Threat detection'], 'Offensive security': ['Nmap', 'Burp Suite', 'Metasploit', 'Vulnerability assessment'], 'Detection & intelligence': ['Wazuh', 'Wireshark', 'MITRE ATT&CK', 'Threat intelligence'], 'Programming': ['Python', 'C', 'Bash', 'JavaScript'], 'Cloud & DevOps': ['AWS EC2 / S3 / IAM', 'Linux', 'Git / GitHub', 'Docker'], 'Engineering foundations': ['Networking', 'Operating systems', 'Data structures', 'FastAPI / React'] };
$('#skillgrid').innerHTML = Object.entries(skills).map(([k, v]) => `<article class="panel"><h3>${k}</h3><div class="tags">${v.map(t => `<span>${t}</span>`).join('')}</div></article>`).join('');
const articles = [
    {
        category: 'SOC AUTOMATION · MEDIUM',
        title: 'We Built an AI Tier-1 SOC Analyst with Wazuh, n8n, and Llama 3.3',
        desc: 'Architecting an automated L1 SOC triage pipeline combining Wazuh SIEM alerts, n8n orchestration, threat intelligence enrichment, and Llama 3.3 analysis.',
        tags: ['Wazuh', 'n8n', 'Llama 3.3', 'SOAR'],
        image: 'https://miro.medium.com/v2/resize:fit:1200/1*uBGS7l4q-HX9reV4dw8hPg.jpeg',
        alt: 'AI-SOC Automation Pipeline capstone cover banner from Medium',
        url: 'https://medium.com/@abhirammaheshwarapu114/we-built-an-ai-tier-1-soc-analyst-with-wazuh-n8n-and-llama-3-3-ai-soc-automation-pipeline-f9af9e134592?sharedUserId=abhirammaheshwarapu114'
    },
    {
        category: 'NETWORKING · TRYHACKME',
        title: 'Networking Core Protocols — TryHackMe Guided Walkthroughs',
        desc: 'Hands-on walkthrough covering DNS records, WHOIS, HTTP over Telnet, FTP, and core email protocols including SMTP, POP3, and IMAP.',
        tags: ['TryHackMe', 'DNS', 'HTTP', 'SMTP'],
        image: 'https://miro.medium.com/v2/resize:fit:875/1*yrDpNtQSp2OIwlb4PZHsrA.jpeg',
        alt: 'Networking Core Protocols figure from Medium walkthrough',
        url: 'https://medium.com/@abhirammaheshwarapu114/networking-core-protocols-tryhackme-guided-walkthroughs-38e0700a7a8d?sharedUserId=abhirammaheshwarapu114'
    },
    {
        category: 'NETWORKING · TRYHACKME',
        title: 'Networking Essentials — TryHackMe Guided Walkthroughs',
        desc: 'Foundational packet and routing walkthrough exploring DHCP discovery, ARP resolution, ICMP TTL behavior, and NAT fundamentals.',
        tags: ['TryHackMe', 'DHCP', 'ARP', 'ICMP'],
        image: 'https://miro.medium.com/v2/resize:fit:875/1*qXSEZGwwnriuU6zjVp7TeA.png',
        alt: 'Networking Essentials diagram from Medium walkthrough',
        url: 'https://medium.com/@abhirammaheshwarapu114/networking-essentials-tryhackme-guided-walkthroughs-6e9ad1c982a0?sharedUserId=abhirammaheshwarapu114'
    }
];
const articlesEl = $('#articles');
if (articlesEl) {
    articlesEl.innerHTML = articles.map(a => `<article class="panel article-card"><a class="article-cover" href="${esc(a.url)}" target="_blank" rel="noopener noreferrer"><img src="${esc(a.image)}" alt="${esc(a.alt)}" loading="lazy" referrerpolicy="no-referrer"/></a><small>${esc(a.category)}</small><h3>${esc(a.title)}</h3><p>${esc(a.desc)}</p><div class="tags">${a.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div><div class="article-footer"><span>Medium</span><a href="${esc(a.url)}" target="_blank" rel="noopener noreferrer">Read article ↗</a></div></article>`).join('');
}
const output = $('#output');
function line(s) { const p = document.createElement('p'); p.textContent = s; output.append(p); output.scrollTop = output.scrollHeight; }
function run(raw) { const c = raw.trim().toLowerCase(); if (!c)
    return; if (c === 'clear') {
    output.replaceChildren();
    return;
} line('visitor@sec:~$ ' + raw); const replies = { help: 'Commands: whoami, projects, skills, writing, contact, scan, resume, clear', whoami: 'Abhiram Maheshwarapu | B.Tech CSE (Cybersecurity) | SR University', projects: '01 L1-SOC Automation Pipeline\n02 Community Scam Map Platform\n03 AI Video Summarizer', skills: 'Wazuh · n8n · Python · Linux · MITRE ATT&CK · VAPT', writing: '01 We Built an AI Tier-1 SOC Analyst with Wazuh, n8n, and Llama 3.3\n02 Networking Core Protocols — TryHackMe Guided Walkthroughs\n03 Networking Essentials — TryHackMe Guided Walkthroughs', contact: 'work.abhirammaheshwarapu@gmail.com', scan: 'SIMULATION ONLY: portfolio modules available. No network scan performed.', resume: 'Resume available via the Resume button (Google Drive).' }; line(replies[c] || 'Unknown command. Type help.'); }
$('#terminal').onsubmit = e => { e.preventDefault(); run($('#cmd').value); $('#cmd').value = ''; };
document.querySelectorAll('[data-command]').forEach(b => b.onclick = () => run(b.dataset.command));
$('#menu').onclick = () => { const open = $('#nav').classList.toggle('open'); $('#menu').setAttribute('aria-expanded', String(open)); };
$('#nav').onclick = () => { $('#nav').classList.remove('open'); $('#menu').setAttribute('aria-expanded', 'false'); };
const themes = ['violet', 'cyan', 'coral', 'emerald'];
const themeColors = {
    violet: { hex: '#a698e0', rgb: '166,152,224' },
    cyan: { hex: '#72b6d4', rgb: '114,182,212' },
    coral: { hex: '#d98794', rgb: '217,135,148' },
    emerald: { hex: '#6fc7a5', rgb: '111,199,165' }
};
let themeIndex = Math.max(0, themes.indexOf(localStorage.getItem('sec-theme') || 'violet'));
function applyTheme(name) {
    document.body.dataset.theme = name;
    try { localStorage.setItem('sec-theme', name); } catch {}
}
applyTheme(themes[themeIndex]);
$('#palette').onclick = () => {
    themeIndex = (themeIndex + 1) % themes.length;
    applyTheme(themes[themeIndex]);
};
$('#simulate').onclick = async () => { const b = $('#simulate'); b.disabled = true; const stages = [...document.querySelectorAll('#pipeline span')]; stages.forEach(s => s.classList.remove('done')); const messages = ['Synthetic Windows event received.', '27 synthetic alerts collapsed into 3 unique alerts.', 'Mock threat intelligence enrichment completed.', 'Illustrative risk score: 82/100.', 'Simulated high-priority ticket routed. No real ticket sent.']; for (let i = 0; i < stages.length; i++) {
    await new Promise(r => setTimeout(r, 450));
    stages[i].classList.add('done');
    $('#simlog').textContent = messages[i];
} b.disabled = false; };
$('#copy').onclick = async () => { try {
    await navigator.clipboard.writeText('work.abhirammaheshwarapu@gmail.com');
    $('#copystatus').textContent = 'Email copied.';
}
catch {
    $('#copystatus').textContent = 'Email: work.abhirammaheshwarapu@gmail.com';
} };
const contactForm = $('#contact-form');
if (contactForm) {
    contactForm.onsubmit = async e => {
        e.preventDefault();
        const sendBtn = $('#send-btn');
        const statusEl = $('#copystatus');
        const name = ($('#contact-name')?.value || '').trim();
        const from = ($('#contact-from')?.value || '').trim();
        const subject = ($('#contact-subject')?.value || '').trim() || 'Portfolio Inquiry';
        const message = ($('#contact-message')?.value || '').trim();
        const botcheck = Boolean(contactForm.querySelector('[name="botcheck"]')?.checked);
        if (botcheck) return;
        if (location.protocol === 'file:') {
            const body = `From: ${name} (${from})\n\n${message}`;
            location.href = `mailto:work.abhirammaheshwarapu@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            statusEl.textContent = 'Run over HTTP/HTTPS for direct sending, or send via your mail app.';
            return;
        }
        if (sendBtn) {
            sendBtn.disabled = true;
            sendBtn.textContent = 'Sending…';
        }
        statusEl.textContent = 'Sending message…';
        try {
            const res = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    access_key: 'bca9e653-b9d3-42fc-912d-cc381babac85',
                    from_name: 'Abhiram Portfolio',
                    name,
                    email: from,
                    subject: `[Portfolio] ${subject}`,
                    message,
                    botcheck: false
                })
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok || !data.success) {
                throw new Error(data.message || `HTTP ${res.status}`);
            }
            contactForm.reset();
            statusEl.textContent = 'Message sent directly to work.abhirammaheshwarapu@gmail.com.';
            const sentDialog = $('#sent-dialog');
            if (sentDialog && typeof sentDialog.showModal === 'function' && !sentDialog.open) {
                sentDialog.showModal();
            }
        } catch (err) {
            const msg = String(err && err.message ? err.message : '');
            statusEl.textContent = `Could not send directly (${msg || 'network error'}). Please use Copy email or click the email link above.`;
        } finally {
            if (sendBtn) {
                sendBtn.disabled = false;
                sendBtn.textContent = 'Send message →';
            }
        }
    };
}
const sentDialog = $('#sent-dialog');
if (sentDialog) {
    const closeSent = () => sentDialog.open && sentDialog.close();
    const sentClose = $('#sent-close');
    const sentDone = $('#sent-done');
    if (sentClose) sentClose.onclick = closeSent;
    if (sentDone) sentDone.onclick = closeSent;
    sentDialog.addEventListener('click', e => {
        if (e.target === sentDialog) closeSent();
    });
}
const canvas = $('#network'), ctx = canvas.getContext('2d');
const glyphs = ['A', 'M', '0', '1', 'S', 'E', 'C', '>', '{', '}'];
let dots = [], w, h;
function resize() { w = canvas.width = innerWidth; h = canvas.height = innerHeight; dots = Array.from({ length: Math.min(72, Math.floor(w / 16)) }, (_, idx) => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .28, vy: (Math.random() - .5) * .28, char: idx % 4 === 0 ? glyphs[idx % glyphs.length] : null })); }
function draw() { ctx.clearRect(0, 0, w, h); const active = themeColors[document.body.dataset.theme] || themeColors.violet; const dotColor = active.hex; const strokeRgb = active.rgb; ctx.font = '10px ui-monospace,SFMono-Regular,Consolas,monospace'; for (let i = 0; i < dots.length; i++) {
    const a = dots[i];
    a.x = (a.x + a.vx + w) % w;
    a.y = (a.y + a.vy + h) % h;
    ctx.fillStyle = `rgba(${strokeRgb},.72)`;
    ctx.beginPath();
    ctx.arc(a.x, a.y, 1.4, 0, Math.PI * 2);
    ctx.fill();
    if (a.char) {
        ctx.fillStyle = `rgba(${strokeRgb},.42)`;
        ctx.fillText(a.char, a.x + 5, a.y + 3);
    }
    for (let j = i + 1; j < dots.length; j++) {
        const b = dots[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 120) {
            ctx.strokeStyle = `rgba(${strokeRgb},${.18 * (1 - d / 120)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
        }
    }
} if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
    requestAnimationFrame(draw); }
if (ctx) {
    resize();
    draw();
    addEventListener('resize', resize);
}

// Keyboard navigation and interactive constellation.
const destinations = {
    home: 'Identity / Home',
    about: 'About',
    skills: 'Skills and analyst challenge',
    operations: 'Projects and SOC simulation',
    badges: 'Badges and certifications',
    writing: 'Writing and Medium blogs',
    contact: 'Contact'
};
const navLinks = [...document.querySelectorAll('#nav a')];
function setActiveNav(id) {
    navLinks.forEach(link => {
        const isCurrent = link.getAttribute('href') === '#' + id;
        link.classList.toggle('active', isCurrent);
        if (isCurrent) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
    });
}
function updateActiveNav() {
    const sections = navLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
    if (!sections.length) return;
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 24) {
        setActiveNav(sections[sections.length - 1].id);
        return;
    }
    const marker = scrollY + Math.min(260, innerHeight * 0.35);
    let current = sections[0].id;
    for (const sec of sections) {
        if (sec.offsetTop <= marker) current = sec.id;
    }
    setActiveNav(current);
}
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        const id = link.getAttribute('href').slice(1);
        if (id) setActiveNav(id);
    });
});
addEventListener('scroll', updateActiveNav, { passive: true });
updateActiveNav();
const commandDialog = $('#command-dialog');
function jumpTo(id) {
    if (commandDialog.open) commandDialog.close();
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}
function showCommands() {
    const query = $('#command-search').value.toLowerCase();
    const results = $('#command-results');
    results.replaceChildren();
    Object.entries(destinations).forEach(([id, label]) => {
        if (!label.toLowerCase().includes(query)) return;
        const button = document.createElement('button');
        button.textContent = label;
        button.onclick = () => jumpTo(id);
        results.append(button);
    });
}
function openCommands() {
    if (!commandDialog.open) commandDialog.showModal();
    $('#command-search').value = '';
    showCommands();
    $('#command-search').focus();
}
const cmdOpen = $('#command-open');
if (cmdOpen) cmdOpen.onclick = openCommands;
$('#command-search').oninput = showCommands;
document.addEventListener('keydown', event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        openCommands();
    }
});
document.querySelectorAll('[data-jump]').forEach(button => {
    button.onclick = () => jumpTo(button.dataset.jump);
});
document.querySelectorAll('[data-answer]').forEach(button => {
    button.onclick = () => {
        $('#challenge-result').textContent = button.dataset.answer === 'yes'
            ? 'Correct. Validate context and corroborate evidence before deciding containment.'
            : 'Try again. Preserve evidence and investigate suspicious activity.';
    };
});
addEventListener('scroll', () => {
    const range = document.documentElement.scrollHeight - innerHeight;
    $('#progress').style.width = `${range > 0 ? scrollY / range * 100 : 0}%`;
}, { passive: true });
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08 });
    document.querySelectorAll('main section:not(.hero)').forEach(section => {
        section.classList.add('reveal');
        observer.observe(section);
    });
}

// Cinematic scenes and interactive skill explorer.
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('.scene, .mini-scene').forEach(sceneEl => {
    sceneEl.addEventListener('pointermove', event => {
        if (reducedMotion.matches || event.pointerType === 'touch') return;
        const bounds = sceneEl.getBoundingClientRect();
        sceneEl.style.setProperty('--ry', `${(event.clientX - bounds.left - bounds.width / 2) / 18}deg`);
        sceneEl.style.setProperty('--rx', `${-(event.clientY - bounds.top - bounds.height / 2) / 18}deg`);
    });
    sceneEl.addEventListener('pointerleave', () => {
        sceneEl.style.setProperty('--ry', '0deg');
        sceneEl.style.setProperty('--rx', '0deg');
    });
});
document.addEventListener('pointermove', event => {
    if (reducedMotion.matches || event.pointerType === 'touch') return;
    const box = event.target.closest('.panel, .metrics article, .skillgrid, .ticker-pill, .primary, .secondary, button:not(.artifact), .connect-github, .connect-linkedin');
    if (!box) return;
    const r = box.getBoundingClientRect();
    box.style.setProperty('--mx', `${event.clientX - r.left}px`);
    box.style.setProperty('--my', `${event.clientY - r.top}px`);
}, { passive: true });
const skillGrid = document.querySelector('#skillgrid');
const tabs = document.createElement('div');
tabs.className = 'skill-tabs';
const display = document.createElement('article');
display.className = 'skill-display';
skillGrid.replaceChildren(tabs, display);
function selectSkill(name, button) {
    for (const tab of tabs.children) {
        tab.classList.toggle('active', tab === button);
        tab.setAttribute('aria-pressed', String(tab === button));
    }
    display.innerHTML = `<h3>${esc(name)}</h3><div class="tags">${skills[name].map(skill => `<span>${esc(skill)}</span>`).join('')}</div>`;
    if (!reducedMotion.matches && display.animate) display.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:300});
}
for (const name of Object.keys(skills)) {
    const button = document.createElement('button');
    button.textContent = name;
    button.onclick = () => selectSkill(name, button);
    tabs.append(button);
}
selectSkill(Object.keys(skills)[0], tabs.firstElementChild);
const words = ['digital defense.', 'security automation.', 'actionable intelligence.'];
let wordIndex = 0;
if (!reducedMotion.matches) setInterval(() => {
    const word = document.querySelector('#rotating-word');
    word.textContent = words[++wordIndex % words.length];
    if (word.animate) word.animate([{opacity:0},{opacity:1}],{duration:450});
}, 3000);

// Interactive About dossier (Overview, Education, TryHackMe).
const aboutStage = $('#about-stage');
const aboutTabs = [...document.querySelectorAll('[data-about-tab]')];
const aboutJumpers = [...document.querySelectorAll('[data-about-jump]')];
const aboutViews = {
    overview: {
        eyebrow: '01 / PROFILE OVERVIEW',
        title: 'Security automation & defense',
        lead: 'I build security automation that turns noisy alerts into actionable intelligence. My focus is on <em>threat detection, incident response and secure engineering</em> — backed by practical labs and hands-on projects.',
        pills: [
            { label: 'SOC Automation', note: 'Built a 31-node Wazuh + n8n + Llama 3.3 L1 triage workflow reducing alert noise by 89% in project testing.' },
            { label: 'Threat Detection', note: 'Hands-on alert enrichment, MITRE ATT&CK mapping, and log analysis across endpoints and network traffic.' },
            { label: 'Secure Engineering', note: 'Built FastAPI + React systems with Ed25519 request verification, OTP 2FA, and automated test coverage.' }
        ],
        action: '<button class="secondary" type="button" data-about-jump="education">Explore Education →</button><button class="secondary" type="button" data-about-jump="tryhackme">Explore TryHackMe →</button>'
    },
    education: {
        eyebrow: '02 / EDUCATION · 2023–2027',
        title: 'SR University — B.Tech CSE (Cybersecurity)',
        copy: 'Warangal, India · Undergraduate specialization in cybersecurity engineering, network defense, and systems architecture.',
        meter: { label: 'Academic Standing', value: '7.65 / 10 GPA', width: 74.7 },
        pills: [
            { label: 'SOC & SIEM', note: 'Applied academic security foundations to Wazuh SIEM deployment and automated SOAR pipelines.' },
            { label: 'Networking', note: 'Core TCP/IP protocols, packet inspection with Wireshark, and Cisco Introduction to Networks.' },
            { label: 'Systems & Code', note: 'Data structures, Operating Systems, Python, C, and Bash scripting for security tooling.' },
            { label: 'Cloud Foundations', note: 'Completed AWS Academy Cloud Foundations covering EC2, S3, and IAM security controls.' }
        ],
        action: '<a class="secondary" href="#badges">View certifications ↓</a>'
    },
    tryhackme: {
        eyebrow: '03 / TRAINING PLATFORM · HANDS-ON LABS',
        title: 'TryHackMe — Top 6% · 72+ labs',
        copy: 'Résumé-reported global ranking backed by continuous practical labs across offensive and defensive fundamentals.',
        meter: { label: 'Practical Milestone', value: '72+ Labs Completed', width: 88 },
        pills: [
            { label: 'Web security', note: 'Testing web vulnerabilities, HTTP request manipulation, and validation with Burp Suite.' },
            { label: 'Networking', note: 'Completed TryHackMe Networking Essentials & Core Protocols — documented in Medium walkthroughs.' },
            { label: 'Linux', note: 'Command-line investigation, file permissions, service inspection, and system administration.' },
            { label: 'Reconnaissance', note: 'Port discovery, service enumeration, and target profiling with Nmap and DNS tooling.' },
            { label: 'Privilege escalation', note: 'Identifying misconfigurations and post-exploitation paths to strengthen defensive hardening.' }
        ],
        action: '<a class="primary" href="https://tryhackme.com/p/Abhirammaheshwarapu" target="_blank" rel="noopener noreferrer">View TryHackMe profile ↗</a><a class="secondary" href="#writing">Read walkthroughs ↓</a>'
    }
};
function selectAbout(key) {
    const data = aboutViews[key];
    if (!data || !aboutStage) return;
    aboutTabs.forEach(btn => {
        const active = btn.dataset.aboutTab === key;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-selected', String(active));
    });
    aboutJumpers.forEach(el => {
        if (el.classList.contains('about-mini')) el.classList.toggle('active', el.dataset.aboutJump === key);
    });
    aboutStage.innerHTML = `
        <div>
            <small>${esc(data.eyebrow)}</small>
            <h3>${esc(data.title)}</h3>
            ${data.lead ? `<p class="about-lead">${data.lead}</p>` : ''}
            ${data.copy ? `<p class="about-copy">${esc(data.copy)}</p>` : ''}
            ${data.meter ? `<div class="about-meter"><div class="about-meter-head"><span>${esc(data.meter.label)}</span><strong>${esc(data.meter.value)}</strong></div><div class="about-track"><div class="about-fill" style="width:${data.meter.width}%"></div></div></div>` : ''}
            <div class="about-pills">${data.pills.map((p, i) => `<button type="button" class="about-pill-btn${i === 0 ? ' active' : ''}" data-pill-index="${i}">${esc(p.label)}</button>`).join('')}</div>
            <div class="about-focus-note">${esc(data.pills[0].note)}</div>
        </div>
        <div class="about-actions">${data.action}</div>`;
    aboutStage.querySelectorAll('[data-pill-index]').forEach(pillBtn => {
        pillBtn.onclick = () => {
            aboutStage.querySelectorAll('[data-pill-index]').forEach(x => x.classList.toggle('active', x === pillBtn));
            const noteEl = aboutStage.querySelector('.about-focus-note');
            if (noteEl) noteEl.textContent = data.pills[Number(pillBtn.dataset.pillIndex)].note;
        };
    });
    aboutStage.querySelectorAll('[data-about-jump]').forEach(jumpBtn => {
        jumpBtn.onclick = () => selectAbout(jumpBtn.dataset.aboutJump);
    });
    if (!reducedMotion.matches && aboutStage.animate) {
        aboutStage.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 260 });
    }
}
aboutTabs.forEach(btn => btn.addEventListener('click', () => selectAbout(btn.dataset.aboutTab)));
aboutJumpers.forEach(el => {
    el.addEventListener('click', () => selectAbout(el.dataset.aboutJump));
    if (el.tagName !== 'BUTTON') {
        el.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                selectAbout(el.dataset.aboutJump);
            }
        });
    }
});
selectAbout('overview');
