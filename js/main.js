// Rion Creates — Portfolio Scripts
// Active nav link highlighting on scroll
  (function () {
    const sections = document.querySelectorAll('section[id], header[id]');
    const navLinks = document.querySelectorAll('.nav-link-custom');

    function onScroll() {
      let current = '';
      sections.forEach((section) => {
        const top = section.offsetTop - 120;
        if (window.scrollY >= top) current = section.getAttribute('id');
      });
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  })();

  // Reveal-on-scroll animation
  (function () {
    const items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window) || items.length === 0) {
      items.forEach((el) => el.classList.add('in-view'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    items.forEach((el) => observer.observe(el));
  })();

  // Close mobile nav when a link is clicked (handled via data-bs-toggle already,
  // this is a fallback for browsers/edge cases)
  document.querySelectorAll('#mobileNav a').forEach((link) => {
    link.addEventListener('click', () => {
      const nav = document.getElementById('mobileNav');
      if (nav.classList.contains('show')) {
        bootstrap.Collapse.getOrCreateInstance(nav).hide();
      }
    });
  });

  // Filter portfolio projects by their data-project-filters values
  (function () {
    const filterGroup = document.querySelector('.project-filters');
    if (!filterGroup) return;

    const filterButtons = filterGroup.querySelectorAll('[data-project-filter]');
    const projects = document.querySelectorAll('#portfolio .project[data-project-filters]');
    const status = document.getElementById('project-filter-status');

    function updateProjectLayout() {
      let visibleIndex = 0;

      projects.forEach((project) => {
        if (project.hidden) {
          project.classList.remove('image-left', 'image-right');
          return;
        }

        project.classList.toggle('image-left', visibleIndex % 2 === 0);
        project.classList.toggle('image-right', visibleIndex % 2 === 1);
        visibleIndex += 1;
      });
    }

    updateProjectLayout();

    filterButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const filter = button.dataset.projectFilter;
        let visibleCount = 0;
        let lastVisibleProject = null;

        filterButtons.forEach((filterButton) => {
          filterButton.setAttribute('aria-pressed', String(filterButton === button));
        });

        projects.forEach((project) => {
          const matches = filter === 'all' || project.dataset.projectFilters.split(/\s+/).includes(filter);
          project.hidden = !matches;
          project.classList.remove('is-last-visible');
          if (matches) {
            visibleCount += 1;
            lastVisibleProject = project;
          }
        });

        updateProjectLayout();
        if (lastVisibleProject) lastVisibleProject.classList.add('is-last-visible');
        status.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? 'project' : 'projects'}.`;
      });
    });
  })();