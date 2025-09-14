
// --- Smooth Scroll untuk link internal ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

const faders = document.querySelectorAll(
  ".job-card, .category-card, .passion-section, .cv-section, .stats-section"
);

const appearOptions = {
  threshold: 0.2,
  rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver(function(
  entries, 
  observer
) {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("appear");
    observer.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach(fader => {
  appearOnScroll.observe(fader);
});


document.querySelectorAll(".view-more-btn, .passion-btn, .cv-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    window.location.href = "lowongan.html"; 
  });
});
