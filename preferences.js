(() => {
  try {
    const preferences = JSON.parse(localStorage.getItem('studentflow.preferences')) || {};
    const theme = preferences.theme || 'light';
    const dark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.style.setProperty('--primary', preferences.color || '#6736ce');
    document.documentElement.style.fontSize = preferences.size === 'small' ? '14px' : preferences.size === 'large' ? '18px' : '16px';
    document.documentElement.classList.toggle('sf-dark', dark);
    const style = document.createElement('style');
    style.textContent = `.sf-dark body{background:#111827;color:#f8fafc}.sf-dark .sidebar,.sf-dark .topbar,.sf-dark .brand-card,.sf-dark .panel,.sf-dark .stat-card,.sf-dark .form-card,.sf-dark .setting-card,.sf-dark .profile-card{background:#1f2937!important;border-color:#475569!important;color:#f8fafc}.sf-dark .nav-item,.sf-dark .page-header p,.sf-dark .stat-card span,.sf-dark .stat-card small,.sf-dark .task-row small,.sf-dark .event-meta,.sf-dark .card-heading p{color:#cbd5e1!important}.sf-dark .task-row,.sf-dark .event-row,.sf-dark .materia-item{background:#1f2937!important;border-color:#475569!important}.sf-dark input,.sf-dark select,.sf-dark textarea,.sf-dark .choice-grid button,.sf-dark .font-options button{background:#111827!important;color:#f8fafc!important;border-color:#64748b!important}.sf-dark .secondary-button{background:#334155!important;color:#f8fafc!important}`;
    document.head.append(style);
  } catch (_) {}
})();
