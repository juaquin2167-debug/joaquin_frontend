const views = {
  login: document.getElementById("loginView"),
  register: document.getElementById("registerView"),
  app: document.getElementById("appView"),
};

const navButtons = {
  login: document.getElementById("navLogin"),
  register: document.getElementById("navRegister"),
  app: document.getElementById("navApp"),
};

const logoutBtn = document.getElementById("logoutBtn");

export function showView(name) {
  Object.values(views).forEach((v) => v.classList.remove("active"));
  views[name]?.classList.add("active");
  setActiveNav(name);
}

function setActiveNav(name) {
  Object.values(navButtons).forEach((btn) => btn.classList.remove("active"));
  if (navButtons[name]) navButtons[name].classList.add("active");
}

export function setNavState(isAuth) {
  navButtons.login.disabled = isAuth;
  navButtons.register.disabled = isAuth;
  navButtons.app.disabled = !isAuth;
  logoutBtn.style.display = isAuth ? "inline-flex" : "none";
}

export function onNavClicks({ onLogin, onRegister, onApp }) {
  navButtons.login.onclick = onLogin;
  navButtons.register.onclick = onRegister;
  navButtons.app.onclick = onApp;
}

export function onLogout(callback) {
  logoutBtn.onclick = callback;
}

export function setError(elementId, message) {
  const el = document.getElementById(elementId);
  if (el) el.textContent = message || "";
}

export function insertHistoryItem({ text, words, validation }) {
  const history = document.getElementById("history");
  if (
    history.children.length === 1 &&
    history.children[0].style.textAlign === "center"
  ) {
    history.innerHTML = "";
  }

  const item = document.createElement("div");
  item.className = "history-item";
  const time = new Date().toLocaleTimeString("es-CO", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const wordsHtml = words
    .map((w) => {
      const tagClass = w.has_video ? "" : "missing";
      const label = w.is_synonym && w.original_word
        ? `${w.word} (${w.original_word} 🔄)`
        : w.word;
      return `<span class="word-tag ${tagClass}">${label}</span>`;
    })
    .join("");

  const validationHtml = validation
    ? `<div class="validation-badge ${validation.valid ? "valid" : "invalid"}">
        ${validation.valid ? "✅" : "❌"} ${validation.message}
      </div>`
    : "";

  item.innerHTML = `
    <div class="time">${time}</div>
    <div class="text">${text}</div>
    ${validationHtml}
    <div class="words">${wordsHtml}</div>
  `;

  history.insertBefore(item, history.firstChild);
}
