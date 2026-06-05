import { API_URL } from "./config.js";


export function getToken() {
  return localStorage.getItem("lsc_token");
}


export function setToken(token) {
  localStorage.setItem("lsc_token", token);
}


export function clearToken() {
  localStorage.removeItem("lsc_token");
}


export function getAuthHeaders() {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}


export async function request(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      ...getAuthHeaders(),
      ...options.headers,
    },
  });
  if (!res.ok) {
    let detail = `Error ${res.status}`;
    try {
      const data = await res.json();
      detail = data.detail || detail;
    } catch (error) {
      // Keep the HTTP status message when the response is not JSON.
    }
    if (res.status === 401) {
      clearToken();
      window.dispatchEvent(new CustomEvent("auth:unauthorized"));
    }
    throw new Error(detail);
  }
  return res;
}


export async function getJson(path) {
  const res = await request(path);
  return res.json();
}


export async function postJson(path, body, options = {}) {
  const res = await request(path, {
    ...options,
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    body: JSON.stringify(body),
  });
  return res.json();
}
