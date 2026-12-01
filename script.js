/* ============================================================
   Portofolio Digital — Kelas X PPLG
   Semua teks & tautan ada di objek DATA. Tandai [..] = TODO.
   ============================================================ */

document.documentElement.classList.add('js');

const bi = (id, en) => ({ id, en });

/* ---------- UI strings ---------- */
const DICT = {
  id: {
    skip: 'Lewati ke konten',
    navHome: 'Beranda', navAbout: 'Tentang', navSkills: 'Keahlian', navProjects: 'Proyek',
    navExperience: 'Pengalaman', navCertificates: 'Sertifikat', navContact: 'Kontak', navGame: 'Game',
    heroKicker: 'Portofolio Digital · Kelas X PPLG',
    heroCtaProjects: 'Lihat karya', heroCtaContact: 'Hubungi aku',
    portraitCaption: 'Foto profil',
    statProjects: 'Karya', statCertificates: 'Sertifikat', statExperience: 'Aktivitas',
    focusLearning: 'Sedang belajar', focusNow: 'Fokus saat ini', focusStatus: 'Status',
    aboutKicker: 'Perkenalan', aboutTitle: 'Tentang Saya', aboutBioLabel: 'Deskripsi diri',
    aboutPrivacy: 'Data pribadi sensitif sengaja tidak ditampilkan.',
    labelRole: 'Peran', labelSchool: 'Sekolah', labelInterests: 'Minat teknologi', labelCareer: 'Tujuan karier', labelContact: 'Balasan',
    skillsKicker: 'Apa yang bisa saya lakukan', skillsTitle: 'Keahlian',
    skillsTechnical: 'Keahlian Teknis', skillsSoft: 'Keahlian Nonteknis',
    skillsNote: 'Persentase adalah contoh — sesuaikan dengan kemampuanmu sejujurnya.',
    projectsKicker: 'Karya pilihan', projectsTitle: 'Proyek / Karya',
    projectsSub: 'Cari judul atau teknologi, lalu saring berdasarkan kategori.',
    searchPlaceholder: 'Cari proyek…', filterAll: 'Semua', filterWeb: 'Web', filterGame: 'Game', filterAsset: 'Aset', filterUI: 'UI/UX',
    openDetails: 'Lihat detail →', details: 'Detail proyek +', playGame: '▶ Mainkan game', noResults: 'Tidak ada proyek yang cocok.', reset: 'Atur ulang',
    detailKicker: 'Detail proyek', detailProblem: 'Masalah / kebutuhan', detailGoal: 'Tujuan',
    detailTech: 'Teknologi', detailRole: 'Peran saya', detailFeatures: 'Fitur utama',
    detailBackground: 'Latar belakang', detailProcess: 'Proses pengerjaan', detailDesign: 'Rancangan',
    detailChallenge: 'Tantangan', detailSolution: 'Solusi', detailResult: 'Hasil', detailLearning: 'Pembelajaran',
    demo: 'Demo', repo: 'Repository', certLink: 'Lihat berkas',
    expKicker: 'Pengalaman & aktivitas', expTitle: 'Pengalaman',
    certKicker: 'Pendidikan & bukti kompetensi', certTitle: 'Pendidikan & Sertifikat',
    schoolLabel: 'Sekolah',
    certSoon: 'Coming soon — sertifikat belum tersedia.',
    contactKicker: 'Yuk, ngobrol', contactTitle: 'Kontak',
    contactLead: 'Halo! Aku senang jika kamu menghubungiku untuk kolaborasi, pertanyaan, atau sekadar salam.',
    formTitle: 'Kirim pesan', formName: 'Nama *', formEmail: 'Email *',
    formMessage: 'Pesan *', formMin: '(minimal 12 karakter)', formSubmit: 'Kirim pesan',
    formNote: 'Demo: pesan hanya tersimpan di perangkat ini. Untuk balasan, gunakan tautan email di atas.',
    statusInvalid: 'Lengkapi nama, email yang valid, dan pesan minimal 12 karakter.',
    statusSent: 'Tersimpan sebagai draf di perangkat ini. Hubungi lewat email untuk balasan.',
    cv: 'Unduh CV', gameTitle: 'Tangkap Bug',
    gameKicker: 'Istirahat sejenak', gameLead: 'Satu mini-game kecil: tangkap bug yang muncul sebelum waktu habis.',
    footerIndex: 'Indeks', footerElsewhere: 'Di tempat lain', footerColophon: 'Colophon', footerMeta: 'Metode',
    footerBuilt: 'Dibuat dengan HTML, CSS, dan JavaScript.', footerRights: 'Seluruh hak cipta dilindungi.',
    backToTop: 'Kembali ke atas',
    gameScore: 'Skor', gameBest: 'Terbaik', gameTime: 'Waktu',
    gameIdle: 'Tekan mulai, lalu tangkap bug yang muncul.',
    gameStart: 'Mulai', gameAgain: 'Main lagi',
    gameHint: 'Klik atau tekan Enter saat bug muncul. Klik kosong mengurangi skor.',
    gameOver: 'Waktu habis! Skor kamu:',
    toastCv: 'TODO: taruh cv.pdf di folder assets lalu ubah tautan di DATA.',
    toastPlaceholder: 'TODO: isi nilai ini di objek DATA/script.js terlebih dahulu.'
  },
  en: {
    skip: 'Skip to content',
    navHome: 'Home', navAbout: 'About', navSkills: 'Skills', navProjects: 'Projects',
    navExperience: 'Experience', navCertificates: 'Certificates', navContact: 'Contact', navGame: 'Game',
    heroKicker: 'Digital Portfolio · Grade XII PPLG',
    heroCtaProjects: 'View work', heroCtaContact: 'Get in touch',
    portraitCaption: 'Profile photo',
    statProjects: 'Projects', statCertificates: 'Certificates', statExperience: 'Activities',
    focusLearning: 'Currently learning', focusNow: 'Current focus', focusStatus: 'Status',
    aboutKicker: 'Introduction', aboutTitle: 'About Me', aboutBioLabel: 'Short bio',
    aboutPrivacy: 'Sensitive personal data is intentionally left out.',
    labelRole: 'Role', labelSchool: 'School', labelInterests: 'Tech interests', labelCareer: 'Career goal', labelContact: 'Reply',
    skillsKicker: 'What I can do', skillsTitle: 'Skills',
    skillsTechnical: 'Technical Skills', skillsSoft: 'Soft Skills',
    skillsNote: 'Percentages are examples — adjust them honestly.',
    projectsKicker: 'Selected work', projectsTitle: 'Projects',
    projectsSub: 'Search by title or technology, then filter by category.',
    searchPlaceholder: 'Search projects…', filterAll: 'All', filterWeb: 'Web', filterGame: 'Game', filterAsset: 'Assets', filterUI: 'UI/UX',
    openDetails: 'View details →', details: 'Project details +', playGame: '▶ Play game', noResults: 'No matching projects.', reset: 'Reset',
    detailKicker: 'Project detail', detailProblem: 'Problem / need', detailGoal: 'Goal',
    detailTech: 'Technologies', detailRole: 'My role', detailFeatures: 'Key features',
    detailBackground: 'Background', detailProcess: 'Process', detailDesign: 'Design',
    detailChallenge: 'Challenge', detailSolution: 'Solution', detailResult: 'Result', detailLearning: 'What I learned',
    demo: 'Live demo', repo: 'Repository', certLink: 'View file',
    expKicker: 'Experience & activities', expTitle: 'Experience',
    certKicker: 'Education & proof of competence', certTitle: 'Education & Certificates',
    schoolLabel: 'School',
    certSoon: 'Coming soon — no certificates yet.',
    contactKicker: 'Say hello', contactTitle: 'Contact',
    contactLead: 'Hi! I would love to hear about collaborations, questions, or just a hello.',
    formTitle: 'Send a message', formName: 'Name *', formEmail: 'Email *',
    formMessage: 'Message *', formMin: '(min. 12 characters)', formSubmit: 'Send message',
    formNote: 'Demo: messages are saved on this device only. Use the email link above for a real reply.',
    statusInvalid: 'Please enter a name, a valid email, and a message of at least 12 characters.',
    statusSent: 'Saved as a draft on this device. Reach out by email for a reply.',
    cv: 'Download CV', gameTitle: 'Catch the Bug',
    gameKicker: 'A quick break', gameLead: 'A tiny mini-game: catch the bugs before the timer runs out.',
    footerIndex: 'Index', footerElsewhere: 'Elsewhere', footerColophon: 'Colophon', footerMeta: 'Method',
    footerBuilt: 'Built with HTML, CSS, and JavaScript.', footerRights: 'All rights reserved.',
    backToTop: 'Back to top',
    gameScore: 'Score', gameBest: 'Best', gameTime: 'Time',
    gameIdle: 'Press start, then catch the bugs that appear.',
    gameStart: 'Start', gameAgain: 'Play again',
    gameHint: 'Click or press Enter on a bug. Empty clicks cost a point.',
    gameOver: 'Time is up! Your score:',
    toastCv: 'TODO: put cv.pdf in assets and update the link in DATA.',
    toastPlaceholder: 'TODO: fill this value in the DATA object in script.js first.'
  }
};

/* ---------- Konten portofolio (placeholder ditandai [...]) ---------- */
const DATA = {
  profile: {
    name: bi('Azwa Aulia Ardhani', 'Azwa Aulia Ardhani'),
    roles: [
      bi('Game Developer', 'Game Developer'),
      bi('Pelajar PPLG', 'PPLG Student'),
      bi('Creative Coder', 'Creative Coder')
    ],
    intro: bi(
      'Aku pelajar PPLG yang fokus membuat game — dari ide dan mekanik sampai aset, coding, dan playtest.',
      'I am a PPLG student focused on making games — from ideas and mechanics to assets, coding, and playtesting.'
    ),
    about: bi(
      'Aku menyukai proses mengubah ide sederhana menjadi game yang bisa dimainkan. Saat ini aku belajar logika pemrograman lewat Scratch dan JavaScript, merancang aset visual, serta menguji mekanik supaya permainan terasa menyenangkan.',
      'I enjoy turning simple ideas into playable games. Right now I am learning programming logic through Scratch and JavaScript, designing visual assets, and testing mechanics so the game feels fun.'
    ),
    school: bi('SMKN 2 Banjarmasin', 'SMKN 2 Banjarmasin'),
    major: bi('PPLG (Pengembangan Perangkat Lunak dan Gim)', 'PPLG (Software & Game Development)'),
    startYear: bi('2025', '2025'),
    interests: bi('Game 2D (Scratch), logika JavaScript, desain level, dan pembuatan aset visual.', '2D games (Scratch), JavaScript logic, level design, and visual asset creation.'),
    career: bi('Ingin menjadi game developer yang membuat game kecil yang seru dan mudah diakses.', 'To become a game developer who makes small, fun, and accessible games.'),
    email: 'azwaardhani@gmail.com',
    linkedin: '-',
    github: 'https://github.com/ardha-sdev',
    colophon: bi(
      'Tipografi: sans untuk isi, monospace untuk label. Ilustrasi dan aset dibuat sendiri. Tidak memakai library eksternal.',
      'Type: sans for body, monospace for labels. Illustrations and assets are original. No external libraries.'
    ),
    focus: [
      bi('Mekanik & logika game', 'Game mechanics & logic'),
      bi('Aset, level & playtest', 'Assets, levels & playtest'),
      bi('Siswa kelas X, terbuka untuk proyek sekolah & kolaborasi kecil', 'Grade X student, open to school projects & small collaborations')
    ]
  },
  skills: {
    technical: [
      { name: 'Scratch', level: 85 },
      { name: 'Game Design', level: 75 },
      { name: 'JavaScript', level: 60 },
      { name: 'HTML & CSS', level: 70 },
      { name: 'Python', level: 50 }
    ],
    soft: [
      { name: bi('Komunikasi', 'Communication'), level: 40 },
      { name: bi('Kerja sama', 'Teamwork'), level: 75 },
      { name: bi('Pemecahan masalah', 'Problem solving'), level: 80 },
      { name: bi('Kreatifitas', 'Creativity'), level: 90 }
    ]
  },
  projects: [
    {
      id: 'p1', category: 'Game', image: 'assets/project-rumahku-bersih.jpeg',
      title: bi('Rumahku Bersih', 'Rumahku Bersih'),
      status: bi('Selesai', 'Completed'),
      desc: bi('Game edukatif tentang menjaga kebersihan rumah, dibuat dengan Scratch.', 'An educational game about keeping the house clean, made with Scratch.'),
      problem: bi('Banyak anak butuh cara belajar kebersihan rumah yang lebih seru daripada sekadar nasihat.', 'Many kids need a more engaging way to learn about keeping their home clean than simple advice.'),
      goal: bi('Membuat game edukatif yang mengajarkan kebiasaan membersihkan rumah lewat gameplay sederhana.', 'Create an educational game that teaches house-cleaning habits through simple gameplay.'),
      tech: ['Scratch'],
      role: bi('Game Developer & Desainer Aset', 'Game Developer & Asset Designer'),
      features: bi('Gameplay interaktif, tujuan membersihkan area, feedback visual, dan alur yang mudah dipahami.', 'Interactive gameplay, cleaning objectives, visual feedback, and an easy-to-follow flow.'),
      background: bi('Proyek ini dibuat sebagai latihan game development: mengubah ide sehari-hari menjadi game yang bisa dimainkan.', 'This project was created as a game-dev exercise: turning an everyday idea into a playable game.'),
      process: bi('Ide konsep → desain aset dan karakter → coding di Scratch → playtest → perbaikan mekanik.', 'Concept idea → asset and character design → Scratch coding → playtest → mechanic refinement.'),
      design: bi('Gaya visual sederhana, objek yang jelas, dan instruksi yang mudah diikuti pemain.', 'Simple visual style, clear objects, and instructions that are easy for players to follow.'),
      challenge: bi('Membuat interaksi bersih-bersih terasa responsif dan tidak membingungkan pemain.', 'Making the cleaning interactions feel responsive and not confusing for players.'),
      solution: bi('Menyederhanakan alur, memberi umpan balik visual, dan menguji gameplay berulang kali.', 'Simplifying the flow, adding visual feedback, and testing the gameplay repeatedly.'),
      result: bi('Game dapat dimainkan di Scratch dan menyampaikan pesan kebersihan rumah dengan cara yang menyenangkan.', 'The game is playable on Scratch and delivers a house-cleaning message in a fun way.'),
      learning: bi('Belajar logika event, state sederhana, dan pentingnya playtest untuk kenyamanan pemain.', 'Learned event logic, simple state, and the importance of playtesting for player comfort.'),
      demo: 'https://scratch.mit.edu/projects/1381633947', repo: '-'
    },
    {
      id: 'p2', category: 'Game', image: 'assets/project-the-house-mirror.png',
      title: bi('The House Mirror', 'The House Mirror'),
      status: bi('Dalam pengembangan', 'In development'),
      desc: bi('Game visual novel horror tentang dua anak kembar. Masih dalam tahap pengembangan.', 'A horror visual novel game about twin children. Still in development.'),
      problem: bi('Aku ingin membuat game cerita yang bisa menyampaikan suasana horor lewat narasi, pilihan, dan visual.', 'I wanted to make a story game that can deliver horror atmosphere through narrative, choices, and visuals.'),
      goal: bi('Membangun visual novel horror dengan cerita yang menarik tentang dua anak kembar dan suasana yang menegangkan.', 'Build a horror visual novel with an engaging story about twin children and a tense atmosphere.'),
      tech: ['Visual Novel', 'Story Writing', 'Game Design'],
      role: bi('Game Developer & Story Writer', 'Game Developer & Story Writer'),
      features: bi('Narasi visual novel, suasana horor, karakter dua anak kembar, dan pilihan cerita (rencana).', 'Visual novel narrative, horror atmosphere, twin-child characters, and story choices (planned).'),
      background: bi('Proyek ini berawal dari keinginan membuat game cerita bergenre horor dengan fokus pada narasi dan suasana.', 'This project started from a desire to create a horror story game focused on narrative and atmosphere.'),
      process: bi('Konsep cerita → pengembangan karakter dua anak kembar → rancangan alur/scene → pembuatan aset → prototype.', 'Story concept → twin-character development → scene/flow design → asset creation → prototype.'),
      design: bi('Fokus pada suasana gelap, dialog, ekspresi karakter, dan pacing cerita untuk membangun ketegangan.', 'Focused on dark atmosphere, dialogue, character expressions, and story pacing to build tension.'),
      challenge: bi('Membangun rasa horor lewat cerita dan visual tanpa bergantung pada jumpscare berlebihan.', 'Building horror through story and visuals without relying too much on jumpscares.'),
      solution: bi('Menguatkan narasi, suasana, dan pacing; mengembangkan cerita bertahap melalui prototype.', 'Strengthening narrative, atmosphere, and pacing; developing the story gradually through prototypes.'),
      result: bi('Masih dalam tahap pengembangan — konsep cerita dan arah visual sedang dikerjakan.', 'Still in development — story concept and visual direction are being worked on.'),
      learning: bi('Belajar menulis cerita game, merancang karakter, dan membangun atmosfer horor dalam visual novel.', 'Learning game storytelling, character design, and building horror atmosphere in a visual novel.'),
      demo: '-', repo: '-'
    },
    {
      id: 'p3', category: 'Aset', image: 'assets/project-pembuatan-aset.png',
      title: bi('Pembuatan Aset', 'Asset Creation'),
      status: bi('Selesai', 'Completed'),
      desc: bi('Kumpulan aset visual dan karakter yang dibuat untuk kebutuhan proyek game.', 'A collection of visual assets and characters made for game projects.'),
      problem: bi('Proyek game membutuhkan aset visual yang konsisten agar karakter dan lingkungan terlihat menyatu.', 'Game projects need consistent visual assets so characters and environments feel cohesive.'),
      goal: bi('Membuat aset visual yang rapi, reusable, dan siap dipakai di proyek game.', 'Create clean, reusable visual assets ready to be used in game projects.'),
      tech: ['Figma', 'Pixel/Vector Art', 'Asset Sheet'],
      role: bi('Asset Designer', 'Asset Designer'),
      features: bi('Karakter, objek lingkungan, palet warna konsisten, dan aset siap ekspor.', 'Characters, environment objects, consistent color palette, and export-ready assets.'),
      background: bi('Aset ini dibuat untuk mendukung kebutuhan visual proyek game, terutama gaya yang sederhana dan jelas.', 'These assets were created to support visual needs of game projects, especially a simple and clear style.'),
      process: bi('Referensi gaya → sketsa → pembuatan aset → rapikan palet → ekspor untuk game.', 'Style reference → sketch → asset creation → palette cleanup → export for game.'),
      design: bi('Mengutamakan bentuk yang mudah dibaca, ukuran konsisten, dan warna yang selaras.', 'Prioritizing readable shapes, consistent sizing, and harmonious colors.'),
      challenge: bi('Menjaga konsistensi gaya antar aset yang berbeda.', 'Keeping a consistent style across different assets.'),
      solution: bi('Memakai palet warna terbatas dan aturan ukuran/bentuk yang sama.', 'Using a limited color palette and consistent size/shape rules.'),
      result: bi('Aset dapat dipakai ulang di beberapa proyek dan mempercepat proses pembuatan game.', 'Assets can be reused across projects and speed up game production.'),
      learning: bi('Belajar pentingnya konsistensi visual dan workflow ekspor aset untuk game.', 'Learned the importance of visual consistency and asset export workflow for games.'),
      demo: '-', repo: '-'
    }
  ],
  experiences: [
    {
      period: '2025/2026',
      role: bi('Siswa Kelas X PPLG', 'Grade X PPLG Student'),
      org: bi('SMKN 2 Banjarmasin', 'SMKN 2 Banjarmasin'),
      desc: bi('Belajar dasar pemrograman, web, dan fokus mengembangkan game 2D dengan Scratch serta JavaScript lewat proyek sekolah.', 'Learning programming basics, web, and focusing on 2D game development with Scratch and JavaScript through school projects.')
    }
  ],
  certificates: []
};

/* ---------- State & helper ---------- */
const state = {
  lang: localStorage.getItem('pplg_lang') || 'id',
  theme: localStorage.getItem('pplg_theme') || 'light',
  filter: 'all',
  query: ''
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const L = value => {
  if (value && typeof value === 'object' && !Array.isArray(value)) return value[state.lang] || value.id || '';
  return value == null ? '' : String(value);
};
const txt = key => DICT[state.lang][key] || key;
const isPlaceholder = value => {
  const raw = String(value ?? '').trim();
  return !raw || raw === '#' || raw === '-' || /\[[^\]]+\]/.test(raw);
};
const fmt = value => esc(L(value)).replace(/(\[[^\]]+\])/g, '<span class="ph">$1</span>');
const plain = value => L(value);

function hrefFor(value) {
  const raw = plain(value).trim();
  if (!raw || isPlaceholder(raw)) return '#';
  if (/^(https?:|mailto:|\/|#)/i.test(raw)) return raw;
  return raw.includes('@') ? `mailto:${raw}` : `https://${raw}`;
}

function safeLink(url, label, cls = '', extra = '') {
  const ph = isPlaceholder(url);
  const href = hrefFor(url);
  return `<a class="${cls}${ph ? ' is-placeholder' : ''}" href="${esc(href)}" ${ph ? 'data-placeholder' : 'target="_blank" rel="noopener"'} ${extra}>${label}</a>`;
}

let toastTimer;
function toast(message) {
  const el = $('#toast');
  el.textContent = message;
  el.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-visible'), 3800);
}

/* ---------- Render ---------- */
function renderStaticI18n() {
  document.documentElement.lang = state.lang;
  $$('[data-i18n]').forEach(el => { el.textContent = txt(el.dataset.i18n); });
  $$('[data-i18n-placeholder]').forEach(el => { el.placeholder = txt(el.dataset.i18nPlaceholder); });
  $('#langToggle').textContent = state.lang === 'id' ? 'EN' : 'ID';
  $('#langToggle').setAttribute('aria-label', state.lang === 'id' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia');
}

function renderProfile() {
  const p = DATA.profile;
  $('#heroName').innerHTML = fmt(p.name);
  $('#brandName').textContent = plain(p.name).split(' ')[0].replace(/[\[\]]/g, '') || '[NAMA]';
  $('#footerName').innerHTML = fmt(p.name);
  $('#footerNameBottom').innerHTML = fmt(p.name);
  $('#footerRole').innerHTML = fmt(p.roles[0]);
  $('#heroRoles').innerHTML = p.roles.map(role => `<span>${fmt(role)}</span>`).join('');
  $('#heroIntro').innerHTML = fmt(p.intro);
  $('#colophonText').textContent = p.colophon ? L(p.colophon) : txt('footerBuilt');
}

function renderStats() {
  const facts = [
    [String(DATA.projects.length).padStart(2, '0'), txt('statProjects')],
    [DATA.certificates.length ? String(DATA.certificates.length).padStart(2, '0') : 'soon', txt('statCertificates')],
    [String(DATA.experiences.length).padStart(2, '0'), txt('statExperience')]
  ];
  $('#heroStats').innerHTML = facts.map(([num, label]) => `<div><dt>${esc(label)}</dt><dd>${num}</dd></div>`).join('');
}

function renderFocus() {
  const labels = [txt('focusLearning'), txt('focusNow'), txt('focusStatus')];
  $('#focusStrip').innerHTML = DATA.profile.focus.map((value, i) =>
    `<div><dt>${esc(labels[i])}</dt><dd>${fmt(value)}</dd></div>`
  ).join('');
}

function renderAbout() {
  $('#aboutText').innerHTML = fmt(DATA.profile.about);
  const facts = [
    [txt('labelRole'), DATA.profile.roles[0]],
    [txt('labelSchool'), DATA.profile.school],
    [txt('labelInterests'), DATA.profile.interests],
    [txt('labelCareer'), DATA.profile.career],
    [txt('labelContact'), bi('1–2 hari', '1–2 days')]
  ];
  $('#aboutFacts').innerHTML = facts.map(([label, value]) => `<div><dt>${esc(label)}</dt><dd>${fmt(value)}</dd></div>`).join('');
}

function renderSkills() {
  const item = (s, i) => `<li><span class="skill-top"><span>${fmt(s.name)}</span><span>${Number(s.level)}%</span></span><span class="skill-bar" role="img" aria-label="${esc(L(s.name))}: ${s.level}%"><i style="--level:${Number(s.level)}%;--i:${i}"></i></span></li>`;
  $('#technicalSkills').innerHTML = DATA.skills.technical.map(item).join('');
  $('#softSkills').innerHTML = DATA.skills.soft.map(item).join('');
}

function renderFilters() {
  const categoryKeys = { Web: 'filterWeb', Game: 'filterGame', Aset: 'filterAsset', 'UI/UX': 'filterUI' };
  const categories = [...new Set(DATA.projects.map(p => p.category))];
  const filters = [
    ['all', txt('filterAll')],
    ...categories.map(c => [c, txt(categoryKeys[c] || c)])
  ];
  $('#projectFilters').innerHTML = filters.map(([key, label]) =>
    `<button class="filter" type="button" data-filter="${key}" aria-pressed="${state.filter === key}">${esc(label)}</button>`
  ).join('');
}

function renderProjects() {
  const q = state.query.trim().toLowerCase();
  const list = DATA.projects.filter(p => {
    const matchFilter = state.filter === 'all' || p.category === state.filter;
    const haystack = [L(p.title), L(p.desc), ...p.tech].join(' ').toLowerCase();
    return matchFilter && (!q || haystack.includes(q));
  });

  $('#projectGrid').innerHTML = list.map((p, i) => `
    <article class="project-card" data-reveal style="--i:${i}">
      <div class="project-card__img"><img src="${esc(p.image)}" alt="${esc(L(p.title))}" loading="lazy"></div>
      <div class="project-card__body">
        <div class="project-card__meta">
          <span>${esc(`${p.category} • ${p.tech[0] || ''}`.toUpperCase())}</span>
          <span class="project-card__status">${fmt(p.status)}</span>
        </div>
        <h3>${fmt(p.title)}</h3>
        <p>${fmt(p.desc)}</p>
        <div class="project-card__tech">${p.tech.map(t => `<span>${esc(t)}</span>`).join('')}</div>
        <button class="project-card__detail" type="button" data-project="${p.id}">${esc(txt('details'))}</button>
        ${isPlaceholder(p.demo) ? '' : safeLink(p.demo, esc(txt('playGame')), 'btn btn--accent btn--sm project-card__play')}
      </div>
    </article>
  `).join('');

  $('#emptyState').hidden = list.length > 0;
  $$('[data-reveal]', $('#projectGrid')).forEach(el => el.classList.add('is-visible'));
}

function renderExperience() {
  $('#timeline').innerHTML = DATA.experiences.map(e => `
    <li>
      <span class="period">${fmt(e.period)}</span>
      <h3>${fmt(e.role)}</h3>
      <p class="org">${fmt(e.org)}</p>
      <p>${fmt(e.desc)}</p>
    </li>
  `).join('');
}

function renderCertificates() {
  $('#schoolName').innerHTML = fmt(DATA.profile.school);
  $('#schoolMajor').innerHTML = fmt(DATA.profile.major);
  $('#schoolYear').innerHTML = `${txt('labelSchool')} · ${fmt(DATA.profile.startYear)}`;
  $('#certGrid').innerHTML = DATA.certificates.length
    ? DATA.certificates.map(c => `
      <article class="card cert-item">
        <span class="tag">${fmt(c.year)}</span>
        <h4>${fmt(c.title)}</h4>
        <p>${fmt(c.issuer)}</p>
        ${safeLink(c.link, esc(txt('certLink')), '')}
      </article>
    `).join('')
    : `<div class="card cert-item cert-soon">
        <span class="tag">00</span>
        <h4>Coming soon</h4>
        <p>${esc(txt('certSoon'))}</p>
      </div>`;
}



function renderContact() {
  const p = DATA.profile;
  const links = [
    ['Email', p.email, ''],
    ['GitHub', p.github, ''],
    ['LinkedIn', p.linkedin, '']
  ];
  $('#contactLinks').innerHTML = links.map(([label, url]) => `
    ${safeLink(url, `<b>${label}</b><span>${fmt(url)}</span><i aria-hidden="true">↗</i>`, 'contact-link')}
  `).join('');

  const setFooter = (id, url) => {
    const el = $(id);
    el.textContent = plain(url);
    el.href = hrefFor(url);
    if (isPlaceholder(url)) el.setAttribute('data-placeholder', '');
    else el.removeAttribute('data-placeholder');
  };
  setFooter('#footerEmail', p.email);
  setFooter('#footerGithub', p.github);
  setFooter('#footerLinkedin', p.linkedin);
}

function wrapWords(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) {
    if (walker.currentNode.nodeValue.trim()) nodes.push(walker.currentNode);
  }
  let index = 0;
  nodes.forEach(node => {
    const fragment = document.createDocumentFragment();
    node.nodeValue.split(/(\s+)/).forEach(part => {
      if (/^\s+$/.test(part)) {
        fragment.appendChild(document.createTextNode(part));
      } else if (part) {
        const word = document.createElement('span');
        word.className = 'word';
        word.style.setProperty('--i', String(index++));
        word.textContent = part;
        fragment.appendChild(word);
      }
    });
    node.parentNode.replaceChild(fragment, node);
  });
}

function prepareTextAnimations() {
  $$('[data-text]').forEach(el => {
    el.querySelectorAll('.word').forEach(word => word.replaceWith(document.createTextNode(word.textContent)));
    wrapWords(el);
  });
}

function renderAll() {
  renderStaticI18n();
  renderProfile();
  renderStats();
  renderFocus();
  renderAbout();
  renderSkills();
  renderFilters();
  renderProjects();
  renderExperience();
  renderCertificates();

  renderContact();
  prepareTextAnimations();
  $('#year').textContent = String(new Date().getFullYear());
}

/* ---------- Detail proyek ---------- */
const projectDialog = $('#projectDialog');

function field(label, value) {
  return `<h4>${esc(label)}</h4><p>${fmt(value)}</p>`;
}

function openProject(id) {
  const p = DATA.projects.find(item => item.id === id);
  if (!p) return;
  const idx = DATA.projects.indexOf(p) + 1;
  $('#dialogIndex').textContent = `${txt('detailKicker')} / ${String(idx).padStart(2, '0')}`;
  $('#dialogBody').innerHTML = `
    <img class="dialog__img" src="${esc(p.image)}" alt="Ilustrasi ${esc(L(p.title))}">
    <p class="eyebrow"><span class="dot"></span>${esc(p.category)}</p>
    <h2>${fmt(p.title)}</h2>
    <p>${fmt(p.desc)}</p>
    ${field(txt('detailProblem'), p.problem)}
    ${field(txt('detailGoal'), p.goal)}
    ${field(txt('detailRole'), p.role)}
    <h4>${esc(txt('detailTech'))}</h4>
    <p>${p.tech.map(esc).join(' · ')}</p>
    ${field(txt('detailFeatures'), p.features)}
    ${field(txt('detailBackground'), p.background)}
    ${field(txt('detailProcess'), p.process)}
    ${field(txt('detailDesign'), p.design)}
    ${field(txt('detailChallenge'), p.challenge)}
    ${field(txt('detailSolution'), p.solution)}
    ${field(txt('detailResult'), p.result)}
    ${field(txt('detailLearning'), p.learning)}
    <div class="dialog__links">
      ${safeLink(p.demo, esc(txt('demo')), 'btn btn--accent btn--sm')}
      ${safeLink(p.repo, esc(txt('repo')), 'btn btn--line btn--sm')}
    </div>
  `;
  projectDialog.showModal();
}

/* ---------- Mini-game: Tangkap Bug ---------- */
const gameArena = $('#gameArena');
const game = { timer: null, spawn: null, score: 0, time: 20, running: false };

function pad(n) { return String(n).padStart(2, '0'); }

function updateGameHud() {
  $('#gameScore').textContent = pad(game.score);
  $('#gameTime').textContent = pad(Math.max(0, game.time));
  $('#gameBest').textContent = pad(Number(localStorage.getItem('pplg_game_best') || 0));
}

function clearBugs() { $$('.bug', gameArena).forEach(b => b.remove()); }

function stopGame(showResult = false) {
  clearInterval(game.timer);
  clearInterval(game.spawn);
  game.timer = null;
  game.spawn = null;
  game.running = false;
  clearBugs();
  const best = Number(localStorage.getItem('pplg_game_best') || 0);
  if (game.score > best) localStorage.setItem('pplg_game_best', String(game.score));
  updateGameHud();
  if (showResult) {
    const idle = $('#gameIdle');
    idle.hidden = false;
    idle.textContent = `${txt('gameOver')} ${game.score}`;
    $('#gameStart').textContent = txt('gameAgain');
  }
}

function spawnBug() {
  if (!game.running || $$('.bug', gameArena).length >= 3) return;
  const bug = document.createElement('button');
  bug.type = 'button';
  bug.className = 'bug';
  bug.textContent = '✦';
  bug.setAttribute('aria-label', txt('gameTitle'));
  bug.style.left = `${6 + Math.random() * 78}%`;
  bug.style.top = `${10 + Math.random() * 70}%`;
  bug.addEventListener('click', event => {
    event.stopPropagation();
    if (!game.running) return;
    game.score += 1;
    bug.remove();
    updateGameHud();
  });
  gameArena.appendChild(bug);
}

function startGame() {
  stopGame(false);
  game.score = 0;
  game.time = 20;
  game.running = true;
  $('#gameIdle').hidden = true;
  updateGameHud();
  spawnBug();
  game.spawn = setInterval(spawnBug, 620);
  game.timer = setInterval(() => {
    game.time -= 1;
    updateGameHud();
    if (game.time <= 0) stopGame(true);
  }, 1000);
}

/* ---------- Event ---------- */
function initEvents() {
  // Tema
  function applyTheme() {
    document.documentElement.dataset.theme = state.theme;
    $('#themeToggle').textContent = state.theme === 'dark' ? '◑' : '◐';
  }
  applyTheme();
  $('#themeToggle').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('pplg_theme', state.theme);
    applyTheme();
  });

  // Bahasa
  $('#langToggle').addEventListener('click', () => {
    state.lang = state.lang === 'id' ? 'en' : 'id';
    localStorage.setItem('pplg_lang', state.lang);
    renderAll();
  });

  // Menu mobile
  const menuToggle = $('#menuToggle');
  const navLinks = $('#navLinks');
  menuToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  $$('a', navLinks).forEach(a => a.addEventListener('click', () => {
    navLinks.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }));

  // Progress & nav aktif
  const bar = $('#progressBar');
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
      ticking = false;
    });
  }, { passive: true });

  const navMap = new Map($$('.nav__links a').map(a => [a.getAttribute('href').slice(1), a]));
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      $$('.nav__links a').forEach(a => a.classList.remove('is-active'));
      navMap.get(entry.target.id)?.classList.add('is-active');
    });
  }, { rootMargin: '-30% 0px -60% 0px' });
  $$('main section[id]').forEach(section => observer.observe(section));

  // Reveal
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
  $$('[data-reveal]').forEach(el => revealObserver.observe(el));
  $$('[data-text]').forEach(el => revealObserver.observe(el));

  // Filter & pencarian
  $('#projectFilters').addEventListener('click', event => {
    const button = event.target.closest('[data-filter]');
    if (!button) return;
    state.filter = button.dataset.filter;
    renderFilters();
    renderProjects();
  });
  $('#projectSearch').addEventListener('input', event => {
    state.query = event.target.value;
    renderProjects();
  });
  $('#resetFilters').addEventListener('click', () => {
    state.filter = 'all';
    state.query = '';
    $('#projectSearch').value = '';
    renderFilters();
    renderProjects();
  });

  // Detail proyek
  $('#projectGrid').addEventListener('click', event => {
    const button = event.target.closest('[data-project]');
    if (button) openProject(button.dataset.project);
  });
  $('#projectClose').addEventListener('click', () => projectDialog.close());
  projectDialog.addEventListener('click', event => { if (event.target === projectDialog) projectDialog.close(); });

  // Form kontak
  $('#contactForm').addEventListener('submit', event => {
    event.preventDefault();
    const name = $('#formName').value.trim();
    const email = $('#formEmail').value.trim();
    const message = $('#formMessage').value.trim();
    const status = $('#formStatus');
    const valid = name.length >= 2 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && message.length >= 12;
    if (!valid) {
      status.textContent = txt('statusInvalid');
      status.style.color = '#ffb4a2';
      return;
    }
    const saved = JSON.parse(localStorage.getItem('pplg_messages') || '[]');
    saved.push({ name, email, message, at: new Date().toISOString(), status: 'pending' });
    localStorage.setItem('pplg_messages', JSON.stringify(saved));
    status.textContent = txt('statusSent');
    status.style.color = '#7fb3ff';
    event.target.reset();
  });

  // Placeholder & CV
  document.addEventListener('click', event => {
    if (event.target.closest('[data-placeholder]')) {
      event.preventDefault();
      toast(txt('toastPlaceholder'));
    }
  });
  $('#cvButton').addEventListener('click', () => toast(txt('toastCv')));

  // Game inline
  updateGameHud();
  $('#gameStart').addEventListener('click', startGame);
  gameArena.addEventListener('click', event => {
    if (!game.running || event.target.closest('.bug')) return;
    game.score = Math.max(0, game.score - 1);
    updateGameHud();
  });

  // Tombol kembali ke atas (anchor #top kena sticky header, jadi di-scroll manual)
  $('#backToTop').addEventListener('click', event => {
    event.preventDefault();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });

  // Kursor pengikut
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const dot = $('.cursor-dot');
    const ring = $('.cursor-ring');
    let mx = window.innerWidth / 2, my = window.innerHeight / 2;
    let rx = mx, ry = my;
    document.body.classList.add('has-cursor');
    window.addEventListener('mousemove', event => {
      mx = event.clientX;
      my = event.clientY;
      dot.style.transform = `translate(${mx}px, ${my}px)`;
    }, { passive: true });
    function followCursor() {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.transform = `translate(${rx}px, ${ry}px)`;
      requestAnimationFrame(followCursor);
    }
    followCursor();
    document.addEventListener('mouseover', event => {
      const interactive = event.target.closest('a, button, input, textarea, [role="button"]');
      document.body.classList.toggle('cursor-hover', Boolean(interactive));
    });
  }

  // Jam WITA
  const timeEl = $('#localTime');
  function tick() {
    timeEl.textContent = new Intl.DateTimeFormat('id-ID', {
      timeZone: 'Asia/Makassar', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
    }).format(new Date()) + ' WITA';
  }
  tick();
  setInterval(tick, 1000);
}

renderAll();
initEvents();
