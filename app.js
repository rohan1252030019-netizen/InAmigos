/**
 * Rohan Kokatare - Portfolio JavaScript Interaction Logic
 */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. Sticky Header & Scroll Progress
  // ==========================================
  const header = document.getElementById('header');
  const scrollProgress = document.getElementById('scrollProgress');

  window.addEventListener('scroll', () => {
    // Sticky Header
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Scroll Progress Bar
    const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    scrollProgress.style.width = scrolled + '%';
  });

  // ==========================================
  // 2. Mobile Menu Navigation Hamburger
  // ==========================================
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const navItems = document.querySelectorAll('.nav-link');

  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  // Close menu when a link is clicked
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });

  // ==========================================
  // 3. Typewriter Effect
  // ==========================================
  const typewriterText = document.getElementById('typewriter');
  const taglines = [
    "AI Engineer",
    "Cybersecurity Enthusiast",
    "IoT Developer",
    "Problem Solver"
  ];
  
  let currentPhraseIndex = 0;
  let currentCharIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function type() {
    const currentPhrase = taglines[currentPhraseIndex];
    
    if (isDeleting) {
      // Deleting text
      typewriterText.textContent = currentPhrase.substring(0, currentCharIndex - 1);
      currentCharIndex--;
      typingSpeed = 50; // Speed up deletion
    } else {
      // Typing text
      typewriterText.textContent = currentPhrase.substring(0, currentCharIndex + 1);
      currentCharIndex++;
      typingSpeed = 120; // Normal typing speed
    }

    // Check boundary states
    if (!isDeleting && currentCharIndex === currentPhrase.length) {
      isDeleting = true;
      typingSpeed = 1800; // Pause at full text
    } else if (isDeleting && currentCharIndex === 0) {
      isDeleting = false;
      currentPhraseIndex = (currentPhraseIndex + 1) % taglines.length;
      typingSpeed = 300; // Brief pause before starting next word
    }

    setTimeout(type, typingSpeed);
  }

  // Initial call to start typewriter
  if (typewriterText) {
    type();
  }

  // ==========================================
  // 4. Scroll Reveal (Intersection Observer)
  // ==========================================
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ==========================================
  // 5. Active Navbar Link Observer
  // ==========================================
  const sections = document.querySelectorAll('section');
  
  const activeLinkObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navItems.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, {
    threshold: 0.35,
    rootMargin: '-50px 0px -50px 0px'
  });

  sections.forEach(section => activeLinkObserver.observe(section));

  // ==========================================
  // 6. Skills Category Filtering
  // ==========================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle button active status
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      // Filter skill cards
      skillCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        
        if (filterValue === 'all' || cardCategory === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px) scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // ==========================================
  // 7. Projects Modal Window Database & Logic
  // ==========================================
  const projectsData = {
    'ragsmith': {
      title: 'RAGSmith - Self-Hosted RAG Builder',
      iconClass: 'fas fa-server',
      tags: ['FastAPI', 'FAISS', 'SentenceTransformers', 'Ollama'],
      description: 'A fully open-source, self-hosted Retrieval-Augmented Generation (RAG) pipeline built with zero proprietary dependencies and local LLM support. Allows creating exportable, self-contained RAG pipelines.',
      architecture: [
        'Uses SentenceTransformers for local document chunk embeddings',
        'FAISS vector storage for fast, local semantic vector search queries',
        'Ollama integration facilitating Mistral, LLaMA 3, or Phi-3 local execution',
        'FastAPI backend orchestrating file parsing, ingestion, and query routing'
      ],
      features: [
        'Multiple file format parsing (PDF, TXT, MD, DOCX, RST, CSV)',
        'Fully self-hosted and offline with no external data leakage',
        'Automated document preprocessing, smart cleaning, and chunking',
        'Exportable self-contained retrieval pipes ready for integration'
      ],
      repoUrl: 'https://github.com/rohankokatare'
    },
    'ragebot-mcp': {
      title: 'RageBot MCP - Project Context Engine',
      iconClass: 'fas fa-terminal',
      tags: ['Python', 'MCP Protocol', 'Gemini', 'Grok'],
      description: 'A comprehensive CLI-based project context engine with full Model Context Protocol (MCP) server support, providing deep, real-time code context to AI clients.',
      architecture: [
        'Built on the standardized Model Context Protocol (MCP) server framework',
        'Multi-language code parsing engine utilizing Python AST and regex engines',
        'Secure API token storage using OS native keyring integrations',
        'Real-time workspace monitoring utilizing high-performance file watchers'
      ],
      features: [
        'Multi-language support for JS, TS, Go, Rust, Java, C/C++, and Python',
        'Semantic codebase search utilizing local vector embeddings index',
        'Out-of-the-box support for Google Gemini and xAI Grok LLM providers',
        'Seamless integration with MCP-enabled IDE editors like Cursor'
      ],
      repoUrl: 'https://github.com/rohankokatare'
    },
    'vivavista': {
      title: 'VivaVista - AI Proctor',
      iconClass: 'fas fa-graduation-cap',
      tags: ['AI Assessment', 'Machine Learning', 'Automation'],
      description: 'An automated examination assessment and virtual proctoring solution designed to eliminate human bias and streamline viva evaluations.',
      architecture: [
        'Employs computer vision to track face, gaze, and multiple-person presence',
        'Speech-to-text engines converting vocal responses to text transcriptions',
        'Natural Language Processing evaluator matching answers against key rubrics',
        'Automated reports engine generating comprehensive analytical scorecards'
      ],
      features: [
        'Automated question generation customized to syllabus parameters',
        'Real-time flag generation upon detecting assessment rule violations',
        'Objective assessment scorecards removing standard human grading bias',
        'Dramatically reduces professor workload and viva scheduling hurdles'
      ],
      repoUrl: 'https://github.com/rohankokatare'
    },
    'blockchain-fs': {
      title: 'Blockchain-Enabled Smart File System',
      iconClass: 'fas fa-cubes',
      tags: ['C', 'OpenSSL', 'Raylib', 'B-Tree'],
      description: 'A custom secure disk storage engine written in pure C, featuring a blockchain-inspired integrity ledger and forensic Hex Viewer dashboard.',
      architecture: [
        'Low-level custom storage engine written in C with manual block mapping',
        'Efficient B-Tree indexing structure yielding O(log n) searches',
        'OpenSSL cryptographic blocks creating tamper-evident storage logs',
        'Raylib graphical interface for high-performance dashboard rendering'
      ],
      features: [
        'Integrated real-time Hex Viewer forensic dashboard',
        'Blockchain-like verification chain showing file edit histories',
        'High-performance file indexing and secure block allocations',
        'Resilient block validation preventing system file corruption'
      ],
      repoUrl: 'https://github.com/rohankokatare'
    },
    'virtual-mouse': {
      title: 'Virtual Mouse - Hybrid Assistive Tech',
      iconClass: 'fas fa-mouse-pointer',
      tags: ['Computer Vision', 'OpenCV', 'MediaPipe', 'Python'],
      description: 'A webcam-based virtual mouse tracking system that permits hands-free computer control utilizing specialized head and hand gesture signals.',
      architecture: [
        'MediaPipe hands/face framework tracking key facial and hand landmarks',
        'Custom coordinate projection mapping camera frames to screen resolution',
        'Weighted moving average filtering algorithms eliminating cursor jitter',
        'Gesture-to-action pipeline translating blinks/finger pinch to clicks'
      ],
      features: [
        'Hands-free navigation via head tracking and hand orientation indicators',
        'Facial expression click actions (e.g. eye blink for left/right clicks)',
        'Improves accessibility for users with limited upper-limb mobility',
        'No external sensors needed—works on any standard web camera'
      ],
      repoUrl: 'https://github.com/rohankokatare'
    }
  };

  const projectModal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');
  const openModalBtns = document.querySelectorAll('.open-project-modal');

  // Modal Dynamic Elements
  const modalTitle = document.getElementById('modalTitle');
  const modalTags = document.getElementById('modalTags');
  const modalDescription = document.getElementById('modalDescription');
  const modalArchitecture = document.getElementById('modalArchitecture');
  const modalFeatures = document.getElementById('modalFeatures');
  const modalHeaderImage = document.getElementById('modalHeaderImage');

  function openModal(projectId) {
    const data = projectsData[projectId];
    if (!data) return;

    // Load content dynamically
    modalTitle.textContent = data.title;
    modalDescription.textContent = data.description;
    
    // Set Header Icon
    modalHeaderImage.innerHTML = `<i class="${data.iconClass}"></i>`;
    
    // Populate Tags
    modalTags.innerHTML = '';
    data.tags.forEach(tag => {
      const span = document.createElement('span');
      span.classList.add('project-tag');
      span.textContent = tag;
      modalTags.appendChild(span);
    });

    // Populate Architecture list
    modalArchitecture.innerHTML = '';
    data.architecture.forEach(point => {
      const li = document.createElement('li');
      li.textContent = point;
      modalArchitecture.appendChild(li);
    });

    // Populate Features list
    modalFeatures.innerHTML = '';
    data.features.forEach(point => {
      const li = document.createElement('li');
      li.textContent = point;
      modalFeatures.appendChild(li);
    });

    // Update Repository link
    const modalRepoBtn = document.getElementById('modalRepoBtn');
    if (modalRepoBtn && data.repoUrl) {
      modalRepoBtn.href = data.repoUrl;
    }

    // Open Modal
    projectModal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Stop background scrolling
  }

  function closeModal() {
    projectModal.classList.remove('active');
    document.body.style.overflow = 'auto'; // Re-enable scroll
  }

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const projectId = btn.getAttribute('data-project');
      openModal(projectId);
    });
  });

  modalClose.addEventListener('click', closeModal);
  
  // Close modal when clicking outside content area
  projectModal.addEventListener('click', (e) => {
    if (e.target === projectModal) {
      closeModal();
    }
  });

  // ==========================================
  // 8. Contact Form Handling (LocalStorage Mock)
  // ==========================================
  const contactForm = document.getElementById('contactForm');
  const formStatusModal = document.getElementById('formStatusModal');
  const statusModalClose = document.getElementById('statusModalClose');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Simple values validation
      const name = document.getElementById('formName').value.trim();
      const email = document.getElementById('formEmail').value.trim();
      const subject = document.getElementById('formSubject').value.trim();
      const message = document.getElementById('formMessage').value.trim();

      if (!name || !email || !subject || !message) {
        alert('Please fill out all fields.');
        return;
      }

      // Create a submission object
      const submission = {
        name,
        email,
        subject,
        message,
        timestamp: new Date().toISOString()
      };

      // Mock Save to LocalStorage
      const currentMessages = JSON.parse(localStorage.getItem('portfolio_messages') || '[]');
      currentMessages.push(submission);
      localStorage.setItem('portfolio_messages', JSON.stringify(currentMessages));

      // Visual success confirmation triggers
      formStatusModal.classList.add('active');
      
      // Reset form
      contactForm.reset();
    });
  }

  if (statusModalClose) {
    statusModalClose.addEventListener('click', () => {
      formStatusModal.classList.remove('active');
    });
  }

});
