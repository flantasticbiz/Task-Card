(function () {
  "use strict";

  // ── Elements ──
  const card = document.getElementById("todoCard");
  const checkbox = document.getElementById("todoCompleteToggle");
  const statusBadge = document.getElementById("todoStatus");
  const timeRemainingEl = document.getElementById("todoTimeRemaining");
  const editBtn = document.querySelector('[data-testid="test-todo-edit-button"]');
  const deleteBtn = document.querySelector('[data-testid="test-todo-delete-button"]');

  // ── Due date (fixed) ──
  const DUE_DATE = new Date("2026-05-01T18:00:00Z");

  // ── Time-remaining logic ──
  function getTimeRemainingText() {
    const now = new Date();
    const diffMs = DUE_DATE - now;

    if (Math.abs(diffMs) < 60 * 1000) {
      return { text: "Due now!", overdue: false };
    }

    const absDiff = Math.abs(diffMs);
    const minutes = Math.floor(absDiff / (1000 * 60));
    const hours = Math.floor(absDiff / (1000 * 60 * 60));
    const days = Math.floor(absDiff / (1000 * 60 * 60 * 24));

    if (diffMs < 0) {
      // Overdue
      if (days >= 1) {
        return { text: "Overdue by " + days + " day" + (days !== 1 ? "s" : ""), overdue: true };
      }
      if (hours >= 1) {
        return { text: "Overdue by " + hours + " hour" + (hours !== 1 ? "s" : ""), overdue: true };
      }
      return { text: "Overdue by " + minutes + " minute" + (minutes !== 1 ? "s" : ""), overdue: true };
    }

    // Future
    if (days >= 2) {
      return { text: "Due in " + days + " days", overdue: false };
    }
    if (days === 1 || (hours >= 24)) {
      return { text: "Due tomorrow", overdue: false };
    }
    if (hours >= 1) {
      return { text: "Due in " + hours + " hour" + (hours !== 1 ? "s" : ""), overdue: false };
    }
    return { text: "Due in " + minutes + " minute" + (minutes !== 1 ? "s" : ""), overdue: false };
  }

  function updateTimeRemaining() {
    var result = getTimeRemainingText();
    timeRemainingEl.textContent = result.text;
    timeRemainingEl.classList.toggle("overdue", result.overdue);
  }

  // Initial render + interval
  updateTimeRemaining();
  setInterval(updateTimeRemaining, 30000);

  // ── Original status (before completion) ──
  var originalStatusText = statusBadge.textContent.trim();
  var originalStatusClass = "badge-status-in-progress";

  // ── Checkbox toggle ──
  checkbox.addEventListener("change", function () {
    if (checkbox.checked) {
      card.classList.add("completed");
      statusBadge.textContent = "Done";
      statusBadge.className = "badge badge-status-done";
      statusBadge.setAttribute("aria-label", "Status: Done");
    } else {
      card.classList.remove("completed");
      statusBadge.textContent = originalStatusText;
      statusBadge.className = "badge " + originalStatusClass;
      statusBadge.setAttribute("aria-label", "Status: " + originalStatusText);
    }
  });

  // ── Button actions ──
  editBtn.addEventListener("click", function () {
    console.log("edit clicked");
  });

  deleteBtn.addEventListener("click", function () {
    alert("Delete clicked");
  });
})();
