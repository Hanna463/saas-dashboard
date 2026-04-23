/* ============================================================
   DATA
   ============================================================ */
const CAMPAIGNS = [
  {
    id: 1,
    title: 'Spring Email Blast',
    channel: 'email',
    status: 'active',
    users: 4820,
    clicks: 31540,
    conversion: 6.54,
    date: '2026-04-10',
    initials: 'SE',
    color: '#5a7fff',
  },
  {
    id: 2,
    title: 'Brand Awareness — Q2',
    channel: 'display',
    status: 'active',
    users: 9340,
    clicks: 48200,
    conversion: 4.21,
    date: '2026-04-05',
    initials: 'BA',
    color: '#34d399',
  },
  {
    id: 3,
    title: 'Google Search Max',
    channel: 'search',
    status: 'paused',
    users: 2210,
    clicks: 19870,
    conversion: 2.87,
    date: '2026-03-28',
    initials: 'GS',
    color: '#fbbf24',
  },
  {
    id: 4,
    title: 'Instagram Reels Push',
    channel: 'social',
    status: 'active',
    users: 7650,
    clicks: 62100,
    conversion: 5.94,
    date: '2026-04-15',
    initials: 'IR',
    color: '#a78bfa',
  },
  {
    id: 5,
    title: 'Retargeting — Cart Abandon',
    channel: 'display',
    status: 'active',
    users: 1430,
    clicks: 9800,
    conversion: 8.12,
    date: '2026-04-18',
    initials: 'RC',
    color: '#f87171',
  },
  {
    id: 6,
    title: 'LinkedIn B2B Lead Gen',
    channel: 'social',
    status: 'draft',
    users: 0,
    clicks: 0,
    conversion: 0,
    date: '2026-04-22',
    initials: 'LB',
    color: '#60a5fa',
  },
  {
    id: 7,
    title: 'Summer Sale Preview',
    channel: 'email',
    status: 'draft',
    users: 0,
    clicks: 0,
    conversion: 0,
    date: '2026-04-23',
    initials: 'SS',
    color: '#fb923c',
  },
  {
    id: 8,
    title: 'Winter Holiday Campaign',
    channel: 'display',
    status: 'ended',
    users: 14200,
    clicks: 88900,
    conversion: 3.41,
    date: '2025-12-31',
    initials: 'WH',
    color: '#94a3b8',
  },
  {
    id: 9,
    title: 'YouTube Pre-roll Video',
    channel: 'social',
    status: 'paused',
    users: 5600,
    clicks: 22300,
    conversion: 1.95,
    date: '2026-04-01',
    initials: 'YT',
    color: '#e879f9',
  },
  {
    id: 10,
    title: 'Product Launch — Pulse Pro',
    channel: 'email',
    status: 'active',
    users: 3280,
    clicks: 18900,
    conversion: 7.38,
    date: '2026-04-20',
    initials: 'PP',
    color: '#2dd4bf',
  },
];

/* ============================================================
   STATE
   ============================================================ */
const state = {
  filterStatus:  'all',
  filterChannel: 'all',
  sortBy:        'default',
  page:          1,
  perPage:       10,
  sortCol:       null,
  sortDir:       'asc',
};

/* ============================================================
   RENDER TABLE
   ============================================================ */
function getFiltered() {
  let rows = [...CAMPAIGNS];

  if (state.filterStatus !== 'all') {
    rows = rows.filter(r => r.status === state.filterStatus);
  }
  if (state.filterChannel !== 'all') {
    rows = rows.filter(r => r.channel === state.filterChannel);
  }

  // Column sort
  if (state.sortCol) {
    rows.sort((a, b) => {
      let av = a[state.sortCol], bv = b[state.sortCol];
      if (typeof av === 'string') av = av.toLowerCase(), bv = bv.toLowerCase();
      if (av < bv) return state.sortDir === 'asc' ? -1 : 1;
      if (av > bv) return state.sortDir === 'asc' ? 1 : -1;
      return 0;
    });
  } else {
    // Dropdown sort
    if (state.sortBy === 'users-desc')      rows.sort((a,b) => b.users - a.users);
    else if (state.sortBy === 'users-asc')  rows.sort((a,b) => a.users - b.users);
    else if (state.sortBy === 'clicks-desc') rows.sort((a,b) => b.clicks - a.clicks);
    else if (state.sortBy === 'conversion-desc') rows.sort((a,b) => b.conversion - a.conversion);
  }

  return rows;
}

function renderTable() {
  const filtered = getFiltered();
  const tbody = document.getElementById('table-body');
  const empty = document.getElementById('table-empty');
  const count = document.getElementById('table-count');
  const paginationInfo = document.getElementById('pagination-info');

  const total = filtered.length;
  const start = (state.page - 1) * state.perPage;
  const end   = Math.min(start + state.perPage, total);
  const pageRows = filtered.slice(start, end);

  count.textContent = `${total} item${total !== 1 ? 's' : ''}`;

  if (pageRows.length === 0) {
    tbody.innerHTML = '';
    empty.hidden = false;
    paginationInfo.textContent = '—';
    renderPagination(0, 0, 0);
    return;
  }

  empty.hidden = true;
  paginationInfo.textContent = `Showing ${start + 1}–${end} of ${total}`;

  tbody.innerHTML = pageRows.map(row => {
    const convWidth = Math.min((row.conversion / 10) * 100, 100).toFixed(1);
    return `
      <tr data-id="${row.id}">
        <td>
          <div class="cell-title">
            <div class="title-thumb" style="background:${row.color}1a; color:${row.color}">
              ${row.initials}
            </div>
            <div>
              <div class="title-main">${row.title}</div>
              <div class="title-sub">${capitalise(row.channel)}</div>
            </div>
          </div>
        </td>
        <td>
          <span class="badge badge--${row.status}">${capitalise(row.status)}</span>
        </td>
        <td class="cell-num">${row.users ? row.users.toLocaleString() : '—'}</td>
        <td class="cell-num">${row.clicks ? row.clicks.toLocaleString() : '—'}</td>
        <td>
          <div class="cell-conversion">
            <div class="conv-bar-track">
              <div class="conv-bar-fill" style="width:${convWidth}%"></div>
            </div>
            <span class="conv-value">${row.conversion ? row.conversion.toFixed(2) + '%' : '—'}</span>
          </div>
        </td>
      </tr>
    `;
  }).join('');

  renderPagination(state.page, Math.ceil(total / state.perPage), total);
}

/* ============================================================
   PAGINATION
   ============================================================ */
function renderPagination(currentPage, totalPages, total) {
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const pageNumbers = document.getElementById('page-numbers');

  btnPrev.disabled = currentPage <= 1 || total === 0;
  btnNext.disabled = currentPage >= totalPages || total === 0;

  pageNumbers.innerHTML = '';
  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement('button');
    btn.className = 'page-num-btn' + (i === currentPage ? ' active' : '');
    btn.textContent = i;
    btn.id = `page-btn-${i}`;
    btn.addEventListener('click', () => { state.page = i; renderTable(); });
    pageNumbers.appendChild(btn);
  }
}

/* ============================================================
   CHIP FILTERS
   ============================================================ */
function initChips() {
  document.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.chip').forEach(c => c.classList.remove('chip--active'));
      chip.classList.add('chip--active');
      state.filterStatus = chip.dataset.filter;
      state.page = 1;
      renderTable();
    });
  });
}

/* ============================================================
   DROPDOWNS
   ============================================================ */
function initDropdown(btnId, menuId, labelId, onSelect) {
  const btn  = document.getElementById(btnId);
  const menu = document.getElementById(menuId);
  const label = document.getElementById(labelId);

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = menu.classList.contains('open');
    closeAllDropdowns();
    if (!isOpen) {
      menu.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
    }
  });

  menu.querySelectorAll('.dropdown-item').forEach(item => {
    item.addEventListener('click', () => {
      menu.querySelectorAll('.dropdown-item').forEach(i => i.classList.remove('dropdown-item--selected'));
      item.classList.add('dropdown-item--selected');
      const value = item.dataset.value;
      const text  = item.textContent.trim();
      label.textContent = value === 'all' ? btn.dataset.placeholder || text : text;
      onSelect(value);
      closeAllDropdowns();
      state.page = 1;
      renderTable();
    });
  });
}

function closeAllDropdowns() {
  document.querySelectorAll('.dropdown-menu').forEach(m => m.classList.remove('open'));
  document.querySelectorAll('.dropdown-btn').forEach(b => b.setAttribute('aria-expanded', 'false'));
}

document.addEventListener('click', closeAllDropdowns);

/* ============================================================
   COLUMN SORT (table headers)
   ============================================================ */
function initColumnSort() {
  const sorts = [
    { id: 'sort-title',      col: 'title' },
    { id: 'sort-users',      col: 'users' },
    { id: 'sort-clicks',     col: 'clicks' },
    { id: 'sort-conversion', col: 'conversion' },
  ];

  sorts.forEach(({ id, col }) => {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.addEventListener('click', () => {
      if (state.sortCol === col) {
        state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
      } else {
        state.sortCol = col;
        state.sortDir = 'asc';
        state.sortBy  = 'default';
      }
      // Update visual indicator
      document.querySelectorAll('.th-btn').forEach(b => {
        b.classList.remove('sorted');
        b.querySelector('.sort-icon').textContent = '↕';
      });
      btn.classList.add('sorted');
      btn.querySelector('.sort-icon').textContent = state.sortDir === 'asc' ? '↑' : '↓';
      state.page = 1;
      renderTable();
    });
  });
}

/* ============================================================
   CLEAR FILTERS
   ============================================================ */
document.getElementById('btn-clear-filters').addEventListener('click', () => {
  state.filterStatus  = 'all';
  state.filterChannel = 'all';
  state.sortBy        = 'default';
  state.sortCol       = null;
  state.sortDir       = 'asc';
  state.page          = 1;

  document.querySelectorAll('.chip').forEach(c => c.classList.remove('chip--active'));
  document.getElementById('chip-all').classList.add('chip--active');

  document.querySelectorAll('.th-btn').forEach(b => {
    b.classList.remove('sorted');
    b.querySelector('.sort-icon').textContent = '↕';
  });

  document.getElementById('dropdown-channel-label').textContent = 'Channel';
  document.getElementById('dropdown-sort-label').textContent    = 'Sort by';

  renderTable();
});

/* ============================================================
   EXPORT BUTTON (demo)
   ============================================================ */
document.getElementById('btn-export').addEventListener('click', () => {
  const filtered = getFiltered();
  const headers  = ['Title', 'Channel', 'Status', 'Users', 'Clicks', 'Conversion'];
  const rows = filtered.map(r => [
    r.title, r.channel, r.status, r.users, r.clicks, r.conversion + '%'
  ]);
  const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'campaigns.csv';
  a.click();
});

/* ============================================================
   DATE: update title
   ============================================================ */
document.getElementById('date-from').addEventListener('change', () => { state.page = 1; renderTable(); });
document.getElementById('date-to').addEventListener('change', () => { state.page = 1; renderTable(); });

/* ============================================================
   NAV: active link
   ============================================================ */
document.querySelectorAll('.nav-item').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelectorAll('.nav-item').forEach(l => l.classList.remove('active'));
    link.classList.add('active');
  });
});

/* ============================================================
   UTILS
   ============================================================ */
function capitalise(s) { return s ? s[0].toUpperCase() + s.slice(1) : ''; }

/* ============================================================
   INIT
   ============================================================ */
initChips();
initColumnSort();

initDropdown('dropdown-channel', 'dropdown-channel-menu', 'dropdown-channel-label', (val) => {
  state.filterChannel = val;
});

initDropdown('dropdown-sort', 'dropdown-sort-menu', 'dropdown-sort-label', (val) => {
  state.sortBy  = val;
  state.sortCol = null;
  document.querySelectorAll('.th-btn').forEach(b => {
    b.classList.remove('sorted');
    b.querySelector('.sort-icon').textContent = '↕';
  });
});

renderTable();
