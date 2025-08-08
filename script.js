document.addEventListener('DOMContentLoaded', function () {
  const hamburger = document.getElementById('hamburger');
  const navList = document.getElementById('navList');
  const navLinks = document.querySelectorAll('.nav-link');

  hamburger.addEventListener('click', function () {
    // This toggles the 'active' class, which triggers the CSS rotation animation
    hamburger.classList.toggle('active');
    navList.classList.toggle('active');
    
    const isExpanded = navList.classList.contains('active');
    hamburger.setAttribute('aria-expanded', isExpanded);
  });

  navLinks.forEach(link => {
    link.addEventListener('click', function () {
      hamburger.classList.remove('active');
      navList.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('click', function (event) {
    if (!hamburger.contains(event.target) && !navList.contains(event.target)) {
      hamburger.classList.remove('active');
      navList.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });
});
