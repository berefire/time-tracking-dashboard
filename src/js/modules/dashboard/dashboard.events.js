import { updateTimeframe, retryDashboard } from "./dashboard.controller.js";

export function setupEvents() {
  const group = document.querySelector('.profile-card__time');
  if (!group) return;

  group.addEventListener("change", (e) => {
    const input = e.target;

    if (!input.matches('[type="radio"]')) return;

    updateTimeframe(input.value);
  });

   const retryBtn = document.querySelector(".dashboard-error__retry");
  retryBtn?.addEventListener("click", () => {
    retryBtn.disabled = true; // prevent double requests while retrying
    retryDashboard();
  });
}
