// Efek scroll job-card
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".job-card");

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
        
          setTimeout(() => {
            entry.target.classList.add("show");
          }, index * 150);

          obs.unobserve(entry.target); 
        }
      });
    },
    { threshold: 0.2 }
  );

  cards.forEach((card) => observer.observe(card));
});
