// Set Tailwind Configuration globally before Tailwind CDN parses it
window.tailwind = {
  darkMode: "class",
  theme: {
    extend: {
      spacing: {
        "container-padding": "2rem",
        "card-gap": "1.25rem",
        "gutter": "1.5rem"
      },
      colors: {
        background: "var(--color-background)",
        surface: "var(--color-surface)",
        "surface-container": "var(--color-surface-container)",
        "surface-container-low": "var(--color-surface-container-low)",
        "surface-container-high": "var(--color-surface-container-high)",
        "surface-container-highest": "var(--color-surface-container-highest)",
        "on-surface": "var(--color-on-surface)",
        "on-surface-variant": "var(--color-on-surface-variant)",
        primary: "var(--color-primary)",
        "primary-container": "var(--color-primary-container)",
        "on-primary-container": "var(--color-on-primary-container)",
        "primary-fixed": "var(--color-primary-fixed)",
        "primary-fixed-dim": "var(--color-primary-fixed-dim)",
        secondary: "var(--color-secondary)",
        "secondary-container": "var(--color-secondary-container)",
        "on-secondary-container": "var(--color-on-secondary-container)",
        tertiary: "var(--color-tertiary)",
        "tertiary-container": "var(--color-tertiary-container)",
        "on-tertiary-container": "var(--color-on-tertiary-container)",
        error: "var(--color-error)",
        "error-container": "var(--color-error-container)",
        outline: "var(--color-outline)",
        "outline-variant": "var(--color-outline-variant)"
      },
      fontFamily: {
        "headline-md": ["Plus Jakarta Sans"],
        "headline-sm": ["Plus Jakarta Sans"],
        serif: ["Instrument Serif", "serif"],
        "body-lg": ["Inter"],
        "body-md": ["Inter"],
        "label-caps": ["Inter"],
        "label-sm": ["Inter"],
        "metric-display": ["Plus Jakarta Sans"],
        "metric-lg": ["Plus Jakarta Sans"]
      }
    }
  }
};

// Handle Theme State Switcher
function initTheme() {
  const currentTheme = localStorage.getItem("theme") || "dark";
  if (currentTheme === "dark") {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
}

function toggleTheme() {
  const isDark = document.documentElement.classList.contains("dark");
  if (isDark) {
    document.documentElement.classList.remove("dark");
    localStorage.setItem("theme", "light");
  } else {
    document.documentElement.classList.add("dark");
    localStorage.setItem("theme", "dark");
  }
  // Optional callback for specific pages
  window.dispatchEvent(new Event("themechanged"));
}

// Session Check Utility
function checkAuth() {
  const isLoginPage = window.location.pathname.endsWith("login.html") || window.location.pathname.endsWith("loginpage.html") || window.location.pathname.endsWith("index.html");
  const isLogoutPage = window.location.pathname.endsWith("logout.html");
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  if (!isLoggedIn && !isLoginPage && !isLogoutPage) {
    // Determine path prefix
    const pathPrefix = window.location.pathname.includes("/pages/") ? "../" : "./";
    window.location.href = pathPrefix + "login.html";
  }
}

// Set default logged in user if not configured
if (!localStorage.getItem("activeUser")) {
  localStorage.setItem("activeUser", JSON.stringify({
    name: "Sibusiso Mokoena",
    role: "Chief Dispatch Lead",
    shift: "06:00 - 14:00",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBQvMZeTnsreRsJNpR0XjUMSvcmq6LxEViLwPVbbyopwjf2PtTZqq6v-htVTyrCaf8JREe0aoew_8v1WmhXA-RtqiXU2HPg0Ufx9A7KypgfXP1VSZDmnfh59mtqbwOMPF4NQGpwNGePDvrGDYuJ5JYWSmHPCaFPjFn3tVxByzrDlFddInPZdxhA5REaYMoycJtfJjPnnj13pKVOtjs1IqUp-MNBrC_j2IqlmnQPjnK8UJnpkMmMOQMGJRfJ23HKdf0Y6NWt9qUuWyw"
  }));
}

// Execute checks immediately
initTheme();
checkAuth();
