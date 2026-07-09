document.addEventListener("DOMContentLoaded", () => {
  // Glow effect on glass-cards
  initGlowEffect();

  // Active call timers
  initActiveCallTimers();

  // Simulating live stock updates on inventory bar meters
  initLiveStockSimulator();

  // Handle graph selector tabs
  initGraphSelectors();

  // Setup search filter callbacks for tables
  initTableSearchFilters();
});

// Proximity mouse glow handler
function initGlowEffect() {
  document.addEventListener("mousemove", (e) => {
    const cards = document.querySelectorAll(".glass-card");
    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
    });
  });
}

// Simulated active caller timers
function initActiveCallTimers() {
  setInterval(() => {
    document.querySelectorAll(".active-timer").forEach((timer) => {
      const parts = timer.textContent.split(":");
      if (parts.length === 2) {
        let mins = parseInt(parts[0], 10);
        let secs = parseInt(parts[1], 10);

        secs++;
        if (secs >= 60) {
          secs = 0;
          mins++;
        }

        timer.textContent = `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
      }
    });
  }, 1000);
}

// Simulates real-time stock fluctuations in the clinical warehouse
function initLiveStockSimulator() {
  setInterval(() => {
    const stockBars = document.querySelectorAll(".stock-bar");
    stockBars.forEach((bar) => {
      const currentWidth = parseFloat(bar.style.width) || 50;
      const variance = (Math.random() - 0.5) * 2; // -1% to +1% change
      const nextWidth = Math.min(100, Math.max(5, currentWidth + variance));
      bar.style.width = nextWidth.toFixed(1) + "%";

      // Dynamically update text badge percentages if they exist adjacent to the bar
      const label = bar.parentElement.previousElementSibling;
      if (label && label.children.length === 2) {
        label.children[1].textContent = Math.round(nextWidth) + "%";
      }
    });
  }, 4000);
}

// Updates SVG charts programmatically when selecting timeframe buttons
function initGraphSelectors() {
  const selectors = document.querySelectorAll(".time-selector button");
  selectors.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Toggle active states
      selectors.forEach((b) => {
        b.className = "px-6 py-2 rounded-lg font-label-caps text-[12px] text-on-surface-variant hover:text-primary transition-colors";
      });
      btn.className = "px-6 py-2 rounded-lg font-label-caps text-[12px] bg-primary text-on-primary shadow-lg transition-all";

      // Randomize heights of mock bar charts to simulate load change
      const mockBars = document.querySelectorAll(".mock-chart-bar");
      mockBars.forEach((bar) => {
        const height = Math.floor(Math.random() * 85) + 15;
        bar.style.height = height + "%";
        // Update label text if present inside
        const tooltip = bar.querySelector(".bar-tooltip");
        if (tooltip) {
          tooltip.textContent = `Vol - ${Math.round(height * 1.5)}`;
        }
      });

      // Animate line graph paths dynamically
      const lineCharts = document.querySelectorAll(".animated-line-path");
      lineCharts.forEach((path) => {
        // Simple mock path transformation
        const d = path.getAttribute("d");
        if (d) {
          // Regenerate segment coordinates slightly
          const coords = d.split(" ").map(item => {
            if (item.includes(",")) {
              let parts = item.split(",");
              let x = parseFloat(parts[0]);
              let y = parseFloat(parts[1]);
              if (!isNaN(y)) {
                y = y + (Math.random() - 0.5) * 30; // alter height slightly
                y = Math.min(260, Math.max(30, y));
              }
              return `${x},${y}`;
            }
            return item;
          }).join(" ");
          path.setAttribute("d", coords);
        }
      });
    });
  });
}

// Implements localized table filters
function initTableSearchFilters() {
  const searchInput = document.getElementById("portal-search-trigger");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const query = e.target.value.toLowerCase();
      const rows = document.querySelectorAll("tbody tr");
      rows.forEach((row) => {
        const text = row.textContent.toLowerCase();
        if (text.includes(query)) {
          row.style.display = "";
        } else {
          row.style.display = "none";
        }
      });
    });
  }
}
