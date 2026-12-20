(function () {
      const hero = document.getElementById('hero');
      const parallaxLayers = document.querySelectorAll('.parallax-layer');
      const catWrapper = document.getElementById('catWrapper');
      const kamBadge = document.getElementById('kamBadge');
      const catLinks = document.querySelectorAll('.cat-link');

      let isPaused = false;
      let catPosition = 47; // percentage across screen
      let catDirection = 1; // 1 = right, -1 = left

      // Subtle mouse parallax on desktop for mushrooms & snails
      hero.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;

        parallaxLayers.forEach((layer) => {
          const speed = parseFloat(layer.getAttribute('data-speed')) || 0.02;
          const offsetX = x * speed * 900;
          const offsetY = y * speed * 350;
          layer.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0)`;
        });
      });

      // Reset parallax when mouse leaves
      hero.addEventListener('mouseleave', () => {
        parallaxLayers.forEach((layer) => {
          layer.style.transform = 'translate3d(0, 0, 0)';
        });
      });

      // Toggle walking animation when clicking the cat or the • KAM badge
      function toggleCatWalk() {
        isPaused = !isPaused;
        catWrapper.classList.toggle('paused', isPaused);
      }

      catWrapper.addEventListener('click', toggleCatWalk);
      kamBadge.addEventListener('click', toggleCatWalk);

      // Smooth active state for bottom category links
      catLinks.forEach((link) => {
        link.addEventListener('click', (e) => {
          e.preventDefault();
          catLinks.forEach((l) => l.classList.remove('active'));
          link.classList.add('active');

          // Move the cat gently toward the clicked category area
          const catType = link.getAttribute('data-cat');
          const positions = {
            'background': 26,
            'game-art': 40,
            'animation': 54,
            'character-design': 68
          };
          const target = positions[catType] ?? 47;
          const svg = catWrapper.querySelector('svg');

          if (target < catPosition) {
            svg.style.transform = 'scaleX(-1)';
          } else {
            svg.style.transform = 'scaleX(1)';
          }

          catPosition = target;
          catWrapper.style.left = `${target}%`;
        });
      });
    })();