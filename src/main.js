import { initAuth, logout, initPasswordToggles } from "./api/auth.js";
import { initApp, searchWords } from "./api/app.js";
import { onNavClicks, onLogout, setNavState, showView } from "./components/ui/ui.js";

function bootstrap() {
  initAuth({ onAuthenticated: () => showView("app") });
  initApp();
  initPasswordToggles();

  onNavClicks({
    onLogin: () => showView("login"),
    onRegister: () => showView("register"),
    onApp: () => showView("app"),
  });

  onLogout(() => {
    logout();
    setNavState(false);
  });

  // Expose for inline button
  window.searchWords = searchWords;
}

document.addEventListener("DOMContentLoaded", bootstrap);
