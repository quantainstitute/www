document.addEventListener("DOMContentLoaded", () => {
  // Mobile navigation toggle
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      nav.classList.toggle("open");
    });
  }

  // Hero terminal tabs
  const termTabs = document.querySelectorAll(".term-tab");
  if (termTabs.length) {
    termTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        termTabs.forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        const target = tab.getAttribute("data-tab");
        document.querySelectorAll(".terminal-body").forEach((panel) => {
          panel.classList.toggle("hidden", panel.id !== `term-${target}`);
        });
      });
    });
  }

  // Publications area filter
  const filterButtons = document.querySelectorAll("#pub-filters .filter-btn");
  const pubItems = document.querySelectorAll("#pub-list .pub-item");
  if (filterButtons.length && pubItems.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const filter = btn.getAttribute("data-filter");
        pubItems.forEach((item) => {
          const area = item.getAttribute("data-area");
          item.style.display = (filter === "all" || area === filter) ? "block" : "none";
        });
      });
    });
  }

  // Copy-to-clipboard buttons
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const targetId = btn.getAttribute("data-copy-target");
      const target = document.getElementById(targetId);
      if (!target) return;
      try {
        await navigator.clipboard.writeText(target.textContent.trim());
        const original = btn.textContent;
        btn.textContent = "Copied";
        setTimeout(() => {
          btn.textContent = original;
        }, 1500);
      } catch (err) {
        console.error("Copy failed", err);
      }
    });
  });

  // Instant Search Modal (Cmd+K / Ctrl+K)
  const searchModal = document.getElementById("search-modal");
  const searchInput = document.getElementById("search-input");
  const searchResults = document.getElementById("search-results");
  let searchIndex = null;

  async function loadSearchIndex() {
    if (searchIndex) return searchIndex;
    try {
      const res = await fetch(window.SITE_SEARCH_URL || "/search.json");
      searchIndex = await res.json();
    } catch (e) {
      searchIndex = [];
    }
    return searchIndex;
  }

  function renderResults(items) {
    if (!searchResults) return;
    if (!items.length) {
      searchResults.innerHTML = '<div class="search-empty">No matching entries found.</div>';
      return;
    }
    searchResults.innerHTML = items
      .map(
        (item) => `
        <a href="${item.url}" class="search-result-item">
          <div class="search-result-top">
            <span class="search-result-title">${item.title}</span>
            <span class="badge badge-blue">${item.type}</span>
          </div>
          <div class="search-result-desc">${item.description || ""}</div>
        </a>`
      )
      .join("");
  }

  async function openSearch() {
    if (!searchModal) return;
    searchModal.classList.add("open");
    searchModal.setAttribute("aria-hidden", "false");
    const data = await loadSearchIndex();
    renderResults(data);
    if (searchInput) {
      searchInput.value = "";
      searchInput.focus();
    }
  }

  function closeSearch() {
    if (!searchModal) return;
    searchModal.classList.remove("open");
    searchModal.setAttribute("aria-hidden", "true");
  }

  document.getElementById("open-search")?.addEventListener("click", openSearch);
  document.getElementById("hero-open-search")?.addEventListener("click", openSearch);
  document.getElementById("close-search")?.addEventListener("click", closeSearch);
  document.getElementById("search-backdrop")?.addEventListener("click", closeSearch);

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (searchModal?.classList.contains("open")) {
        closeSearch();
      } else {
        openSearch();
      }
    } else if (e.key === "Escape" && searchModal?.classList.contains("open")) {
      closeSearch();
    }
  });

  searchInput?.addEventListener("input", async (e) => {
    const q = e.target.value.trim().toLowerCase();
    const data = await loadSearchIndex();
    if (!q) {
      renderResults(data);
      return;
    }
    const filtered = data.filter(
      (item) =>
        (item.title && item.title.toLowerCase().includes(q)) ||
        (item.description && item.description.toLowerCase().includes(q)) ||
        (item.category && item.category.toLowerCase().includes(q))
    );
    renderResults(filtered);
  });

  // Live GitHub repository metadata hydration (progressive enhancement)
  document.querySelectorAll("[data-repo]").forEach(async (el) => {
    const slug = el.getAttribute("data-repo");
    if (!slug) return;
    try {
      const res = await fetch(`https://api.github.com/repos/${slug}`);
      if (!res.ok) return;
      const repo = await res.json();
      const langEl = el.querySelector('[data-field="language"]');
      const starsEl = el.querySelector('[data-field="stars"]');
      const updatedEl = el.querySelector('[data-field="updated"]');
      if (langEl && repo.language) langEl.textContent = repo.language;
      if (starsEl && typeof repo.stargazers_count === "number") starsEl.textContent = `Stars: ${repo.stargazers_count}`;
      if (updatedEl && repo.pushed_at) {
        const dt = new Date(repo.pushed_at);
        updatedEl.textContent = `Updated: ${dt.toISOString().slice(0, 10)}`;
      }
    } catch (e) {
      // Graceful fallback to static text
    }
  });
});
