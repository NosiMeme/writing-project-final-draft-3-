document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("nav");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.textContent = isOpen ? "Close ✕" : "Menu ☰";
    });
  }

  const planButton = document.getElementById("make-plan");
  if (planButton) {
    planButton.addEventListener("click", () => {
      const task = document.getElementById("task").value.trim();
      const step = document.getElementById("step").value.trim();
      const result = document.getElementById("plan-result");

      result.style.display = "block";
      if (!task || !step) {
        result.textContent = "Fill in both boxes so you can make your plan.";
        return;
      }

      result.innerHTML = `<strong>Your first step</strong><p>Task: ${safeText(task)}</p><p>Start with: ${safeText(step)}</p><p>Try working on it for 10 minutes. You can take it one step at a time.</p>`;
    });
  }
});

function safeText(text) {
  return text.replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  }[character]));
}
