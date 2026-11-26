(function () {
  "use strict";

  const PANEL_ID = "three-d-cuboid-chill";
  const STORAGE_KEY = "3dcuboidchill-settings";
  if (document.getElementById(PANEL_ID)) return;

  const settings = { brightness: 100 };
  const panel = document.createElement("aside");
  panel.id = PANEL_ID;
  panel.innerHTML = `
    <div class="dcc-header">
      <strong>3DCuboidChill</strong>
      <div class="dcc-header-actions">
        <button type="button" class="dcc-collapse" aria-label="Thu gọn">−</button>
      </div>
    </div>
    <div class="dcc-body">
      <label class="dcc-label" for="dcc-brightness">Point cloud brightness</label>
      <div class="dcc-range-row">
        <input id="dcc-brightness" type="range" min="100" max="300" step="1" value="100" />
        <output id="dcc-brightness-value">100%</output>
      </div>
    </div>
  `;
  panel.classList.add("dcc-pending");
  document.body.appendChild(panel);

  const brightnessInput = panel.querySelector("#dcc-brightness");
  const brightnessValue = panel.querySelector("#dcc-brightness-value");
  const collapseButton = panel.querySelector(".dcc-collapse");

  function saveSettings() {
    chrome.storage.local.set({ [STORAGE_KEY]: settings });
  }

  function findPointCloudCanvas() {
    const canvases = [...document.querySelectorAll("canvas")].filter((canvas) => {
      const excluded = canvas.closest(".cvat-context-image-wrapper, .cvat-canvas3d-fullsize");
      return !excluded && canvas.closest(".cvat-canvas-container");
    });
    return canvases
      .filter((canvas) => canvas.width > 300 && canvas.height > 200)
      .sort((a, b) => b.width * b.height - a.width * a.height)[0] || null;
  }

  function applyPointCloudDisplay() {
    const canvas = findPointCloudCanvas();
    if (canvas) {
      canvas.dataset.dccBrightness = String(settings.brightness);
      canvas.style.filter = `brightness(${settings.brightness}%)`;
    }
    brightnessValue.textContent = `${settings.brightness}%`;
  }

  function findAppearanceMount() {
    const candidates = [...document.querySelectorAll(
      "button, [role=button], [class*=ant-collapse-header], [class*=panel-header]",
    )];
    const appearanceButton = candidates.find(
      (element) => element.textContent.trim().endsWith("Appearance"),
    );
    if (!appearanceButton) return null;
    const header = appearanceButton.closest(
      "[class*=collapse-header], [class*=panel-header], [role=button]",
    ) || appearanceButton;
    const item = header.closest(
      "li, [class*=collapse-item], [class*=panel-item], [class*=collapse]",
    );
    return item?.querySelector(
      "[role=region], [class*=collapse-content-box], [class*=collapse-content], [class*=panel-content]",
    ) || header.parentElement;
  }

  function mountInAppearance() {
    const mount = findAppearanceMount();
    if (!mount) return;
    if (panel.parentElement !== mount) mount.appendChild(panel);
    panel.classList.remove("dcc-pending");
    panel.classList.add("dcc-embedded");
  }

  brightnessInput.addEventListener("input", () => {
    settings.brightness = Number(brightnessInput.value);
    applyPointCloudDisplay();
    saveSettings();
  });

  collapseButton.addEventListener("click", () => {
    const collapsed = panel.classList.toggle("dcc-collapsed");
    collapseButton.textContent = collapsed ? "+" : "−";
    collapseButton.setAttribute("aria-label", collapsed ? "Mở rộng" : "Thu gọn");
  });

  chrome.storage.local.get(STORAGE_KEY, (stored) => {
    const saved = stored[STORAGE_KEY] || {};
    settings.brightness = Math.min(300, Math.max(100, Number(saved.brightness) || 100));
    brightnessInput.value = String(settings.brightness);
    applyPointCloudDisplay();
  });

  mountInAppearance();
  window.setInterval(() => {
    mountInAppearance();
    applyPointCloudDisplay();
  }, 500);
})();
