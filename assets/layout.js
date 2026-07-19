/* SIAKAD Nurul Fikri — shared layout renderer (dummy/demo data only) */

const ICON = {
  dashboard:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>',
  users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17.5" cy="9" r="2.6"/><path d="M21.5 20c0-2.6-1.8-4.8-4.2-5.5"/></svg>',
  calendar:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4.5" width="18" height="16" rx="2"/><path d="M8 2.5v4M16 2.5v4M3 9.5h18"/></svg>',
  clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/></svg>',
  card:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2.5" y="5.5" width="19" height="13" rx="2"/><path d="M2.5 10h19M6 15h4"/></svg>',
  chart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20V10M12 20V4M20 20v-7"/><path d="M2.5 20h19"/></svg>',
  student:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 8.5 12 4l10 4.5-10 4.5-10-4.5Z"/><path d="M6 11v5.2c0 1.7 2.7 3 6 3s6-1.3 6-3V11"/></svg>',
  layers:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3 3 8l9 5 9-5-9-5Z"/><path d="m3 13 9 5 9-5M3 8v10M21 8v10"/></svg>',
  invoice:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2.5h9l3 3V21H6z"/><path d="M9 8h6M9 12h6M9 16h4"/></svg>',
  box:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m3.3 7 8.7-4 8.7 4-8.7 4-8.7-4Z"/><path d="M3.3 7v10l8.7 4 8.7-4V7M12 11v10"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="m8 12.3 2.6 2.6L16 9.5"/></svg>',
  edit:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17v3Z"/></svg>',
  book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4.5c2.5-1 5.5-1 8 0v15c-2.5-1-5.5-1-8 0v-15Z"/><path d="M20 4.5c-2.5-1-5.5-1-8 0v15c2.5-1 5.5-1 8 0v-15Z"/></svg>',
  quiz:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.3a2.5 2.5 0 1 1 3.5 2.3c-1 .5-1.3 1-1.3 2"/><circle cx="12" cy="16.7" r=".4" fill="currentColor"/></svg>',
  note:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 3h11l3 3v15H5z"/><path d="M9 9h6M9 13h6M9 17h3"/></svg>',
  request:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 17v2.5a1.5 1.5 0 0 0 1.5 1.5h13a1.5 1.5 0 0 0 1.5-1.5V17"/></svg>',
  home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m3 11 9-7 9 7"/><path d="M5 10v10h14V10"/></svg>',
  bell:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9a6 6 0 1 1 12 0c0 5 2 6 2 6H4s2-1 2-6Z"/><path d="M10 19.5a2 2 0 0 0 4 0"/></svg>',
  search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  chev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 6 6 6-6 6"/></svg>',
  plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>',
  download:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v12m0 0-4-4m4 4 4-4"/><path d="M4 17v2.5A1.5 1.5 0 0 0 5.5 21h13a1.5 1.5 0 0 0 1.5-1.5V17"/></svg>',
  filter:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 5h16l-6 8v6l-4-2v-4L4 5Z"/></svg>',
  info:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><circle cx="12" cy="8" r=".4" fill="currentColor"/></svg>',
  logout:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5.5A1.5 1.5 0 0 1 4 19.5v-15A1.5 1.5 0 0 1 5.5 3H9"/><path d="M16 17l5-5-5-5M21 12H9"/></svg>',
  menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
};

const ROLE_META = {
  admin:      {label:'Admin', full:'Administrator Sistem', initials:'AD', name:'Sri Wahyuni', home:'../admin/dashboard.html'},
  operator:   {label:'Operator', full:'Operator Sekolah', initials:'OP', name:'Fajar Ramadhan', home:'../operator/data-siswa.html'},
  guru:       {label:'Guru', full:'Guru Mata Pelajaran', initials:'GR', name:'Ust. Ahmad Zaki', home:'../guru/absensi.html'},
  walimurid:  {label:'Wali Murid', full:'Wali Murid', initials:'WM', name:'Bapak Hendra Kusuma', home:'../walimurid/dashboard.html'},
};

const NAV = {
  admin:[
    {grp:'Utama', items:[
      {id:'dashboard', label:'Dashboard', icon:'dashboard', href:'dashboard.html'},
    ]},
    {grp:'Pengelolaan', items:[
      {id:'user-role', label:'Manajemen User & Role', icon:'users', href:'user-role.html'},
      {id:'tahun-ajaran', label:'Tahun Ajaran & Semester', icon:'layers', href:'tahun-ajaran.html'},
      {id:'kalender-akademik', label:'Kalender Akademik', icon:'calendar', href:'kalender-akademik.html'},
      {id:'pembayaran', label:'Pengaturan Pembayaran', icon:'card', href:'pembayaran.html'},
    ]},
    {grp:'Laporan', items:[
      {id:'laporan-global', label:'Laporan Global', icon:'chart', href:'laporan-global.html'},
    ]},
  ],
  operator:[
    {grp:'Kesiswaan', items:[
      {id:'data-siswa', label:'Data Siswa', icon:'student', href:'data-siswa.html'},
      {id:'kelas-rombel', label:'Kelas & Rombel', icon:'layers', href:'kelas-rombel.html'},
    ]},
    {grp:'Keuangan', items:[
      {id:'pembayaran-siswa', label:'Pembayaran Siswa', icon:'card', href:'pembayaran-siswa.html'},
      {id:'tagihan-siswa', label:'Tagihan Siswa', icon:'invoice', href:'tagihan-siswa.html'},
    ]},
    {grp:'Aset', items:[
      {id:'inventaris-aset', label:'Inventaris Aset', icon:'box', href:'inventaris-aset.html'},
    ]},
  ],
  guru:[
    {grp:'Kelas Hari Ini', items:[
      {id:'absensi', label:'Absensi Siswa', icon:'check', href:'absensi.html'},
      {id:'input-nilai', label:'Input Nilai', icon:'edit', href:'input-nilai.html'},
    ]},
    {grp:'Akademik', items:[
      {id:'rapor', label:'Rapor Siswa', icon:'book', href:'rapor.html'},
      {id:'ujian-kuis', label:'Ujian & Kuis', icon:'quiz', href:'ujian-kuis.html'},
      {id:'catatan-siswa', label:'Catatan Siswa', icon:'note', href:'catatan-siswa.html'},
    ]},
    {grp:'Lainnya', items:[
      {id:'pengajuan-aset', label:'Pengajuan Aset', icon:'request', href:'pengajuan-aset.html'},
    ]},
  ],
  walimurid:[
    {grp:'Ringkasan', items:[
      {id:'dashboard', label:'Dashboard', icon:'home', href:'dashboard.html'},
      {id:'data-siswa', label:'Data Siswa', icon:'student', href:'data-siswa.html'},
    ]},
    {grp:'Pemantauan', items:[
      {id:'pembayaran', label:'Pembayaran', icon:'card', href:'pembayaran.html'},
      {id:'absensi', label:'Absensi', icon:'check', href:'absensi.html'},
      {id:'rapor', label:'Rapor', icon:'book', href:'rapor.html'},
    ]},
  ],
};

function logout(){
  localStorage.removeItem('isLoggedIn');
  localStorage.removeItem('userRole');
  window.location.href = '../index.html';
}

/* Pastikan hanya user yang login dan sesuai role yang bisa buka halaman ini.
   Kalau belum login / role tidak cocok, lempar balik ke halaman login. */
function requireAuth(role){
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  const userRole = localStorage.getItem('userRole');
  if(!isLoggedIn || userRole !== role){
    window.location.href = '../index.html';
    return false;
  }
  return true;
}

function renderLayout({role, page, crumb, title}){
  const meta = ROLE_META[role];
  const groups = NAV[role];

  const navHtml = groups.map(g => `
    <div class="grp-label">${g.grp}</div>
    ${g.items.map(it => `
      <a class="${it.id===page?'active':''}" href="${it.href}">${ICON[it.icon]}<span>${it.label}</span></a>
    `).join('')}
  `).join('');

  const sidebar = `
    <aside class="sidebar">
      <div class="sidebar-brand">
        <div class="brand-mark">S</div>
        <div class="brand-text"><b>Nurul Fikri</b><span>Global Quranic School</span></div>
      </div>
      <div class="portal-chip">${ICON.users}Portal ${meta.label}</div>
      <nav class="side-nav">${navHtml}</nav>
      <div class="sidebar-foot">
        SIAKAD &amp; Inventaris &middot; demo data
        <a class="switch" href="#" onclick="logout(); return false;">Keluar / ganti akun &rarr;</a>
      </div>
    </aside>
  `;

  const topbar = `
    <header class="topbar">
      <button class="menu-btn" type="button" id="menuToggle" aria-label="Buka menu">${ICON.menu}</button>
      <div class="crumb">Portal ${meta.label} &nbsp;/&nbsp; <b>${crumb}</b></div>
      <div class="topbar-right">
        <div class="bell">${ICON.bell}<span class="dot"></span></div>
        <div class="user-chip">
          <div class="av">${meta.initials}</div>
          <div>
            <div class="name">${meta.name}</div>
            <div class="role">${meta.full}</div>
          </div>
        </div>
        <button class="btn sm logout-btn" type="button" onclick="logout()" title="Keluar">${ICON.logout}<span>Keluar</span></button>
      </div>
    </header>
  `;

  document.title = `${title} · SIAKAD Nurul Fikri`;
  document.body.setAttribute('data-role', role);

  const app = document.createElement('div');
  app.className = 'app';
  app.innerHTML = sidebar + `<div class="main">${topbar}<div class="content" id="page-content"></div></div>` + `<div class="sidebar-backdrop" id="sidebarBackdrop"></div>`;

  const existingContent = document.getElementById('content-source');
  document.body.innerHTML = '';
  document.body.setAttribute('data-role', role);
  document.body.appendChild(app);
  if(existingContent){
    document.getElementById('page-content').innerHTML = existingContent.innerHTML;
  }

  initMobileMenu(app);
}

/* Buka/tutup sidebar sebagai drawer di layar sempit (mobile/tablet).
   Tertutup otomatis saat klik backdrop, tekan Esc, atau klik menu di sidebar. */
function initMobileMenu(app){
  const menuBtn = document.getElementById('menuToggle');
  const backdrop = document.getElementById('sidebarBackdrop');

  function openMenu(){ app.classList.add('sidebar-open'); document.body.style.overflow = 'hidden'; }
  function closeMenu(){ app.classList.remove('sidebar-open'); document.body.style.overflow = ''; }

  if(menuBtn) menuBtn.addEventListener('click', () => {
    app.classList.contains('sidebar-open') ? closeMenu() : openMenu();
  });
  if(backdrop) backdrop.addEventListener('click', closeMenu);
  document.addEventListener('keydown', (e) => { if(e.key === 'Escape') closeMenu(); });
  app.querySelectorAll('.side-nav a').forEach(a => a.addEventListener('click', closeMenu));
}

function initTabs(root){
  root.querySelectorAll('.tabs').forEach(tabbar=>{
    const buttons = tabbar.querySelectorAll('button');
    buttons.forEach(btn=>{
      btn.addEventListener('click', ()=>{
        buttons.forEach(b=>b.classList.remove('active'));
        btn.classList.add('active');
        const panelGroup = tabbar.parentElement.querySelectorAll('.tab-panel');
        panelGroup.forEach(p=>p.classList.remove('active'));
        tabbar.parentElement.querySelector('#'+btn.dataset.tab).classList.add('active');
      });
    });
  });
}

document.addEventListener('DOMContentLoaded', ()=>{
  const cfg = window.PAGE_CONFIG;
  if(cfg && requireAuth(cfg.role)){
    renderLayout(cfg);
    initTabs(document);
  }
});


