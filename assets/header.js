// Reusable header component
function loadHeader() {
  const headerContainer = document.getElementById('header-container');
  if (!headerContainer) return;

  // Get current page path to set active state
  const currentPath = window.location.pathname;

  // Simple path detection
  const isBlog = currentPath.includes('/blog');
  const isBeyondCode = currentPath.includes('beyond-code.html');
  const isReferrals = currentPath.includes('referrals.html');
  const isHome = currentPath === '/' || currentPath === '/index.html' || (currentPath.endsWith('index.html') && !isBlog);

  const headerHTML = `
    <header class="site">
      <div class="wrap">
        <a class="brand" href="/">Saurabh<i>.</i>Kumar</a>
        <nav aria-label="Main">
          <a href="/" ${isHome ? 'aria-current="page"' : ''}>About</a>
          <a href="/#industry">Industry</a>
          <a href="/#skills">Skills</a>
          <a href="/#badges">Certifications</a>
          <a href="/blog/" ${isBlog ? 'aria-current="page"' : ''}>Blog</a>
          <a href="/beyond-code.html" ${isBeyondCode ? 'aria-current="page"' : ''}>Beyond Code</a>
          <a href="/referrals.html" ${isReferrals ? 'aria-current="page"' : ''}>Referrals</a>
          <a href="/#contact">Contact</a>
        </nav>
      </div>
    </header>
  `;

  headerContainer.innerHTML = headerHTML;
}

// Load header when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', loadHeader);
} else {
  loadHeader();
}
