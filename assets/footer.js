// Reusable footer component
function loadFooter() {
  const footerContainer = document.getElementById('footer-container');
  if (!footerContainer) return;

  const footerHTML = `
    <footer class="site">
      <div class="wrap">
        <p><a href="/">Home</a> · <a href="/blog/">Blog</a> · <a href="/beyond-code/">Beyond Code</a> · <a href="/referrals/">Referrals</a> · <a href="/contact/">Contact</a></p>
      </div>
    </footer>
  `;

  footerContainer.innerHTML = footerHTML;
}

// Load footer when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', loadFooter);
} else {
  loadFooter();
}
