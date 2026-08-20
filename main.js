document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // HEADER SCROLL COMPACTNESS (LOGO SCALING)
  // ==========================================
  const header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  // ==========================================
  // MOBILE NAVIGATION DRAWER
  // ==========================================
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  const toggleMenu = () => {
    const isOpen = mobileDrawer.classList.contains('open');
    if (isOpen) {
      mobileDrawer.classList.remove('open');
      hamburgerBtn.classList.remove('active');
      hamburgerBtn.querySelectorAll('span').forEach((span) => {
        span.style.transform = 'none';
        span.style.opacity = '1';
      });
    } else {
      mobileDrawer.classList.add('open');
      hamburgerBtn.classList.add('active');
      const spans = hamburgerBtn.querySelectorAll('span');
      spans[0].style.transform = 'translateY(8px) rotate(45deg)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'translateY(-8px) rotate(-45deg)';
    }
  };

  hamburgerBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMenu();
  });

  // Close drawer on clicking outside or on mobile link clicks
  document.addEventListener('click', (e) => {
    if (mobileDrawer.classList.contains('open') && !mobileDrawer.contains(e.target) && e.target !== hamburgerBtn) {
      toggleMenu();
    }
  });

  const mobileNavLinks = mobileDrawer.querySelectorAll('.mobile-nav-link, .btn');
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileDrawer.classList.contains('open')) {
        toggleMenu();
      }
    });
  });

  // Close on ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileDrawer.classList.contains('open')) {
      toggleMenu();
    }
  });


  // ==========================================
  // INTERSECTION OBSERVER FOR BENGALURU STATS
  // ==========================================
  const stats = [
    { id: 'stat-branches', target: 2 },
    { id: 'stat-years', target: 5, suffix: '+' },
    { id: 'stat-sixone', target: 6, suffix: ':1 ratio' },
    { id: 'stat-boards', target: 5 },
    { id: 'stat-ratio', target: 12, suffix: ':1' }
  ];

  const animateStats = (element, targetValue, prefix = '', suffix = '') => {
    let current = 0;
    const duration = 1200; // Animation duration in ms
    const stepTime = Math.max(Math.floor(duration / targetValue), 40);
    
    const timer = setInterval(() => {
      current += 1;
      if (current >= targetValue) {
        element.textContent = `${prefix}${targetValue}${suffix}`;
        clearInterval(timer);
      } else {
        element.textContent = `${prefix}${current}${suffix}`;
      }
    }, stepTime);
  };

  const statsContainer = document.querySelector('.bengaluru-grid');
  if (statsContainer && 'IntersectionObserver' in window) {
    let animated = false;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !animated) {
          animated = true;
          stats.forEach(stat => {
            const el = document.getElementById(stat.id);
            if (el) {
              animateStats(el, stat.target, stat.prefix || '', stat.suffix || '');
            }
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    observer.observe(statsContainer);
  }


  // ==========================================
  // FORM HANDLERS & SIMULATED SUBMISSIONS
  // ==========================================
  const contactForm = document.getElementById('contactForm');
  const contactSuccess = document.getElementById('contactSuccess');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('contact-name').value;
      const parent = document.getElementById('contact-parent').value;
      const phone = document.getElementById('contact-phone').value;
      const grade = document.getElementById('contact-grade').value;
      const board = document.getElementById('contact-board').value;
      const notes = document.getElementById('contact-notes').value;

      // Simulate API submission
      contactForm.style.display = 'none';
      contactSuccess.style.display = 'block';
      contactSuccess.style.opacity = '0';

      setTimeout(() => {
        contactSuccess.style.transition = 'opacity var(--transition-speed)';
        contactSuccess.style.opacity = '1';
      }, 50);

      console.log('Tuition Demo Registration:', { name, parent, phone, grade, board, notes });
    });
  }

  // ==========================================
  // WEBGL LIQUID SCROLL EFFECT
  // ==========================================
  function initWebGL() {
    const canvas = document.getElementById('webgl-canvas');
    if (!canvas) return;
    const gl = canvas.getContext('webgl');
    if (!gl) return;

    const vsSource = `
      attribute vec2 position;
      void main() {
        gl_Position = vec4(position, 0.0, 1.0);
      }
    `;

    const fsSource = `
      precision mediump float;
      uniform float u_time;
      uniform float u_scroll;
      uniform vec2 u_resolution;

      float wave(vec2 uv, float speed, float frequency, float amplitude) {
        return sin(uv.x * frequency + u_time * speed + u_scroll * 0.003) * 
               cos(uv.y * frequency + u_time * speed * 0.8) * amplitude;
      }

      void main() {
        vec2 uv = gl_FragCoord.xy / u_resolution.xy;
        vec2 warpedUv = uv;
        warpedUv.x += wave(uv, 0.8, 6.0, 0.035) + wave(uv, 1.2, 12.0, 0.015);
        warpedUv.y += wave(uv, 0.6, 8.0, 0.025) + wave(uv, 1.0, 16.0, 0.01);
        
        vec3 blue = vec3(0.18, 0.435, 0.718); // #2e6fb7
        vec3 gold = vec3(0.85, 0.76, 0.55);  // #d9c28c
        vec3 bg = vec3(0.969, 0.969, 0.96);  // #f7f7f5
        
        float mix1 = sin(warpedUv.x * 2.5 + u_time * 0.15 + u_scroll * 0.001) * 0.5 + 0.5;
        float mix2 = cos(warpedUv.y * 3.5 - u_time * 0.1) * 0.5 + 0.5;
        
        vec3 color = mix(bg, mix(blue, gold, mix1), mix2 * 0.06);
        gl_FragColor = vec4(color, 1.0);
      }
    `;

    function createShader(gl, type, source) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error(gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    }

    const vertexShader = createShader(gl, gl.VERTEX_SHADER, vsSource);
    const fragmentShader = createShader(gl, gl.FRAGMENT_SHADER, fsSource);
    if (!vertexShader || !fragmentShader) return;

    const program = gl.createProgram();
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error(gl.getProgramInfoLog(program));
      return;
    }

    const vertices = new Float32Array([
      -1, -1,
       1, -1,
      -1,  1,
      -1,  1,
       1, -1,
       1,  1
    ]);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

    const positionLocation = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(positionLocation);
    gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

    gl.useProgram(program);

    const timeLocation = gl.getUniformLocation(program, "u_time");
    const scrollLocation = gl.getUniformLocation(program, "u_scroll");
    const resolutionLocation = gl.getUniformLocation(program, "u_resolution");

    let targetScroll = 0;
    let currentScroll = 0;

    window.addEventListener('scroll', () => {
      targetScroll = window.scrollY;
    });

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(resolutionLocation, canvas.width, canvas.height);
    }
    window.addEventListener('resize', resize);
    resize();

    function render(time) {
      currentScroll += (targetScroll - currentScroll) * 0.08;
      gl.uniform1f(timeLocation, time * 0.001);
      gl.uniform1f(scrollLocation, currentScroll);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      requestAnimationFrame(render);
    }
    requestAnimationFrame(render);
  }

  // Initialize WebGL Background Effect
  initWebGL();

  // ==========================================
  // ROTATING BACKGROUND LOGO ON SCROLL
  // ==========================================
  const scrollLogo = document.querySelector('.bg-scroll-logo');
  if (scrollLogo) {
    let logoTargetScroll = 0;
    let logoCurrentScroll = 0;
    
    window.addEventListener('scroll', () => {
      logoTargetScroll = window.scrollY;
    });
    
    function rotateLogo() {
      logoCurrentScroll += (logoTargetScroll - logoCurrentScroll) * 0.08;
      const rotation = logoCurrentScroll * 0.12;
      scrollLogo.style.transform = `perspective(1000px) translate(-50%, -50%) rotateY(${rotation}deg)`;
      requestAnimationFrame(rotateLogo);
    }
    rotateLogo();
  }

});
