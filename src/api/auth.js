import { setError, setNavState, showView } from "../components/ui/ui.js";
import { loginUser, registerUser } from "./auth/endpoints.js";
import { clearToken, getAuthHeaders, getToken, setToken } from "./http.js";


const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

export { getAuthHeaders, getToken };


export function initAuth({ onAuthenticated }) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    await handleLogin(onAuthenticated);
  });

  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    await handleRegister();
  });

  if (getToken()) {
    setNavState(true);
    showView("app");
  } else {
    setNavState(false);
    showView("login");
  }

  window.addEventListener("auth:unauthorized", () => {
    setNavState(false);
    showView("login");
    setError("loginError", "Tu sesion expiro. Inicia sesion de nuevo.");
  });
}


export function logout() {
  clearToken();
  setNavState(false);
  showView("login");
}


async function handleLogin(onAuthenticated) {
  setError("loginError", "");
  const username = document.getElementById("loginUsername").value.trim();
  const password = document.getElementById("loginPassword").value.trim();
  if (!username || !password) return;

  try {
    const data = await loginUser(username, password);
    setToken(data.access_token);
    setNavState(true);
    showView("app");
    clearLoginFields();
    onAuthenticated?.();
  } catch (err) {
    setError("loginError", err.message || "No se pudo conectar al servidor");
  }
}


async function handleRegister() {
  setError("registerError", "");
  const username = document.getElementById("registerUsername").value.trim();
  const email = document.getElementById("registerEmail").value.trim();
  const password = document.getElementById("registerPassword").value.trim();
  if (!username || !password) return;

  try {
    await registerUser({ username, email: email || null, password });
    setError("registerError", "Usuario creado. Ahora puedes iniciar sesion.");
    clearRegisterFields();
    showView("login");
  } catch (err) {
    setError("registerError", err.message || "No se pudo conectar al servidor");
  }
}


function clearLoginFields() {
  document.getElementById("loginUsername").value = "";
  document.getElementById("loginPassword").value = "";
}


function clearRegisterFields() {
  document.getElementById("registerUsername").value = "";
  document.getElementById("registerEmail").value = "";
  document.getElementById("registerPassword").value = "";
}


export function initPasswordToggles() {
  document.querySelectorAll(".toggle-pass").forEach((btn) => {
    const targetId = btn.getAttribute("data-target");
    const input = document.getElementById(targetId);
    if (!input) return;
    btn.addEventListener("click", () => {
      const showing = input.type === "text";
      input.type = showing ? "password" : "text";
      btn.textContent = showing ? "Mostrar" : "Ocultar";
    });
  });
}
