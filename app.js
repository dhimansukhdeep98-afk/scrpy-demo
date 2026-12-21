const phoneWrap = document.querySelector("#phoneWrap");
const settingsDialog = document.querySelector("#settingsDialog");
const toast = document.querySelector("#toast");
const deviceName = document.querySelector("#deviceName");
const deviceNameInput = document.querySelector("#deviceNameInput");
const resolution = document.querySelector("#resolution");
const resolutionSelect = document.querySelector("#resolutionSelect");

let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 1800);
}

document.querySelectorAll("[data-action]").forEach((button) => {
  button.addEventListener("click", () => {
    const action = button.dataset.action;
    if (action === "rotate") {
      phoneWrap.classList.toggle("rotated");
      showToast(phoneWrap.classList.contains("rotated") ? "Landscape view" : "Portrait view");
    } else {
      const labels = {
        "volume-up": "Volume up",
        "volume-down": "Volume down",
        power: "Power",
        home: "Home",
        back: "Back",
      };
      showToast(`${labels[action]} pressed`);
    }
  });
});

document.querySelector("#fullscreenButton").addEventListener("click", async () => {
  try {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen();
    } else {
      await document.exitFullscreen();
    }
  } catch {
    showToast("Fullscreen unavailable");
  }
});

document.querySelector("#settingsButton").addEventListener("click", () => {
  settingsDialog.showModal();
});

document.querySelector("#saveSettings").addEventListener("click", (event) => {
  event.preventDefault();
  const name = deviceNameInput.value.trim();
  if (name) {
    deviceName.textContent = name;
  }
  resolution.textContent = resolutionSelect.value;
  settingsDialog.close();
  showToast("Settings saved");
});

document.querySelectorAll(".app-icon").forEach((icon) => {
  icon.addEventListener("click", () => {
    showToast(`${icon.getAttribute("aria-label")} opened`);
  });
});