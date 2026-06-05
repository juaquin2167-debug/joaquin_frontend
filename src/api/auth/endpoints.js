import { API_URL } from "../config.js";
import { postJson } from "../http.js";


export async function loginUser(username, password) {
  const formData = new FormData();
  formData.append("username", username);
  formData.append("password", password);

  const res = await fetch(`${API_URL}/login`, {
    method: "POST",
    body: formData,
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.detail || "Error en login");
  }
  return data;
}


export function registerUser(payload) {
  return postJson("/register", payload);
}

