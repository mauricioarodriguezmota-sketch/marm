// Smooth scroll — offsets for sticky nav height
document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
  anchor.addEventListener('click', function(e) {
    var targetId = this.getAttribute('href');
    var target = document.querySelector(targetId);
    if (!target) return;
    e.preventDefault();
    var navHeight = document.querySelector('.nav').offsetHeight;
    var targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;
    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  });
});

// Nav shadow appears after scrolling past hero label
var nav = document.querySelector('.nav');
window.addEventListener('scroll', function() {
  if (window.scrollY > 60) {
    nav.classList.add('nav--scrolled');
  } else {
    nav.classList.remove('nav--scrolled');
  }
});
