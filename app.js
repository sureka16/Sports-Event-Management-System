// ─── DATA & CONFIG ───────────────────────────────────────────────────────────
const ROLES = {
  admin: {
    nav: [
      { section: 'Overview', items: [
        { id: 'dashboard', icon: '📊', label: 'Dashboard', badge: null },
        { id: 'events', icon: '📅', label: 'All Events', badge: '8' },
      ]},
      { section: 'Management', items: [
        { id: 'faculty', icon: '👨‍🏫', label: 'Sports Faculty', badge: null },
        { id: 'volunteers', icon: '🙋', label: 'Volunteers', badge: '3' },
        { id: 'participants', icon: '🏃', label: 'Participants', badge: null },
      ]},
      { section: 'Reports', items: [
        { id: 'results', icon: '🏆', label: 'Results & Winners', badge: null },
        { id: 'settings', icon: '⚙️', label: 'Settings', badge: null },
      ]}
    ]
  },
  faculty: {
    nav: [
      { section: 'Events', items: [
        { id: 'fac-dashboard', icon: '📊', label: 'My Dashboard', badge: null },
        { id: 'fac-events', icon: '📅', label: 'Manage Events', badge: null },
        { id: 'fac-add-event', icon: '➕', label: 'Add New Event', badge: null },
      ]},
      { section: 'Team', items: [
        { id: 'fac-volunteers', icon: '🙋', label: 'Add Volunteers', badge: null },
        { id: 'fac-participants', icon: '📋', label: 'Participant List', badge: '142' },
      ]},
      { section: 'Outcomes', items: [
        { id: 'fac-results', icon: '🏆', label: 'Publish Results', badge: null },
        { id: 'fac-announce', icon: '📢', label: 'Announcements', badge: null },
      ]}
    ]
  },
  volunteer: {
    nav: [
      { section: 'My Work', items: [
        { id: 'vol-dashboard', icon: '📊', label: 'Dashboard', badge: null },
        { id: 'vol-schedule', icon: '🕐', label: 'My Schedule', badge: null },
        { id: 'vol-scores', icon: '📈', label: 'Update Scores', badge: '2' },
      ]},
      { section: 'Participants', items: [
        { id: 'vol-monitor', icon: '👁️', label: 'Monitor Participants', badge: null },
        { id: 'vol-accommodate', icon: '🏨', label: 'Accommodation', badge: null },
      ]}
    ]
  },
  student: {
    nav: [
      { section: 'My Portal', items: [
        { id: 'stu-home', icon: '🏠', label: 'Home', badge: null },
        { id: 'stu-register', icon: '📝', label: 'Register / Join Event', badge: null },
        { id: 'stu-my-events', icon: '📅', label: 'My Events', badge: '2' },
      ]},
      { section: 'Information', items: [
        { id: 'stu-schedule', icon: '🕐', label: 'Schedules', badge: null },
        { id: 'stu-results', icon: '🏆', label: 'View Results', badge: null },
        { id: 'stu-volunteer', icon: '🙋', label: 'My Volunteer', badge: null },
      ]}
    ]
  }
};

// ─── HELPER FUNCTIONS ─────────────────────────────────────────────────────────
function pill(text, type) {
  return `<span class="pill pill-${type}">${text}</span>`;
}

function avatar(name, cls='av-teal') {
  return `<div class="avatar ${cls}">${name[0]}</div>`;
}

function statusPill(s) {
  const map = { 'Confirmed':'green','Active':'green','Approved':'green','Published':'green','Completed':'green','Present':'green',
    'Ongoing':'amber','Pending':'amber','Pending Approval':'amber','Upcoming':'blue','Draft':'purple',
    'Inactive':'red','Absent':'red', 'Female':'purple', 'Male':'blue' };
  return pill(s, map[s] || 'blue');
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.style.display = 'block';
  setTimeout(() => t.style.display = 'none', 2500);
}

// ─── NAVIGATION ───────────────────────────────────────────────────────────────
let currentRole = 'admin';

function switchRole(role) {
  currentRole = role;
  document.querySelectorAll('.role-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('role-' + role).classList.add('active');
  renderNav(role);
  const firstPage = ROLES[role].nav[0].items[0].id;
  loadPage(firstPage);
}

function renderNav(role) {
  const nav = document.getElementById('sidebar-nav');
  nav.innerHTML = ROLES[role].nav.map(section => `
    <div class="nav-section">
      <div class="nav-section-label">${section.section}</div>
      ${section.items.map(item => `
        <button class="nav-item" id="nav-${item.id}" onclick="loadPage('${item.id}')">
          <span class="icon">${item.icon}</span>
          ${item.label}
          ${item.badge ? `<span class="badge-count">${item.badge}</span>` : ''}
        </button>
      `).join('')}
    </div>
  `).join('');
}

function loadPage(pageId) {
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const el = document.getElementById('nav-' + pageId);
  if (el) el.classList.add('active');
  const fn = PAGES[pageId];
  document.getElementById('main-content').innerHTML = fn ? fn() : '<div style="padding:40px;text-align:center;color:#888">Page coming soon</div>';
}

// ─── PAGE RENDERERS ───────────────────────────────────────────────────────────
const PAGES = {};

// ── ADMIN ──────────────────────────────────────────────────────────────────
PAGES['dashboard'] = () => `
<div class="page-header">
  <div><div class="page-title">Admin Dashboard</div><div class="page-sub">Overview of all sports events and activity</div></div>
  <span style="font-size:12px;color:var(--muted)">Annual Sports Meet 2025</span>
</div>
<div class="stats-grid">
  <div class="stat-card"><div class="stat-label">Total Events</div><div class="stat-value">8</div><div class="stat-delta">↑ 3 upcoming</div></div>
  <div class="stat-card"><div class="stat-label">Total Participants</div><div class="stat-value">342</div><div class="stat-delta">↑ 42 this week</div></div>
  <div class="stat-card"><div class="stat-label">Volunteers</div><div class="stat-value">26</div><div class="stat-delta">3 pending approval</div></div>
  <div class="stat-card"><div class="stat-label">Institutions</div><div class="stat-value">5</div><div class="stat-delta">Host + 4 external</div></div>
</div>
<div class="two-col">
  <div class="card">
    <div class="card-header"><div class="card-title">Recent Events</div><button class="btn btn-sm" onclick="loadPage('events')">View all →</button></div>
    ${[['100m Sprint','May 24','Athletics','Ongoing',38,50],
       ['Basketball 3x3','May 25','Team Sport','Upcoming',24,32],
       ['Swimming 200m','May 23','Aquatics','Completed',20,20],
       ['Badminton Singles','May 26','Racket','Upcoming',16,32]
      ].map(([n,d,c,s,filled,max]) => `
    <div class="event-card">
      <div class="event-icon" style="background:${c==='Athletics'?'#E1F5EE':c==='Team Sport'?'#E6F1FB':c==='Aquatics'?'#EEEDFE':'#FAEEDA'}">
        ${c==='Athletics'?'🏃':c==='Team Sport'?'🏀':c==='Aquatics'?'🏊':'🏸'}
      </div>
      <div style="flex:1">
        <div class="event-name">${n}</div>
        <div class="event-meta">${d} · ${c} · ${filled}/${max} participants</div>
        <div class="progress-bar"><div class="progress-fill" style="width:${Math.round(filled/max*100)}%;background:${s==='Completed'?'#1D9E75':s==='Ongoing'?'#BA7517':'#378ADD'}"></div></div>
      </div>
      ${statusPill(s)}
    </div>`).join('')}
  </div>
  <div>
    <div class="card" style="margin-bottom:16px">
      <div class="card-header"><div class="card-title">Pending Approvals</div>${pill('3 new','amber')}</div>
      ${[['Ravi Kumar','Volunteer','KCT College'],
         ['Sneha Patel','Volunteer','PSG Tech'],
         ['Dr. Murugan','Faculty','Host Institution']
        ].map(([n,r,i]) => `
      <div class="notif-item">
        ${avatar(n)}
        <div style="flex:1"><div class="notif-title">${n}</div><div class="notif-sub">${r} · ${i}</div></div>
        <div style="display:flex;gap:4px">
          <button class="btn btn-sm" style="color:#0F6E56;border-color:#5DCAA5" onclick="this.closest('.notif-item').remove();showToast('✅ ${n} approved')">✓</button>
          <button class="btn btn-sm btn-danger" onclick="this.closest('.notif-item').remove();showToast('❌ ${n} rejected')">✗</button>
        </div>
      </div>`).join('')}
    </div>
    <div class="card">
      <div class="card-header"><div class="card-title">Recent Notifications</div></div>
      ${[['New registration: 12 students for 100m Sprint','2 min ago','teal'],
         ['Volunteer Priya Kumar approved','1 hr ago','blue'],
         ['Results published: Swimming 200m','3 hr ago','amber']
        ].map(([t,time,c]) => `
      <div class="notif-item">
        <div class="notif-icon notif-${c}">🔔</div>
        <div><div class="notif-title">${t}</div><div class="notif-sub">${time}</div></div>
      </div>`).join('')}
    </div>
  </div>
</div>`;

PAGES['events'] = () => `
<div class="page-header">
  <div><div class="page-title">All Events</div><div class="page-sub">Manage and approve sports events</div></div>
  <button class="btn btn-primary" onclick="showToast('➕ Add Event form coming soon')">➕ Add Event</button>
</div>
<div class="chip-row">
  ${['All','Athletics','Team Sports','Aquatics','Racket Sports','Combat'].map((c,i) =>
    `<button class="chip${i===0?' active':''}" onclick="document.querySelectorAll('.chip').forEach(x=>x.classList.remove('active'));this.classList.add('active')">${c}</button>`
  ).join('')}
</div>
<div class="card" style="padding:0;overflow:hidden">
<table>
<thead><tr><th>Event Name</th><th>Category</th><th>Date</th><th>Participants</th><th>Venue</th><th>Status</th><th>Action</th></tr></thead>
<tbody>
${[['100m Sprint','Athletics','May 24, 2025','38/50','Track A','Ongoing'],
   ['Basketball 3x3','Team Sport','May 25, 2025','24/32','Court B','Upcoming'],
   ['Swimming 200m Freestyle','Aquatics','May 23, 2025','20/20','Pool','Completed'],
   ['Badminton Singles','Racket','May 26, 2025','16/32','Hall C','Upcoming'],
   ['Shot Put','Athletics','May 24, 2025','15/30','Ground D','Upcoming'],
   ['Volleyball','Team Sport','May 27, 2025','12/24','Court A','Pending Approval'],
   ['Table Tennis','Racket','May 28, 2025','8/16','Hall B','Pending Approval'],
   ['Kabaddi','Combat','May 29, 2025','0/14','Ground E','Pending Approval']
  ].map(([n,c,d,p,v,s]) => `
<tr>
  <td style="font-weight:600">${n}</td>
  <td>${pill(c,'blue')}</td>
  <td>${d}</td><td>${p}</td><td>${v}</td>
  <td>${statusPill(s)}</td>
  <td><button class="btn btn-sm" onclick="showToast('${s==='Pending Approval'?'✅ '+n+' approved':'👁 Viewing '+n}')">${s==='Pending Approval'?'Approve':'View'}</button></td>
</tr>`).join('')}
</tbody>
</table>
</div>`;

PAGES['faculty'] = () => `
<div class="page-header">
  <div><div class="page-title">Sports Faculty</div><div class="page-sub">Manage faculty members and permissions</div></div>
  <button class="btn btn-primary" onclick="showToast('➕ Add Faculty form')">➕ Add Faculty</button>
</div>
<div class="card" style="padding:0;overflow:hidden">
<table>
<thead><tr><th>Faculty</th><th>Department</th><th>Events Managed</th><th>Access Level</th><th>Status</th><th>Actions</th></tr></thead>
<tbody>
${[['Dr. S. Murugan','Physical Education','Athletics, Shot Put','Full Access','Active'],
   ['Ms. Priya Nair','Sports Sciences','Badminton, Table Tennis','Partial','Active'],
   ['Mr. Arun Kumar','PE Department','Basketball, Volleyball','Full Access','Active'],
   ['Dr. Kavitha R','Aquatics Dept','Swimming','Full Access','Inactive']
  ].map(([n,d,e,a,s]) => `
<tr>
  <td><div style="display:flex;align-items:center;gap:10px">${avatar(n,'av-teal')}<div><div style="font-weight:600">${n}</div><div style="font-size:11px;color:var(--muted)">${d}</div></div></div></td>
  <td style="font-size:12px">${d}</td>
  <td style="font-size:12px;color:var(--muted)">${e}</td>
  <td>${pill(a, a==='Full Access'?'teal':'amber')}</td>
  <td>${statusPill(s)}</td>
  <td>
    <button class="btn btn-sm" onclick="showToast('✏️ Editing ${n}')">✏️</button>
    <button class="btn btn-sm btn-danger" onclick="showToast('🗑 Removed ${n}');this.closest('tr').remove()">🗑</button>
  </td>
</tr>`).join('')}
</tbody>
</table>
</div>`;

PAGES['volunteers'] = () => `
<div class="page-header"><div class="page-title">Volunteers</div><div class="page-sub">Approve and manage event volunteers</div></div>
<div class="stats-grid">
  <div class="stat-card"><div class="stat-label">Total Volunteers</div><div class="stat-value">26</div></div>
  <div class="stat-card"><div class="stat-label">Male</div><div class="stat-value">14</div></div>
  <div class="stat-card"><div class="stat-label">Female</div><div class="stat-value">12</div></div>
  <div class="stat-card"><div class="stat-label">Pending Approval</div><div class="stat-value" style="color:#BA7517">3</div></div>
</div>
<div class="card" style="padding:0;overflow:hidden">
<table>
<thead><tr><th>Volunteer</th><th>Gender</th><th>Assigned Event</th><th>Role</th><th>Added By</th><th>Status</th><th>Action</th></tr></thead>
<tbody>
${[['Ravi Kumar','Male','100m Sprint','Timing & Scoring','Dr. Murugan','Pending'],
   ['Sneha Patel','Female','Swimming','Accommodation','Ms. Priya','Pending'],
   ['Arjun R','Male','Basketball','Logistics','Mr. Arun','Approved'],
   ['Divya S','Female','Badminton','Registration Desk','Ms. Priya','Approved'],
   ['Karthik V','Male','All Events','Security','Dr. Murugan','Approved'],
   ['Meena T','Female','Shot Put','First Aid','Dr. Murugan','Pending']
  ].map(([n,g,e,r,b,s]) => `
<tr>
  <td><div style="display:flex;align-items:center;gap:8px">${avatar(n, g==='Male'?'av-blue':'av-purple')} ${n}</div></td>
  <td>${statusPill(g)}</td>
  <td>${e}</td>
  <td style="font-size:12px">${r}</td>
  <td style="font-size:12px;color:var(--muted)">${b}</td>
  <td id="vs-${n.replace(/\s/g,'')}">${statusPill(s)}</td>
  <td>${s==='Pending'?`<button class="btn btn-sm" style="color:#0F6E56" onclick="document.getElementById('vs-${n.replace(/\s/g,'')}').innerHTML='<span class=pill pill-green>Approved</span>';this.remove();showToast('✅ ${n} approved')">Approve</button>`:'—'}</td>
</tr>`).join('')}
</tbody>
</table>
</div>`;

PAGES['participants'] = () => `
<div class="page-header"><div class="page-title">All Participants</div><div class="page-sub">342 registered across all events</div></div>
<div class="two-col">
  <div class="card">
    <div class="card-title" style="margin-bottom:14px">Participants by Event</div>
    ${[['100m Sprint',38,50],['Basketball 3x3',24,32],['Swimming 200m',20,20],['Badminton Singles',16,32],['Shot Put',15,30],['Volleyball',12,24]].map(([e,c,m]) => `
    <div style="margin-bottom:10px">
      <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:3px"><span>${e}</span><span style="color:var(--muted)">${c}/${m}</span></div>
      <div class="progress-bar"><div class="progress-fill" style="width:${Math.round(c/m*100)}%;background:${c===m?'#1D9E75':'#378ADD'}"></div></div>
    </div>`).join('')}
  </div>
  <div class="card">
    <div class="card-title" style="margin-bottom:14px">By Institution</div>
    ${[['PSG Tech (Host)',142,'#0F6E56'],['KCT College',68,'#185FA5'],['Amrita University',52,'#534AB7'],['CIT College',45,'#854F0B'],['SNS College',35,'#993C1D']].map(([i,c,col]) => `
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">
      <div style="width:10px;height:10px;border-radius:50%;background:${col};flex-shrink:0"></div>
      <span style="flex:1;font-size:13px">${i}</span>
      <span style="font-size:13px;font-weight:600">${c}</span>
    </div>`).join('')}
  </div>
</div>
<div class="card" style="padding:0;overflow:hidden">
<table>
<thead><tr><th>Name</th><th>Institution</th><th>Event(s)</th><th>Registered On</th><th>Status</th></tr></thead>
<tbody>
${[['Arun S','PSG Tech','100m Sprint, Shot Put','May 10, 2025','Confirmed'],
   ['Priya M','KCT College','Swimming 200m','May 11, 2025','Confirmed'],
   ['Rajan K','Amrita University','Badminton Singles','May 12, 2025','Confirmed'],
   ['Sathya V','CIT College','Basketball 3x3','May 13, 2025','Pending'],
   ['Lakshmi R','SNS College','100m Sprint','May 14, 2025','Confirmed']
  ].map(([n,i,e,d,s]) => `
<tr>
  <td><div style="display:flex;align-items:center;gap:8px">${avatar(n,'av-teal')} ${n}</div></td>
  <td>${i}</td>
  <td style="font-size:12px;color:var(--muted)">${e}</td>
  <td>${d}</td>
  <td>${statusPill(s)}</td>
</tr>`).join('')}
</tbody>
</table>
</div>`;

PAGES['results'] = () => `
<div class="page-header"><div class="page-title">Results & Winners</div><div class="page-sub">Published results from completed events</div></div>
<div class="two-col">
  <div>
    ${[['100m Sprint','Athletics',['Arun S (PSG Tech) — 10.4s','Rajan K (KCT) — 10.7s','Vijay M (Amrita) — 10.9s']],
       ['Swimming 200m','Aquatics',['Priya M (PSG Tech) — 2:04.2','Divya R (KCT) — 2:07.8','Nisha K (SNS) — 2:09.1']]
      ].map(([event,cat,winners]) => `
    <div class="card">
      <div class="card-header">
        <div><div class="card-title">${event}</div>${pill(cat,'blue')}</div>
        ${pill('Published','green')}
      </div>
      ${winners.map((w,i) => `
      <div class="result-card">
        <div class="medal">${['🥇','🥈','🥉'][i]}</div>
        <div style="font-size:13px;font-weight:${i===0?600:400}">${w}</div>
      </div>`).join('')}
    </div>`).join('')}
  </div>
  <div class="card">
    <div class="card-title" style="margin-bottom:14px">Upcoming Results</div>
    ${[['Badminton Singles','Results pending'],['Basketball 3x3','Upcoming May 25'],['Shot Put','Results pending'],['Volleyball','Upcoming May 27'],['Table Tennis','Not started'],['Kabaddi','Not started']].map(([e,s]) => `
    <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid var(--border)">
      <span style="font-size:13px">${e}</span>
      <span style="font-size:11px;color:var(--muted)">${s}</span>
    </div>`).join('')}
  </div>
</div>`;

PAGES['settings'] = () => `
<div class="page-header"><div class="page-title">Settings</div><div class="page-sub">System configuration and preferences</div></div>
<div class="two-col">
  <div class="card">
    <div class="card-title" style="margin-bottom:16px">Institution Details</div>
    <div class="form-group"><label class="form-label">Institution Name</label><input class="form-control" value="PSG College of Technology"></div>
    <div class="form-group"><label class="form-label">Sports Event Name</label><input class="form-control" value="Annual Inter-Collegiate Sports Meet 2025"></div>
    <div class="form-group"><label class="form-label">Event Dates</label><input class="form-control" value="May 23 – May 29, 2025"></div>
    <div class="form-group"><label class="form-label">Contact Email</label><input class="form-control" value="sports@psgtech.ac.in"></div>
    <button class="btn btn-primary" onclick="showToast('✅ Settings saved successfully')">Save Changes</button>
  </div>
  <div class="card">
    <div class="card-title" style="margin-bottom:16px">Notification Settings</div>
    ${['Email confirmations to participants','Notify faculty on new registrations','Alert admin on pending approvals','SMS alerts for schedule changes','Auto-publish results after entry'].map(s => `
    <label style="display:flex;align-items:center;gap:8px;margin-bottom:12px;font-size:13px;cursor:pointer">
      <input type="checkbox" checked> ${s}
    </label>`).join('')}
  </div>
</div>`;

// ── FACULTY ────────────────────────────────────────────────────────────────
PAGES['fac-dashboard'] = () => `
<div class="page-header"><div class="page-title">Faculty Dashboard</div><div class="page-sub">Dr. S. Murugan — Sports Head</div></div>
<div class="stats-grid">
  <div class="stat-card"><div class="stat-label">My Events</div><div class="stat-value">3</div></div>
  <div class="stat-card"><div class="stat-label">Registered Students</div><div class="stat-value">73</div></div>
  <div class="stat-card"><div class="stat-label">Volunteers Added</div><div class="stat-value">8</div></div>
  <div class="stat-card"><div class="stat-label">Results Published</div><div class="stat-value">1</div></div>
</div>
<div class="two-col">
  <div class="card">
    <div class="card-header"><div class="card-title">My Events</div><button class="btn btn-sm btn-primary" onclick="loadPage('fac-add-event')">➕ Add</button></div>
    ${[['100m Sprint','May 24','38 students','Ongoing'],['Shot Put','May 24','15 students','Upcoming'],['Kabaddi','May 29','0 students','Draft']].map(([n,d,p,s]) => `
    <div class="event-card">
      <div class="event-icon" style="background:#E1F5EE">🏃</div>
      <div style="flex:1"><div class="event-name">${n}</div><div class="event-meta">${d} · ${p}</div></div>
      ${statusPill(s)}
    </div>`).join('')}
  </div>
  <div class="card">
    <div class="card-title" style="margin-bottom:12px">Quick Actions</div>
    ${[['➕ Add New Event','fac-add-event'],['🙋 Add Volunteer','fac-volunteers'],['📋 View Participants','fac-participants'],['🏆 Publish Results','fac-results'],['📢 Post Announcement','fac-announce']].map(([l,p]) => `
    <button class="btn" style="width:100%;justify-content:flex-start;margin-bottom:6px" onclick="loadPage('${p}')">${l}</button>`).join('')}
  </div>
</div>`;

PAGES['fac-events'] = () => `
<div class="page-header"><div class="page-title">Manage Events</div><div class="page-sub">Events under your supervision</div></div>
<div class="card" style="padding:0;overflow:hidden">
<table>
<thead><tr><th>Event</th><th>Date & Time</th><th>Category</th><th>Capacity</th><th>Registered</th><th>Status</th><th>Actions</th></tr></thead>
<tbody>
${[['100m Sprint','May 24 · 9:00 AM','Athletics','50','38','Ongoing'],
   ['Shot Put','May 24 · 2:00 PM','Athletics','30','15','Upcoming'],
   ['Kabaddi','May 29 · 10:00 AM','Combat','14','0','Draft']
  ].map(([n,d,c,cap,r,s]) => `
<tr>
  <td style="font-weight:600">${n}</td>
  <td style="font-size:12px">${d}</td>
  <td>${pill(c,'blue')}</td>
  <td>${cap}</td><td>${r}</td>
  <td>${statusPill(s)}</td>
  <td>
    <button class="btn btn-sm" onclick="showToast('✏️ Editing ${n}')">✏️ Edit</button>
    <button class="btn btn-sm" onclick="showToast('👁 Viewing ${n}')">👁 View</button>
  </td>
</tr>`).join('')}
</tbody>
</table>
</div>`;

PAGES['fac-add-event'] = () => `
<div class="page-header"><div class="page-title">Add New Event</div><div class="page-sub">Create and submit a sports event for admin approval</div></div>
<div class="card" style="max-width:580px">
  <div class="form-row">
    <div class="form-group"><label class="form-label">Event Name *</label><input class="form-control" placeholder="e.g. 100m Sprint"></div>
    <div class="form-group"><label class="form-label">Category *</label>
      <select class="form-control"><option>Athletics</option><option>Team Sports</option><option>Aquatics</option><option>Racket Sports</option><option>Combat Sports</option></select>
    </div>
  </div>
  <div class="form-row">
    <div class="form-group"><label class="form-label">Event Date *</label><input class="form-control" type="date" value="2025-05-24"></div>
    <div class="form-group"><label class="form-label">Start Time *</label><input class="form-control" type="time" value="09:00"></div>
  </div>
  <div class="form-row">
    <div class="form-group"><label class="form-label">Venue</label><input class="form-control" placeholder="e.g. Track A, Ground B"></div>
    <div class="form-group"><label class="form-label">Max Participants</label><input class="form-control" type="number" placeholder="50"></div>
  </div>
  <div class="form-row">
    <div class="form-group"><label class="form-label">Gender Eligibility</label>
      <select class="form-control"><option>All</option><option>Male Only</option><option>Female Only</option></select>
    </div>
    <div class="form-group"><label class="form-label">Participant Type</label>
      <select class="form-control"><option>Individual</option><option>Team</option></select>
    </div>
  </div>
  <div class="form-group"><label class="form-label">Event Description / Rules</label><textarea class="form-control" placeholder="Rules, format, rounds, eligibility, prize details..."></textarea></div>
  <div style="display:flex;gap:8px;margin-top:4px">
    <button class="btn btn-primary" onclick="showToast('✅ Event submitted for admin approval')">Submit for Approval</button>
    <button class="btn" onclick="showToast('💾 Draft saved')">Save as Draft</button>
  </div>
</div>`;

PAGES['fac-volunteers'] = () => `
<div class="page-header"><div class="page-title">Add Volunteer</div><div class="page-sub">Register volunteers for your events</div></div>
<div class="two-col">
  <div class="card">
    <div class="card-title" style="margin-bottom:16px">Volunteer Details</div>
    <div class="form-row">
      <div class="form-group"><label class="form-label">First Name *</label><input class="form-control" placeholder="First name"></div>
      <div class="form-group"><label class="form-label">Last Name *</label><input class="form-control" placeholder="Last name"></div>
    </div>
    <div class="form-group"><label class="form-label">Email ID *</label><input class="form-control" type="email" placeholder="volunteer@email.com"></div>
    <div class="form-row">
      <div class="form-group"><label class="form-label">Gender</label>
        <select class="form-control"><option>Male</option><option>Female</option><option>Other</option></select>
      </div>
      <div class="form-group"><label class="form-label">Phone</label><input class="form-control" placeholder="+91 9876543210"></div>
    </div>
    <div class="form-group"><label class="form-label">Assigned Event</label>
      <select class="form-control"><option>100m Sprint</option><option>Shot Put</option><option>Kabaddi</option><option>All Events</option></select>
    </div>
    <div class="form-group"><label class="form-label">Role / Responsibility</label>
      <select class="form-control"><option>Timing & Scoring</option><option>Accommodation</option><option>Registration Desk</option><option>Logistics</option><option>First Aid</option><option>Security</option></select>
    </div>
    <button class="btn btn-primary" onclick="showToast('✅ Volunteer added — awaiting admin approval')">Add Volunteer →</button>
  </div>
  <div class="card">
    <div class="card-title" style="margin-bottom:14px">My Volunteers</div>
    ${[['Ravi Kumar','Timing & Scoring','Pending'],['Karthik V','Security','Approved'],['Meena T','First Aid','Pending']].map(([n,r,s]) => `
    <div class="notif-item">
      ${avatar(n,'av-amber')}
      <div style="flex:1"><div class="notif-title">${n}</div><div class="notif-sub">${r}</div></div>
      ${statusPill(s)}
    </div>`).join('')}
  </div>
</div>`;

PAGES['fac-participants'] = () => `
<div class="page-header"><div class="page-title">Participant List</div><div class="page-sub">All registered students across your events</div></div>
<div class="card" style="padding:0;overflow:hidden">
  <div style="padding:14px;display:flex;gap:8px;border-bottom:1px solid var(--border)">
    <input class="form-control" style="flex:1;max-width:260px" placeholder="Search by name or institution...">
    <select class="form-control" style="width:auto">
      <option>All Events</option><option>100m Sprint</option><option>Shot Put</option><option>Kabaddi</option>
    </select>
    <button class="btn" onclick="showToast('📥 Exporting participant list...')">📥 Export</button>
  </div>
<table>
<thead><tr><th>Name</th><th>Institution</th><th>Event</th><th>Contact</th><th>Registered</th><th>Volunteer</th></tr></thead>
<tbody>
${[['Arun S','PSG Tech','100m Sprint','arun@psg.ac.in','May 10','Ravi Kumar'],
   ['Rajan K','KCT','100m Sprint','rajan@kct.ac.in','May 11','Ravi Kumar'],
   ['Vijay M','Amrita','Shot Put','vijay@amrita.edu','May 12','Karthik V'],
   ['Sathya P','CIT','Shot Put','sathya@cit.ac.in','May 13','Meena T'],
   ['Nisha K','SNS','Shot Put','nisha@sns.ac.in','May 14','Meena T']
  ].map(([n,i,e,em,d,v]) => `
<tr>
  <td><div style="display:flex;align-items:center;gap:8px">${avatar(n,'av-teal')} ${n}</div></td>
  <td>${i}</td>
  <td>${pill(e,'blue')}</td>
  <td style="font-size:11px;color:var(--muted)">${em}</td>
  <td>${d}</td>
  <td style="font-size:12px;color:var(--muted)">${v}</td>
</tr>`).join('')}
</tbody>
</table>
</div>`;

PAGES['fac-results'] = () => `
<div class="page-header"><div class="page-title">Publish Results</div><div class="page-sub">Announce event outcomes and winners</div></div>
<div class="two-col">
  <div class="card">
    <div class="card-title" style="margin-bottom:16px">Enter Results</div>
    <div class="form-group"><label class="form-label">Select Event</label>
      <select class="form-control"><option>100m Sprint</option><option>Shot Put</option><option>Kabaddi</option></select>
    </div>
    ${[['🥇 Gold','1st Place'],['🥈 Silver','2nd Place'],['🥉 Bronze','3rd Place']].map(([m,l]) => `
    <div class="form-group"><label class="form-label">${m} — ${l}</label>
      <input class="form-control" placeholder="Name · Institution · Score / Time">
    </div>`).join('')}
    <div class="form-group"><label class="form-label">Remarks</label><textarea class="form-control" placeholder="Any notes about the event outcome..."></textarea></div>
    <div style="display:flex;gap:8px">
      <button class="btn btn-primary" onclick="showToast('🏆 Results published successfully!')">Publish Results</button>
      <button class="btn" onclick="showToast('💾 Draft saved')">Save Draft</button>
    </div>
  </div>
  <div class="card">
    <div class="card-title" style="margin-bottom:14px">Published Results</div>
    <div style="background:var(--bg);border-radius:var(--radius);padding:14px">
      <div style="font-size:13px;font-weight:600;margin-bottom:10px">100m Sprint — Finals</div>
      ${[['Arun S · PSG Tech · 10.4s','🥇'],['Rajan K · KCT · 10.7s','🥈'],['Vijay M · Amrita · 10.9s','🥉']].map(([r,m]) => `
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px">
        <span style="font-size:18px">${m}</span><span style="font-size:13px">${r}</span>
      </div>`).join('')}
    </div>
    <div style="text-align:center;padding:24px;color:var(--muted);font-size:13px">Shot Put results not yet published</div>
  </div>
</div>`;

PAGES['fac-announce'] = () => `
<div class="page-header"><div class="page-title">Announcements</div><div class="page-sub">Broadcast updates to participants and volunteers</div></div>
<div class="two-col">
  <div class="card">
    <div class="card-title" style="margin-bottom:16px">New Announcement</div>
    <div class="form-group"><label class="form-label">Title</label><input class="form-control" placeholder="e.g. Schedule change for 100m Sprint"></div>
    <div class="form-group"><label class="form-label">Message</label><textarea class="form-control" style="min-height:100px" placeholder="Write your announcement here..."></textarea></div>
    <div class="form-group"><label class="form-label">Send To</label>
      <select class="form-control"><option>All Participants</option><option>100m Sprint participants</option><option>Shot Put participants</option><option>Volunteers only</option><option>Everyone</option></select>
    </div>
    <button class="btn btn-primary" onclick="showToast('📢 Announcement published!')">📢 Publish</button>
  </div>
  <div class="card">
    <div class="card-title" style="margin-bottom:14px">Recent Announcements</div>
    ${[['Warm-up area opens at 7:30 AM','All Athletes · 2 days ago'],
       ['Report to desk 30 min early','100m Sprint · 1 day ago'],
       ['Accommodation allotted in Block C','External Participants · 1 day ago']
      ].map(([t,s]) => `
    <div class="notif-item">
      <div class="notif-icon notif-teal">📢</div>
      <div><div class="notif-title">${t}</div><div class="notif-sub">${s}</div></div>
    </div>`).join('')}
  </div>
</div>`;

// ── VOLUNTEER ─────────────────────────────────────────────────────────────
PAGES['vol-dashboard'] = () => `
<div class="page-header"><div class="page-title">Volunteer Dashboard</div><div class="page-sub">Ravi Kumar — Timing & Scoring · 100m Sprint</div></div>
<div class="stats-grid">
  <div class="stat-card"><div class="stat-label">My Event</div><div class="stat-value" style="font-size:16px;margin-top:4px">100m Sprint</div></div>
  <div class="stat-card"><div class="stat-label">Participants I Track</div><div class="stat-value">38</div></div>
  <div class="stat-card"><div class="stat-label">Scores Pending</div><div class="stat-value" style="color:#BA7517">2</div></div>
  <div class="stat-card"><div class="stat-label">Event Date</div><div class="stat-value" style="font-size:16px;margin-top:4px">May 24</div></div>
</div>
<div class="two-col">
  <div class="card">
    <div class="card-title" style="margin-bottom:14px">Today's Schedule</div>
    ${[['7:30 AM','Warm-up area opens'],['8:00 AM','Participant check-in at registration'],['9:00 AM','Heats — Round 1'],['11:00 AM','Semi-Finals'],['2:00 PM','Finals'],['4:00 PM','Results & Prize Distribution']].map(([t,e]) => `
    <div class="schedule-row"><div class="schedule-time">${t}</div><div class="schedule-name">${e}</div></div>`).join('')}
  </div>
  <div class="card">
    <div class="card-title" style="margin-bottom:14px">Recent Activity</div>
    ${[['Lane assignments updated for Round 1','5 min ago'],['Participant Arjun R confirmed arrival','20 min ago'],['Timing equipment checked — all OK','1 hr ago'],['Briefing confirmed at 8:30 AM','2 hr ago']].map(([t,ti]) => `
    <div class="notif-item">
      <div class="notif-icon notif-blue">✅</div>
      <div><div class="notif-title">${t}</div><div class="notif-sub">${ti}</div></div>
    </div>`).join('')}
  </div>
</div>`;

PAGES['vol-schedule'] = () => `
<div class="page-header"><div class="page-title">My Schedule</div><div class="page-sub">Complete volunteer duty timeline</div></div>
<div class="card">
  ${[['May 23 — Thursday','Registration & Setup'],['May 24 — Friday (Event Day)','100m Sprint & Shot Put'],['May 25 — Saturday','Support Duty'],['May 29 — Wednesday','Closing Ceremony']].map(([date,title]) => `
  <div style="margin-bottom:20px">
    <div style="font-size:12px;font-weight:700;color:var(--primary);margin-bottom:10px;text-transform:uppercase;letter-spacing:0.4px">${date} · ${title}</div>
    <div style="padding-left:14px;border-left:2px solid var(--primary-light)">
      ${[['7:00 AM','Arrive and setup timing equipment'],['8:00 AM','Registration desk — participant check-in'],['9:00 AM','Heat 1 — timing duty'],['11:00 AM','Semi-finals timing'],['2:00 PM','Finals — official timing'],['4:30 PM','Results documentation and handover']].map(([t,e]) => `
      <div class="schedule-row">
        <div class="schedule-time">${t}</div>
        <div style="flex:1"><div class="schedule-name">${e}</div></div>
        ${pill('Assigned','teal')}
      </div>`).join('')}
    </div>
  </div>`).join('')}
</div>`;

PAGES['vol-scores'] = () => `
<div class="page-header"><div class="page-title">Update Scores</div><div class="page-sub">Enter timing and results for 100m Sprint</div></div>
<div class="two-col">
  <div class="card">
    <div class="card-title" style="margin-bottom:16px">Enter Score / Time</div>
    <div class="form-group"><label class="form-label">Round</label>
      <select class="form-control"><option>Heat 1</option><option>Heat 2</option><option>Semi-Final</option><option>Final</option></select>
    </div>
    <div class="form-group"><label class="form-label">Participant</label>
      <select class="form-control"><option>Arun S — PSG Tech</option><option>Rajan K — KCT</option><option>Vijay M — Amrita</option></select>
    </div>
    <div class="form-row">
      <div class="form-group"><label class="form-label">Lane No.</label><input class="form-control" type="number" placeholder="1–8" min="1" max="8"></div>
      <div class="form-group"><label class="form-label">Time (seconds)</label><input class="form-control" type="number" step="0.01" placeholder="10.45"></div>
    </div>
    <div class="form-group"><label class="form-label">Notes</label><input class="form-control" placeholder="False start, DQ, etc."></div>
    <button class="btn btn-primary" onclick="showToast('✅ Score saved successfully')">Save Score</button>
  </div>
  <div class="card">
    <div class="card-title" style="margin-bottom:14px">Scores Entered — Heat 1</div>
    <table>
    <thead><tr><th>Participant</th><th>Lane</th><th>Time</th></tr></thead>
    <tbody>
    ${[['Arun S','3','10.4s'],['Rajan K','5','10.7s'],['Vijay M','2','10.9s'],['Sathya P','1','11.1s']].map(([n,l,t]) => `
    <tr><td>${n}</td><td>${l}</td><td style="font-size:16px;font-weight:600;color:var(--primary)">${t}</td></tr>`).join('')}
    </tbody>
    </table>
  </div>
</div>`;

PAGES['vol-monitor'] = () => `
<div class="page-header"><div class="page-title">Monitor Participants</div><div class="page-sub">Track attendance and participation status</div></div>
<div class="card" style="padding:0;overflow:hidden">
  <div style="padding:14px;display:flex;gap:8px;border-bottom:1px solid var(--border)">
    <input class="form-control" style="flex:1;max-width:260px" placeholder="Search participant...">
    <select class="form-control" style="width:auto"><option>All Status</option><option>Present</option><option>Absent</option><option>Pending</option></select>
  </div>
<table>
<thead><tr><th>Participant</th><th>Institution</th><th>Check-in Time</th><th>Status</th><th>Action</th></tr></thead>
<tbody>
${[['Arun S','PSG Tech','9:02 AM','Present'],['Rajan K','KCT','8:55 AM','Present'],['Vijay M','Amrita','—','Absent'],['Sathya P','CIT','9:10 AM','Present'],['Nisha K','SNS','—','Pending']].map(([n,i,t,s]) => `
<tr>
  <td><div style="display:flex;align-items:center;gap:8px">${avatar(n,'av-teal')} ${n}</div></td>
  <td>${i}</td><td>${t}</td>
  <td>${statusPill(s)}</td>
  <td><button class="btn btn-sm" onclick="showToast('${s==='Pending'?'✅ '+n+' marked present':'👁 Viewing '+n}')">${s==='Pending'?'Mark Present':'View'}</button></td>
</tr>`).join('')}
</tbody>
</table>
</div>`;

PAGES['vol-accommodate'] = () => `
<div class="page-header"><div class="page-title">Accommodation</div><div class="page-sub">Room and block assignments for external participants</div></div>
<div class="stats-grid">
  <div class="stat-card"><div class="stat-label">External Participants</div><div class="stat-value">200</div></div>
  <div class="stat-card"><div class="stat-label">Rooms Assigned</div><div class="stat-value">38</div></div>
  <div class="stat-card"><div class="stat-label">Total Capacity</div><div class="stat-value">240</div></div>
  <div class="stat-card"><div class="stat-label">Pending Allotment</div><div class="stat-value" style="color:#BA7517">12</div></div>
</div>
<div class="card" style="padding:0;overflow:hidden">
<table>
<thead><tr><th>Participant</th><th>Institution</th><th>Block</th><th>Room No.</th><th>Check-in</th><th>Check-out</th><th>Status</th></tr></thead>
<tbody>
${[['Rajan K','KCT','Block C','C-204','May 23','May 25','Assigned'],['Vijay M','Amrita','Block C','C-206','May 23','May 24','Assigned'],['Sathya P','CIT','Block D','—','May 24','May 25','Pending'],['Nisha K','SNS','Block D','—','May 23','May 25','Pending']].map(([n,i,b,r,ci,co,s]) => `
<tr>
  <td>${n}</td><td>${i}</td><td>${b}</td>
  <td style="font-weight:${r!=='—'?600:400}">${r}</td>
  <td>${ci}</td><td>${co}</td>
  <td>${statusPill(s)}</td>
</tr>`).join('')}
</tbody>
</table>
</div>`;

// ── STUDENT ────────────────────────────────────────────────────────────────
PAGES['stu-home'] = () => `
<div class="hero-banner">
  <div class="hero-emoji">🏆</div>
  <div>
    <div class="hero-title">Annual Inter-Collegiate Sports Meet 2025</div>
    <div class="hero-sub">May 23 – 29, 2025 · PSG College of Technology</div>
    <div style="margin-top:14px;display:flex;gap:8px">
      <button class="btn btn-primary" onclick="loadPage('stu-register')">📝 Join an Event</button>
      <button class="btn" onclick="loadPage('stu-schedule')">📅 View Schedule</button>
      <button class="btn" onclick="loadPage('stu-results')">🏆 View Results</button>
    </div>
  </div>
</div>
<div class="two-col">
  <div class="card">
    <div class="card-header"><div class="card-title">Available Events</div>${pill('8 Events','blue')}</div>
    ${[['100m Sprint','May 24','Athletics','12 spots left','🏃'],['Badminton Singles','May 26','Racket','16 spots left','🏸'],['Shot Put','May 24','Athletics','15 spots left','🎯'],['Basketball 3x3','May 25','Team','8 spots left','🏀']].map(([n,d,c,s,ic]) => `
    <div class="event-card">
      <div class="event-icon" style="background:#EEEDFE">${ic}</div>
      <div style="flex:1"><div class="event-name">${n}</div><div class="event-meta">${d} · ${s}</div></div>
      <button class="btn btn-sm btn-primary" onclick="loadPage('stu-register')">Join</button>
    </div>`).join('')}
  </div>
  <div class="card">
    <div class="card-header"><div class="card-title">My Registrations</div>${pill('2 Active','green')}</div>
    ${[['100m Sprint','May 24 · 9:00 AM','Confirmed','Volunteer: Ravi Kumar'],['Shot Put','May 24 · 2:00 PM','Confirmed','Volunteer: Meena T']].map(([n,d,s,v]) => `
    <div style="padding:12px 0;border-bottom:1px solid var(--border)">
      <div style="display:flex;justify-content:space-between;align-items:center"><span style="font-weight:600;font-size:13px">${n}</span>${statusPill(s)}</div>
      <div style="font-size:12px;color:var(--muted);margin-top:2px">${d}</div>
      <div style="font-size:11px;color:var(--primary);margin-top:2px">${v}</div>
    </div>`).join('')}
  </div>
</div>`;

PAGES['stu-register'] = () => `
<div class="page-header"><div class="page-title">Register & Join Event</div><div class="page-sub">Register your details and select desired events</div></div>
<div class="two-col">
  <div class="card">
    <div class="card-title" style="margin-bottom:16px">Student Details</div>
    <div class="form-row">
      <div class="form-group"><label class="form-label">First Name *</label><input class="form-control" value="Arun"></div>
      <div class="form-group"><label class="form-label">Last Name *</label><input class="form-control" value="S"></div>
    </div>
    <div class="form-group"><label class="form-label">Institution *</label>
      <select class="form-control"><option>PSG College of Technology (Host)</option><option>KCT College</option><option>Amrita University</option><option>CIT College</option><option>SNS College</option><option>Other</option></select>
    </div>
    <div class="form-row">
      <div class="form-group"><label class="form-label">Department</label><input class="form-control" placeholder="e.g. Computer Science"></div>
      <div class="form-group"><label class="form-label">Year of Study</label>
        <select class="form-control"><option>1st Year</option><option>2nd Year</option><option>3rd Year</option><option selected>4th Year</option></select>
      </div>
    </div>
    <div class="form-group"><label class="form-label">Email *</label><input class="form-control" type="email" placeholder="student@institution.ac.in"></div>
    <div class="form-group"><label class="form-label">Phone *</label><input class="form-control" placeholder="+91 9876543210"></div>
    <div class="form-group"><label class="form-label">Gender</label>
      <select class="form-control"><option>Male</option><option>Female</option><option>Other</option></select>
    </div>
    <div style="border-top:1px solid var(--border);padding-top:14px;margin-top:4px">
      <div style="font-size:13px;font-weight:600;margin-bottom:12px">Select Event(s) to Join</div>
      ${[['100m Sprint','May 24 · 9:00 AM','Athletics','12 spots left'],['Shot Put','May 24 · 2:00 PM','Athletics','15 spots left'],['Badminton Singles','May 26 · 9:00 AM','Racket','16 spots left'],['Basketball 3x3','May 25 · 10:00 AM','Team','8 spots left']].map(([n,d,c,s]) => `
      <label style="display:flex;align-items:flex-start;gap:8px;margin-bottom:10px;cursor:pointer">
        <input type="checkbox" style="margin-top:2px">
        <div><div style="font-size:13px;font-weight:500">${n}</div><div style="font-size:11px;color:var(--muted)">${d} · ${c} · ${s}</div></div>
      </label>`).join('')}
    </div>
    <button class="btn btn-primary" style="width:100%;margin-top:8px;justify-content:center" onclick="showToast('✅ Registration submitted! Check your email for confirmation.')">Submit Registration →</button>
  </div>
  <div>
    <div class="card" style="margin-bottom:16px">
      <div class="card-title" style="margin-bottom:12px">How it works</div>
      ${[['Register','Submit your details and select events'],['Review','Admin verifies your registration'],['Confirmation','Receive email with confirmation & schedule'],['Participate','Attend, compete, and win!']].map(([t,d],i) => `
      <div style="display:flex;gap:10px;margin-bottom:12px;align-items:flex-start">
        <div class="step-dot">${i+1}</div>
        <div><div style="font-size:13px;font-weight:600">${t}</div><div style="font-size:12px;color:var(--muted)">${d}</div></div>
      </div>`).join('')}
    </div>
    <div class="card">
      <div class="card-title" style="margin-bottom:12px">Important Notes</div>
      ${['Carry your institution ID card on all event days.','External participants can request accommodation during registration.','Register at least 48 hours before your event.','Contact your assigned volunteer for any on-ground queries.','Results will be published on this portal within 2 hours of each event.'].map(n => `
      <div style="display:flex;gap:8px;margin-bottom:8px;font-size:12px;color:var(--muted)">
        <span style="color:var(--primary);flex-shrink:0">ℹ️</span>${n}
      </div>`).join('')}
    </div>
  </div>
</div>`;

PAGES['stu-my-events'] = () => `
<div class="page-header"><div class="page-title">My Events</div><div class="page-sub">Your confirmed registrations</div></div>
${[{n:'100m Sprint',date:'May 24, 2025',time:'9:00 AM',venue:'Track A',cat:'Athletics',status:'Confirmed',vol:'Ravi Kumar',heat:'Heat 2 · Lane 3',ic:'🏃'},
   {n:'Shot Put',date:'May 24, 2025',time:'2:00 PM',venue:'Ground D',cat:'Athletics',status:'Confirmed',vol:'Meena T',heat:'Group A',ic:'🎯'}
  ].map(e => `
<div class="card highlight-row" style="margin-bottom:16px">
  <div style="display:flex;gap:16px;align-items:flex-start">
    <div class="event-icon" style="background:#E1F5EE;font-size:28px;width:52px;height:52px">${e.ic}</div>
    <div style="flex:1">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div style="font-size:17px;font-weight:700">${e.n}</div>
        ${statusPill(e.status)}
      </div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:14px">
        ${[['Date',e.date],['Time',e.time],['Venue',e.venue],['Category',e.cat],['Assignment',e.heat],['Volunteer',e.vol]].map(([l,v]) => `
        <div><div style="font-size:10px;color:var(--muted);text-transform:uppercase;letter-spacing:0.4px">${l}</div>
        <div style="font-size:12px;font-weight:600;margin-top:2px">${v}</div></div>`).join('')}
      </div>
    </div>
  </div>
</div>`).join('')}
<div class="card" style="text-align:center;padding:24px">
  <div style="color:var(--muted);font-size:13px;margin-bottom:12px">Want to join more events?</div>
  <button class="btn btn-primary" onclick="loadPage('stu-register')">➕ Register for Another Event</button>
</div>`;

PAGES['stu-schedule'] = () => `
<div class="page-header"><div class="page-title">Event Schedule</div><div class="page-sub">Full schedule — Annual Sports Meet 2025</div></div>
${[
  {day:'May 23 — Thursday (Day 1)',highlight:false,events:[['9:00 AM','Opening Ceremony','Main Ground'],['10:30 AM','Swimming 200m Freestyle','Pool'],['2:00 PM','Kabaddi — Heats','Ground E'],['4:00 PM','Swimming Finals','Pool']]},
  {day:'May 24 — Friday (Day 2) ⭐ Your Events',highlight:true,events:[['7:30 AM','Warm-up opens','Track A'],['9:00 AM','100m Sprint — Heats','Track A'],['11:00 AM','100m Sprint — Semi-Finals','Track A'],['2:00 PM','Shot Put — Finals','Ground D'],['4:30 PM','100m Sprint — Finals','Track A']]},
  {day:'May 25 — Saturday (Day 3)',highlight:false,events:[['9:00 AM','Basketball 3x3 — Group Stage','Court B'],['1:00 PM','Basketball Finals','Court B'],['3:00 PM','Swimming Prize Distribution','Main Ground']]},
  {day:'May 26 — Sunday (Day 4)',highlight:false,events:[['9:00 AM','Badminton Singles — Rounds','Hall C'],['2:00 PM','Badminton Finals','Hall C']]},
].map(({day,highlight,events}) => `
<div class="card" style="${highlight?'border-color:#1D9E75;border-width:2px':''}">
  <div class="card-title" style="margin-bottom:14px;color:${highlight?'var(--primary)':'var(--text)'}">${day}</div>
  ${events.map(([t,e,v]) => `
  <div class="schedule-row">
    <div class="schedule-time">${t}</div>
    <div style="flex:1"><div class="schedule-name">${e}</div><div class="schedule-venue">${v}</div></div>
    ${highlight?pill('Your Event','teal'):''}
  </div>`).join('')}
</div>`).join('')}`;

PAGES['stu-results'] = () => `
<div class="page-header"><div class="page-title">Event Results</div><div class="page-sub">Published results from completed events</div></div>
<div class="two-col">
  <div class="card">
    <div class="card-header"><div><div class="card-title">100m Sprint — Finals</div>${pill('Athletics','blue')}</div>${pill('Published','green')}</div>
    ${[['Arun S','PSG Tech','10.4s','🥇'],['Rajan K','KCT College','10.7s','🥈'],['Vijay M','Amrita University','10.9s','🥉']].map(([n,i,t,m]) => `
    <div class="result-card">
      <div class="medal" style="font-size:20px">${m}</div>
      <div style="flex:1"><div style="font-size:13px;font-weight:600">${n}</div><div style="font-size:11px;color:var(--muted)">${i}</div></div>
      <div style="font-size:15px;font-weight:700;color:var(--primary)">${t}</div>
    </div>`).join('')}
  </div>
  <div class="card">
    <div class="card-header"><div><div class="card-title">Swimming 200m Freestyle</div>${pill('Aquatics','blue')}</div>${pill('Published','green')}</div>
    ${[['Priya M','PSG Tech','2:04.2','🥇'],['Divya R','KCT College','2:07.8','🥈'],['Nisha K','SNS College','2:09.1','🥉']].map(([n,i,t,m]) => `
    <div class="result-card">
      <div class="medal" style="font-size:20px">${m}</div>
      <div style="flex:1"><div style="font-size:13px;font-weight:600">${n}</div><div style="font-size:11px;color:var(--muted)">${i}</div></div>
      <div style="font-size:15px;font-weight:700;color:var(--primary)">${t}</div>
    </div>`).join('')}
  </div>
</div>
<div class="card" style="text-align:center;padding:32px">
  <div style="font-size:32px;margin-bottom:8px">⏳</div>
  <div style="font-size:14px;font-weight:600">More results coming soon</div>
  <div style="font-size:12px;color:var(--muted);margin-top:4px">Badminton Singles · Shot Put · Basketball 3x3 · Volleyball</div>
</div>`;

PAGES['stu-volunteer'] = () => `
<div class="page-header"><div class="page-title">My Volunteers</div><div class="page-sub">Contact your assigned volunteers for event support</div></div>
${[{name:'Ravi Kumar',role:'Timing & Scoring',event:'100m Sprint',phone:'+91 98765 43210',email:'ravi.k@volunteer.in',gender:'Male',av:'av-blue'},
   {name:'Meena T',role:'First Aid & Support',event:'Shot Put',phone:'+91 97654 32109',email:'meena.t@volunteer.in',gender:'Female',av:'av-purple'}
  ].map(v => `
<div class="card" style="display:flex;gap:18px;align-items:flex-start;margin-bottom:16px">
  <div style="width:56px;height:56px;border-radius:50%;background:${v.gender==='Male'?'#E6F1FB':'#EEEDFE'};color:${v.gender==='Male'?'#0C447C':'#3C3489'};display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:700;flex-shrink:0">${v.name[0]}</div>
  <div style="flex:1">
    <div style="font-size:16px;font-weight:700">${v.name}</div>
    <div style="font-size:12px;color:var(--muted);margin-top:2px">${v.role} · ${v.event}</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:14px">
      <div><div style="font-size:10px;color:var(--muted);text-transform:uppercase;letter-spacing:0.4px">Phone</div><div style="font-size:13px;color:var(--primary);font-weight:600;margin-top:3px">${v.phone}</div></div>
      <div><div style="font-size:10px;color:var(--muted);text-transform:uppercase;letter-spacing:0.4px">Email</div><div style="font-size:13px;color:var(--primary);font-weight:600;margin-top:3px">${v.email}</div></div>
    </div>
  </div>
</div>`).join('')}
<div class="card">
  <div class="card-title" style="margin-bottom:10px">Need more help?</div>
  <div style="font-size:13px;color:var(--muted)">For event queries, approach your assigned volunteer. For administrative support, contact Sports Faculty directly.</div>
  <button class="btn" style="margin-top:12px" onclick="showToast('📧 Opening contact form...')">📧 Contact Sports Faculty</button>
</div>`;

// ─── INIT ─────────────────────────────────────────────────────────────────────
renderNav('admin');
loadPage('dashboard');
