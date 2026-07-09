document.addEventListener("DOMContentLoaded", () => {
  const activeUser = JSON.parse(localStorage.getItem("activeUser"));
  
  // Resolve path prefixes depending on whether we are in a subdirectory (pages/) or root
  const isRoot = !window.location.pathname.includes("/pages/");
  const prefix = isRoot ? "./pages/" : "./";
  const assetsPrefix = isRoot ? "./assets/" : "../assets/";
  const rootPrefix = isRoot ? "./" : "../";

  // Sidebar Injection
  const sidebarContainer = document.getElementById("portal-sidebar");
  if (sidebarContainer) {
    sidebarContainer.className = "hidden lg:flex flex-col gap-4 py-6 h-[calc(100vh-64px)] w-72 fixed left-0 top-16 bg-surface-container-low/90 backdrop-blur-2xl border-r border-outline-variant/20 shadow-2xl z-40 overflow-y-auto custom-scrollbar";
    
    // Sidebar Navigation Items
    const navItems = [
      { name: "Home", file: "home.html", icon: "dashboard" },
      { name: "Executive Dashboard", file: "executive.html", icon: "monitoring" },
      { name: "Sales", file: "sales.html", icon: "payments" },
      { name: "Agent Monitoring", file: "agent-monitoring.html", icon: "support_agent" },
      { name: "Customers", file: "customers.html", icon: "group" },
      { name: "Inventory", file: "inventory.html", icon: "inventory_2" },
      { name: "Finance", file: "finance.html", icon: "account_balance_wallet" },
      { name: "Operations", file: "operations.html", icon: "emergency_home" },
      { name: "Analytics", file: "analytics.html", icon: "query_stats" },
      { name: "Reports", file: "reports.html", icon: "description" },
      { name: "Administration", file: "administration.html", icon: "admin_panel_settings" },
      { name: "Settings", file: "settings.html", icon: "settings" }
    ];

    let navHtml = `
      <div class="px-6 mb-4">
        <div class="flex items-center gap-3 mb-3">
          <div class="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20 overflow-hidden">
            <img src="${assetsPrefix}../logo.png" alt="City Medical Wholesalers" class="w-full h-full object-contain" />
          </div>
          <div>
            <p class="text-headline-sm text-sm font-bold text-on-surface">${activeUser.name}</p>
            <p class="text-label-sm text-[10px] text-on-surface-variant font-medium">${activeUser.role}</p>
          </div>
        </div>
        <div class="bg-surface-container-highest/20 p-2.5 rounded-lg border border-outline-variant/15 flex items-center justify-between">
          <span class="text-[10px] font-label-caps text-primary">Shift Active</span>
          <span class="text-[10px] text-on-surface-variant font-mono">${activeUser.shift}</span>
        </div>
      </div>
      <nav class="flex-1 flex flex-col gap-1 px-3">
    `;

    // Detect active page to highlight correct item
    const currentPage = window.location.pathname.split("/").pop() || "home.html";

    navItems.forEach(item => {
      const isActive = currentPage === item.file || (currentPage === "" && item.file === "home.html");
      const activeClass = isActive 
        ? "bg-primary-container/20 text-primary border-l-4 border-primary font-bold shadow-[inset_4px_0_0_0_rgba(91,184,245,0.5)]" 
        : "text-on-surface-variant hover:bg-surface-container-highest/50 hover:text-on-surface";
      
      navHtml += `
        <a class="flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 cursor-pointer active:scale-[0.98] ${activeClass}" href="${prefix}${item.file}">
          <span class="material-symbols-outlined text-[22px]">${item.icon}</span>
          <span class="text-label-caps text-xs tracking-wider font-semibold">${item.name}</span>
        </a>
      `;
    });

    navHtml += `
      </nav>
      <div class="px-3 pt-4 border-t border-outline-variant/15 flex flex-col gap-1">
        <a class="flex items-center gap-4 px-4 py-2.5 rounded-xl text-on-surface-variant hover:text-primary transition-colors text-xs font-semibold" href="${prefix}help.html">
          <span class="material-symbols-outlined text-[20px]">help</span>
          <span>Help & Support</span>
        </a>
        <a class="flex items-center gap-4 px-4 py-2.5 rounded-xl text-secondary hover:text-red-500 transition-colors text-xs font-semibold" href="${prefix}logout.html">
          <span class="material-symbols-outlined text-[20px]">logout</span>
          <span>Sign Out</span>
        </a>
      </div>
    `;

    sidebarContainer.innerHTML = navHtml;
  }

  // Header / Top Bar Injection
  const headerContainer = document.getElementById("portal-header");
  if (headerContainer) {
    headerContainer.className = "fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 h-16 bg-surface-container/70 backdrop-blur-xl border-b border-outline-variant/20 shadow-md";
    
    const isDark = document.documentElement.classList.contains("dark");
    const themeIcon = isDark ? "light_mode" : "dark_mode";

    headerContainer.innerHTML = `
      <div class="flex items-center gap-3">
        <button id="mobile-menu-btn" class="lg:hidden material-symbols-outlined text-on-surface-variant hover:text-primary mr-2">menu</button>
        <a class="flex items-center gap-3 cursor-pointer" href="${rootPrefix}index.html">
          <img src="${rootPrefix}logo.png" alt="City Medical Wholesalers" class="h-8 w-auto object-contain" />
          <h1 class="text-headline-md font-headline-md font-bold text-primary tracking-tight text-lg">City Medical Wholesalers</h1>
        </a>
      </div>

      <!-- Global Search -->
      <div class="hidden md:flex items-center bg-surface-container-highest/20 rounded-full px-4 py-1.5 border border-outline-variant/20 focus-within:border-primary/50 focus-within:ring-1 focus-within:ring-primary/20 transition-all">
        <span class="material-symbols-outlined text-outline text-[20px] mr-2">search</span>
        <input id="global-search-input" class="bg-transparent border-none focus:ring-0 text-xs w-64 placeholder:text-on-surface-variant/50 text-on-surface" placeholder="Search invoices, stocks, dispatch keys..." type="text"/>
      </div>

      <!-- Utility Actions -->
      <div class="flex items-center gap-4">
        <!-- Theme Switcher -->
        <button id="theme-toggle-btn" class="material-symbols-outlined text-on-surface-variant hover:text-primary hover:bg-surface-container-highest/40 p-2 rounded-full transition-all active:scale-95" title="Switch Theme">${themeIcon}</button>
        
        <!-- Alerts/Notifications -->
        <a href="${prefix}notifications.html" class="relative material-symbols-outlined text-on-surface-variant hover:text-primary hover:bg-surface-container-highest/40 p-2 rounded-full transition-all active:scale-95" title="Notification Center">
          notifications
          <span class="absolute top-1 right-1 w-2.5 h-2.5 bg-secondary rounded-full pulse-red"></span>
        </a>

        <!-- User Profile Avatar -->
        <a href="${prefix}profile.html" class="flex items-center gap-2 group cursor-pointer pl-2">
          <div class="w-9 h-9 rounded-full overflow-hidden border-2 border-primary/30 group-hover:border-primary/80 transition-all active:scale-95">
            <img class="w-full h-full object-cover" src="${activeUser.avatar}" alt="Profile Avatar" />
          </div>
        </a>
      </div>
    `;

    // Bind Event Listeners
    const themeBtn = document.getElementById("theme-toggle-btn");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        toggleTheme();
        themeBtn.textContent = document.documentElement.classList.contains("dark") ? "light_mode" : "dark_mode";
      });
    }

    // Mobile Navigation drawer creation
    const mobileBtn = document.getElementById("mobile-menu-btn");
    if (mobileBtn) {
      mobileBtn.addEventListener("click", () => {
        let mobileDrawer = document.getElementById("mobile-drawer");
        if (mobileDrawer) {
          mobileDrawer.classList.toggle("hidden");
        } else {
          // Build and mount dynamic mobile drawer
          mobileDrawer = document.createElement("div");
          mobileDrawer.id = "mobile-drawer";
          mobileDrawer.className = "fixed inset-0 top-16 z-40 bg-background/95 backdrop-blur-xl flex flex-col p-6 gap-6 overflow-y-auto lg:hidden";
          
          let drawerContent = `
            <div class="flex flex-col gap-2">
              <p class="text-xs font-label-caps text-on-surface-variant">NAVIGATION</p>
              <div class="grid grid-cols-2 gap-3">
          `;

          const navItems = [
            { name: "Home", file: "home.html", icon: "dashboard" },
            { name: "Executive", file: "executive.html", icon: "monitoring" },
            { name: "Sales", file: "sales.html", icon: "payments" },
            { name: "Agents", file: "agent-monitoring.html", icon: "support_agent" },
            { name: "Customers", file: "customers.html", icon: "group" },
            { name: "Inventory", file: "inventory.html", icon: "inventory_2" },
            { name: "Finance", file: "finance.html", icon: "account_balance_wallet" },
            { name: "Operations", file: "operations.html", icon: "emergency_home" },
            { name: "Analytics", file: "analytics.html", icon: "query_stats" },
            { name: "Reports", file: "reports.html", icon: "description" },
            { name: "Admin", file: "administration.html", icon: "admin_panel_settings" },
            { name: "Settings", file: "settings.html", icon: "settings" }
          ];

          navItems.forEach(item => {
            drawerContent += `
              <a class="flex items-center gap-3 p-3 rounded-lg bg-surface-container-high border border-outline-variant/10 text-on-surface hover:border-primary" href="${prefix}${item.file}">
                <span class="material-symbols-outlined text-primary text-[20px]">${item.icon}</span>
                <span class="text-xs font-semibold">${item.name}</span>
              </a>
            `;
          });

          drawerContent += `
              </div>
            </div>
            <div class="mt-auto border-t border-outline-variant/15 pt-4 flex flex-col gap-2">
              <a href="${prefix}profile.html" class="flex items-center gap-3 p-3 text-on-surface hover:text-primary">
                <span class="material-symbols-outlined text-[20px]">person</span>
                <span>User Profile</span>
              </a>
              <a href="${prefix}help.html" class="flex items-center gap-3 p-3 text-on-surface hover:text-primary">
                <span class="material-symbols-outlined text-[20px]">help</span>
                <span>Support Specification</span>
              </a>
              <a href="${prefix}logout.html" class="flex items-center gap-3 p-3 text-secondary hover:text-red-500 font-bold">
                <span class="material-symbols-outlined text-[20px]">logout</span>
                <span>Secure Terminate</span>
              </a>
            </div>
          `;

          mobileDrawer.innerHTML = drawerContent;
          document.body.appendChild(mobileDrawer);

          // Close drawer when any nav link is clicked
          mobileDrawer.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
              mobileDrawer.classList.add('hidden');
            });
          });
        }
      });
    }
  }
});
