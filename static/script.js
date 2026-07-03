const API_BASE = window.location.origin;

const tabButtons = document.querySelectorAll(".tab-btn");
const panels = {
  login: document.getElementById("login-form"),
  register: document.getElementById("register-form"),
};

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => b.classList.remove("active"));
    Object.values(panels).forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    panels[btn.dataset.tab].classList.add("active");
    clearMessage();
  });
});

const messageEl = document.getElementById("message");
const sessionEl = document.getElementById("session");
const sessionEmailEl = document.getElementById("session-email");
const meResultEl = document.getElementById("me-result");

function showMessage(text, type) {
  messageEl.textContent = text;
  messageEl.className = type;
}

function clearMessage() {
  messageEl.textContent = "";
  messageEl.className = "";
}

function showSession(email) {
  sessionEmailEl.textContent = email;
  sessionEl.classList.remove("hidden");
}

function hideSession() {
  sessionEl.classList.add("hidden");
  meResultEl.textContent = "";
}

function saveToken(token) {
  localStorage.setItem("access_token", token);
}

function getToken() {
  return localStorage.getItem("access_token");
}

function clearToken() {
  localStorage.removeItem("access_token");
}

async function decodeEmailFromToken(token) {
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.sub;
  } catch {
    return null;
  }
}

document.getElementById("register-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const email = document.getElementById("register-email").value;
  const password = document.getElementById("register-password").value;

  const response = await fetch(`${API_BASE}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json();

  if (!response.ok) {
    showMessage(data.detail || "Registration failed", "error");
    return;
  }

  showMessage("Account created. You can log in now.", "success");
  document.querySelector('.tab-btn[data-tab="login"]').click();
});

document.getElementById("login-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const email = document.getElementById("login-email").value;
  const password = document.getElementById("login-password").value;

  const body = new URLSearchParams({ username: email, password });

  const response = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });

  const data = await response.json();

  if (!response.ok) {
    showMessage(data.detail || "Login failed", "error");
    return;
  }

  saveToken(data.access_token);
  clearMessage();
  showSession(email);
});

document.getElementById("fetch-me-btn").addEventListener("click", async () => {
  const token = getToken();
  const response = await fetch(`${API_BASE}/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await response.json();
  meResultEl.textContent = JSON.stringify(data, null, 2);
});

document.getElementById("logout-btn").addEventListener("click", () => {
  clearToken();
  hideSession();
});

window.addEventListener("DOMContentLoaded", async () => {
  const token = getToken();
  if (!token) return;
  const email = await decodeEmailFromToken(token);
  if (email) showSession(email);
});
