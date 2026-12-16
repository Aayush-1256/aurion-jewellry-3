// Progressive enhancement only: footer year and reveal-on-scroll.
// Without JS nothing is ever hidden. With JS, only elements that start below the
// first screen are held back, so tall windows and screenshots never show blank areas.
document.getElementById("year").textContent = new Date().getFullYear();
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.remove("pending");
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".reveal").forEach((el) => {
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.classList.add("pending");
    observer.observe(el);
  });
  document.documentElement.classList.add("js");
}
