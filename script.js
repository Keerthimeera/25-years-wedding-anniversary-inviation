document.addEventListener("DOMContentLoaded", () => {

  // ---------- Helper: Animate elements on scroll ----------
  const observeElements = (selector, threshold = 0.3, className = "visible") => {
    const elements = document.querySelectorAll(selector);
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          entry.target.classList.add(className);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold });
    elements.forEach(el => observer.observe(el));
  };

  // Animate sections, titles, text, media, dividers
  observeElements(".invitation-section, .invitation-title, .invitation-subtitle, .invitation-text, .invitation-media, .divider-image-row");

  // Animate photo circles
  const circles = document.querySelectorAll(".photo-circle");
  circles.forEach(c => {
    const obs = new IntersectionObserver((entries, o) => {
      if(entries[0].isIntersecting){ 
        c.classList.add("animate-on-scroll"); 
        o.unobserve(c); 
      }
    }, { threshold: 0.3 });
    obs.observe(c);
  });

  // Animate timeline path
  const pathSvg = document.querySelector(".timeline-path-svg");
  const path = document.querySelector(".animated-path");
  if(path){
    const length = path.getTotalLength();
    path.style.strokeDasharray = length;
    path.style.strokeDashoffset = length;
    if(pathSvg){
      const obsPath = new IntersectionObserver((entries, o) => {
        if(entries[0].isIntersecting){ 
          path.style.strokeDashoffset = 0; 
          o.unobserve(pathSvg); 
        }
      }, { threshold: 0.3 });
      obsPath.observe(pathSvg);
    }
  }

  // Animate years
  observeElements(".year", 0.3, "animate-on-scroll");

  // Animate all scroll-animate elements
  observeElements(".scroll-animate");

  // Animate venue section
  observeElements(".venue-section, .venue-divider-row, .invitation-divider, .invitation-divide, .venue-info-row, .btn-get-directions, .venue-image-column img");

  // Animate footer
  observeElements(".small-footer", 0.1);

  // ---------- Countdown Timer ----------
  const updateCountdown = () => {
    const target = new Date("Nov 30, 2025 09:00:00").getTime();
    const now = new Date().getTime();
    const diff = target - now;

    const boxes = document.querySelectorAll(".time-num");

    if(diff <= 0){ 
      boxes.forEach(b => b.innerText="0"); 
      return; 
    }

    const days = Math.floor(diff / (1000*60*60*24));
    const hours = Math.floor((diff % (1000*60*60*24)) / (1000*60*60));
    const minutes = Math.floor((diff % (1000*60*60)) / (1000*60));
    const seconds = Math.floor((diff % (1000*60)) / 1000);

    boxes[0].innerText = days;
    boxes[1].innerText = String(hours).padStart(2,"0");
    boxes[2].innerText = String(minutes).padStart(2,"0");
    boxes[3].innerText = String(seconds).padStart(2,"0");
  };

  updateCountdown();
  setInterval(updateCountdown, 1000);

});
