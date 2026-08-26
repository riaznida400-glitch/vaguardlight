document.addEventListener('DOMContentLoaded', function () {
  var openBtn = document.getElementById('menuOpenBtn');
  var closeBtn = document.getElementById('menuCloseBtn');
  var mobileNav = document.getElementById('mobileNav');
  if (openBtn && closeBtn && mobileNav) {
    openBtn.addEventListener('click', function () {
      mobileNav.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
    closeBtn.addEventListener('click', function () {
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    });
    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileNav.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  var mSvcHead = document.getElementById('mSvcHead');
  var mSvcBody = document.getElementById('mSvcBody');
  if (mSvcHead && mSvcBody) {
    mSvcHead.addEventListener('click', function () {
      var isOpen = mSvcHead.classList.toggle('open');
      mSvcBody.style.maxHeight = isOpen ? mSvcBody.scrollHeight + 'px' : '0';
    });
  }

  // Desktop "Services" mega-menu: click-to-toggle so it works without hover
  // (hover alone doesn't work on touch/tablet, and many people don't discover hover menus)
  var navServicesItem = document.getElementById('navServicesItem');
  var navServicesLink = document.getElementById('navServicesLink');
  if (navServicesItem && navServicesLink) {
    navServicesLink.addEventListener('click', function (e) {
      // Only intercept on wide (desktop nav) layouts; mobile uses the off-canvas menu instead
      if (window.innerWidth > 980) {
        e.preventDefault();
        navServicesItem.classList.toggle('mega-open');
      }
    });
    document.addEventListener('click', function (e) {
      if (!navServicesItem.contains(e.target)) {
        navServicesItem.classList.remove('mega-open');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') navServicesItem.classList.remove('mega-open');
    });
  }

  var form = document.getElementById('quoteForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      alert('Form UI is ready — connect this to your mailer/backend (PHP mailer, Formspree, etc.) to actually receive quote requests.');
    });
  }

  var filterBtns = document.querySelectorAll('.g-filter button');
  var galleryItems = document.querySelectorAll('.g-item');
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var f = btn.getAttribute('data-filter');
      galleryItems.forEach(function (item) {
        if (f === 'all' || item.getAttribute('data-cat') === f) {
          item.style.display = '';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
});
