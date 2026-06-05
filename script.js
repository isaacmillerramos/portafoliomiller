const tabs = document.querySelectorAll(".tab");
const projects = document.querySelectorAll(".project");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(item => item.classList.remove("active"));
    projects.forEach(project => project.classList.remove("active"));

    tab.classList.add("active");
    document.getElementById(tab.dataset.target).classList.add("active");
  });
});

const animatedItems = document.querySelectorAll(
  ".tool, .brand-card, .branding-grid img, .post-grid img, .phone-grid img, .color-card"
);

animatedItems.forEach(item => {
  item.addEventListener("mousemove", e => {
    const rect = item.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    item.style.transform = `translateY(-8px) rotateX(${-y / 45}deg) rotateY(${x / 45}deg) scale(1.02)`;
  });

  item.addEventListener("mouseleave", () => {
    item.style.transform = "translateY(0) rotateX(0) rotateY(0) scale(1)";
  });
});