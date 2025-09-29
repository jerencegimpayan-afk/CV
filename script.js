// portfolio button
function openPortfolio() {
  window.open('#projects', '_self');
}

// contact button
function hireMe() {
  window.location.href = 'mailto:gimpayanjerence@gmail.com?subject=Hire%20Me&body=Hi%20Jerence,';
}

// draggable badge (if used)
(function(){
  const badge = document.querySelector('.badge');
  if (!badge) return;
  let isDown=false, startX, startY;
  badge.addEventListener('pointerdown', e=>{
    isDown=true; startX=e.clientX; startY=e.clientY; badge.setPointerCapture(e.pointerId);
  });
  window.addEventListener('pointermove', e=>{
    if(!isDown) return;
    const dx=e.clientX-startX, dy=e.clientY-startY;
    badge.style.transform = `translate(${dx}px, ${dy}px)`;
  });
  window.addEventListener('pointerup', ()=>{
    if(!isDown) return;
    isDown=false;
    badge.style.transform='translate(0,0)';
  });
})();

// NAVBAR & TICKER COLOR SWITCH ON SCROLL
document.addEventListener('DOMContentLoaded', function () {
  const nav = document.querySelector('.nav');
  const aboutSection = document.getElementById('about');
  const skillsSection = document.getElementById('skills');
  const projectsSection = document.getElementById('projects');
  const ticker = document.querySelector('.ticker');

  function updateNavTheme() {
    if (!aboutSection || !skillsSection || !projectsSection || !nav) return;

    const scrollY = window.scrollY;
    const aboutTop = aboutSection.offsetTop;
    const skillsTop = skillsSection.offsetTop;
    const skillsBottom = skillsTop + skillsSection.offsetHeight;
    const projectsTop = projectsSection.offsetTop;
    const projectsBottom = projectsTop + projectsSection.offsetHeight;

    // Navbar: switch to light mode in About AND Projects sections
    // Navbar: switch to light mode ONLY in About AND Projects sections
if (
  (scrollY >= aboutTop - nav.offsetHeight && scrollY < skillsTop - nav.offsetHeight) ||
  (scrollY >= projectsTop - nav.offsetHeight && scrollY < projectsBottom - nav.offsetHeight)
) {
  nav.classList.add('light');
  nav.classList.remove('dark');
} else {
  // ✅ Keep navbar dark (blue/green) for Home, Skills, and Contact
  nav.classList.add('dark');
  nav.classList.remove('light');
}

    // Ticker: turn white ONLY inside Skills section
    if (ticker) {
      if (scrollY >= skillsTop - nav.offsetHeight && scrollY < skillsBottom - nav.offsetHeight) {
        ticker.classList.add('white');
      } else {
        ticker.classList.remove('white');
      }
    }
  }

  updateNavTheme();
  window.addEventListener('scroll', updateNavTheme, { passive: true });
  window.addEventListener('resize', updateNavTheme);
});

window.addEventListener("scroll", function() {
  const nav = document.querySelector(".nav");
  const contactSection = document.querySelector("#contact");
  const rect = contactSection.getBoundingClientRect();

  if (rect.top <= 100 && rect.bottom >= 100) {
    nav.classList.add("contact-active");
  } else {
    nav.classList.remove("contact-active");
  }
});
