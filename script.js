/**
 * VITALIS MEDICAL CENTRE - PRIMARY JAVASCRIPT ENGINE
 * Handles interactive components, modals, form validation, tab systems,
 * FAQ search & filters, and smooth UI behaviors.
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     1. GLOBAL DATA STORES
     ========================================================================== */

  // Clinical Specialties Data Store
  const SPECIALTIES_DATA = {
    primary: {
      title: "Primary Care & General Medicine",
      icon: "fa-solid fa-user-doctor",
      image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80",
      description: "Our primary care team serves as your first point of contact for comprehensive health evaluation, routine symptom management, and long-term health monitoring.",
      topics: [
        "Comprehensive health evaluations & symptom assessment",
        "Acute illness diagnosis (respiratory, digestive, viral)",
        "Blood pressure & cholesterol monitoring",
        "Prescription review & medical certificate consultations",
        "Structured diagnostic lab test recommendations"
      ],
      departmentName: "General Consultation"
    },
    women: {
      title: "Women's Health & Wellness",
      icon: "fa-solid fa-person-dress",
      image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80",
      description: "Dedicated healthcare consultations addressing age-specific female health considerations with complete privacy, empathy, and professional sensitivity.",
      topics: [
        "Routine wellness checkups & hormonal health evaluations",
        "Pre-conception guidance & reproductive health counseling",
        "Menopausal transition support & lifestyle advice",
        "Bone density & nutritional health assessments",
        "Screening guidance for women's preventive health"
      ],
      departmentName: "Women's Health"
    },
    child: {
      title: "Child & Adolescent Health",
      icon: "fa-solid fa-child-reaching",
      image: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80",
      description: "Gentle, reassuring medical evaluations for infants, children, and teenagers to support healthy physical and developmental growth.",
      topics: [
        "Growth trajectory & developmental milestone tracking",
        "Immunization advisory & vaccine schedule reviews",
        "Childhood fever, allergy & respiratory evaluations",
        "Adolescent wellness checkups & nutritional guidance",
        "Parental guidance on pediatric preventive care"
      ],
      departmentName: "Child Care"
    },
    lifestyle: {
      title: "Diabetes & Lifestyle Medicine",
      icon: "fa-solid fa-heart-circle-check",
      image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=800&q=80",
      description: "Proactive, continuous management strategies for metabolic wellness, insulin regulation, blood pressure stability, and cardiovascular health.",
      topics: [
        "Type 2 diabetes & pre-diabetes management plans",
        "Hypertension & lipid profile clinical monitoring",
        "Dietary & lifestyle modification counseling",
        "Weight management & metabolic risk reduction",
        "Organ protection & long-term health assessments"
      ],
      departmentName: "Lifestyle Care"
    },
    preventive: {
      title: "Preventive Health & Screening",
      icon: "fa-solid fa-shield-virus",
      image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80",
      description: "Preventive medicine focuses on identifying potential health risks before symptoms manifest, empowering patients with actionable wellness insights.",
      topics: [
        "Comprehensive executive health checkup consultations",
        "Cardiovascular risk scoring & vascular health reviews",
        "Age-appropriate screening recommendations",
        "Immune health & seasonal prophylaxis advice",
        "Personalized wellness strategy formulation"
      ],
      departmentName: "Preventive Care"
    }
  };

  // Detailed Services Data Store
  const SERVICES_DATA = {
    'general-consultation': {
      title: "General Medical Consultation",
      icon: "fa-solid fa-stethoscope",
      overview: "A thorough, unhurried consultation focused on evaluating current physical symptoms, minor acute conditions, and general health concerns.",
      details: [
        "Detailed medical history taking & physical examination",
        "Evaluation of fever, fatigue, joint discomfort, or cough",
        "Initial diagnostic test recommendations (blood work, imaging)",
        "Clear explanation of findings and home-care guidance"
      ],
      suitability: "Suitable for adults and seniors experiencing non-emergency health symptoms or seeking routine doctor advice.",
      department: "General Consultation"
    },
    'preventive-checkups': {
      title: "Preventive Health Checkups",
      icon: "fa-solid fa-heart-pulse",
      overview: "Structured wellness checkups designed to assess overall organ health, lipid levels, blood sugar control, and cardiovascular fitness.",
      details: [
        "Baseline metabolic panel & lipid profile analysis guidance",
        "Blood pressure, BMI, and body composition review",
        "Cardiovascular risk assessment & family history review",
        "Personalized preventive lifestyle recommendations"
      ],
      suitability: "Recommended annually for individuals looking to maintain long-term wellness and detect early health shifts.",
      department: "Preventive Care"
    },
    'family-medicine': {
      title: "Family Medicine Consultation",
      icon: "fa-solid fa-user-group",
      overview: "Continuous, holistic care for patients of all ages, managing recurring health concerns and coordinating multi-disciplinary care.",
      details: [
        "Multi-generational family health tracking",
        "Management of recurring seasonal allergies or asthma",
        "Routine health maintenance & vaccination guidance",
        "Referral pathways to specialized tertiary care if required"
      ],
      suitability: "Ideal for households seeking a consistent family doctor who understands their long-term health background.",
      department: "Family Medicine"
    },
    'womens-health': {
      title: "Women's Health Consultation",
      icon: "fa-solid fa-person-dress",
      overview: "Private and supportive consultations tailored specifically to female physiology, hormonal balance, and age-related health needs.",
      details: [
        "Reproductive wellness and menstrual health discussions",
        "Hormonal checkups & pre-menopause management",
        "Nutritional counseling for anemia prevention & bone health",
        "Guidance on routine cervical & breast screening intervals"
      ],
      suitability: "Suitable for adult women of all ages seeking empathetic, specialized medical guidance.",
      department: "Women's Health"
    },
    'child-care': {
      title: "Child & Adolescent Care",
      icon: "fa-solid fa-child-reaching",
      overview: "Child-friendly medical visits focused on gentle physical examination, growth tracking, and common pediatric advice.",
      details: [
        "Pediatric physical checkups & height/weight charting",
        "Evaluation of common childhood infections & skin rashes",
        "Adolescent health & posture checkups",
        "Immunization advisory in alignment with official schedules"
      ],
      suitability: "Designed for toddlers, young children, and teenagers accompanied by a parent or guardian.",
      department: "Child Care"
    },
    'diabetes-lifestyle': {
      title: "Diabetes & Lifestyle Management",
      icon: "fa-solid fa-chart-line",
      overview: "Specialized clinical consultation for patients living with Type 2 diabetes, insulin resistance, or metabolic syndrome.",
      details: [
        "HbA1c blood sugar interpretation & tracking",
        "Blood pressure & kidney indicator monitoring",
        "Dietary counseling tailored to glucose management",
        "Lifestyle modification goal-setting and progress review"
      ],
      suitability: "Beneficial for individuals diagnosed with diabetes or pre-diabetes seeking structured lifestyle support.",
      department: "Lifestyle Care"
    },
    'skin-wellness': {
      title: "Skin & Wellness Consultation",
      icon: "fa-solid fa-spa",
      overview: "Primary medical evaluation of non-emergency skin complaints, eczema flare-ups, minor rashes, and general skin care.",
      details: [
        "Primary examination of skin irritation, dryness, or dermatitis",
        "Allergy trigger evaluation & barrier care guidance",
        "Consultation on preventive sun protection & skin hygiene",
        "Referral to specialist dermatologists when required"
      ],
      suitability: "For patients experiencing everyday skin concerns, allergic reactions, or seeking general skin health advice.",
      department: "General Consultation"
    },
    'diagnostic-guidance': {
      title: "Diagnostic Guidance & Report Review",
      icon: "fa-solid fa-x-ray",
      overview: "Dedicated sessions with a physician to interpret complex lab reports, ultrasound scans, or X-ray results in clear terms.",
      details: [
        "Detailed, plain-language walkthrough of test results",
        "Correlation of lab values with physical symptoms",
        "Clarification of diagnostic terminology",
        "Actionable next steps and follow-up consultation planning"
      ],
      suitability: "For individuals who have completed medical testing and need expert physician interpretation.",
      department: "General Consultation"
    }
  };

  // Doctors Profile Data Store
  const DOCTORS_DATA = {
    'aarav-mehta': {
      name: "Dr. Aarav Mehta",
      title: "Senior General Physician & Internal Medicine",
      qualifications: "MBBS, MD (Internal Medicine), FCPS",
      experience: "12+ Years Clinical Experience",
      image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=800&q=80",
      bio: "Dr. Aarav Mehta is a dedicated physician with over a decade of clinical experience in adult internal medicine and general outpatient consultation. Known for his methodical clinical diagnosis and empathetic patient listening.",
      interests: [
        "Complex diagnostic evaluations",
        "Adult internal medicine & acute illness care",
        "Hypertension & cardiovascular risk management",
        "Evidence-informed preventive checkups"
      ],
      hours: "Monday - Friday: 09:00 AM - 03:00 PM",
      department: "General Consultation"
    },
    'ananya-rao': {
      name: "Dr. Ananya Rao",
      title: "Family Medicine & Wellness Specialist",
      qualifications: "MBBS, DNB (Family Medicine)",
      experience: "10+ Years Clinical Experience",
      image: "https://images.unsplash.com/photo-1594824813566-7885a3977336?auto=format&fit=crop&w=800&q=80",
      bio: "Dr. Ananya Rao specializes in family-centered care, providing continuous medical oversight for patients across all age groups. Her clinical philosophy emphasizes strong doctor-patient trust, clear communication, and preventive guidance.",
      interests: [
        "Multi-generational family healthcare",
        "Preventive health screening & immunization",
        "Adolescent health & nutritional consultation",
        "Chronic condition continuity management"
      ],
      hours: "Monday - Saturday: 10:00 AM - 04:00 PM",
      department: "Family Medicine"
    },
    'rohan-kapoor': {
      name: "Dr. Rohan Kapoor",
      title: "Internal Medicine & Metabolic Care Specialist",
      qualifications: "MBBS, MD, Fellowship in Diabetes Care",
      experience: "14+ Years Clinical Experience",
      image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=800&q=80",
      bio: "Dr. Rohan Kapoor brings extensive experience in long-term metabolic care, focusing on Type 2 diabetes management, lipid optimization, and lifestyle modification strategies designed around individual patient routines.",
      interests: [
        "Type 2 diabetes & metabolic syndrome care",
        "Lipid disorder & blood pressure control",
        "Patient education & lifestyle counseling",
        "Preventive organ protection assessments"
      ],
      hours: "Tuesday - Saturday: 11:00 AM - 06:00 PM",
      department: "Lifestyle Care"
    },
    'maya-lin': {
      name: "Dr. Maya Lin",
      title: "Women's Health & Preventive Medicine Specialist",
      qualifications: "MBBS, MPH (Public Health), Preventive Care Fellow",
      experience: "9+ Years Clinical Experience",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80",
      bio: "Dr. Maya Lin is passionate about preventive healthcare and women's wellness. She combines clinical thoroughness with a warm, reassuring approach, empowering patients through clear medical education and preventive care plans.",
      interests: [
        "Women's reproductive & hormonal wellness",
        "Executive preventive health evaluations",
        "Nutritional counseling & bone health",
        "Lifestyle-based risk reduction strategies"
      ],
      hours: "Monday - Friday: 08:00 AM - 02:00 PM",
      department: "Women's Health"
    }
  };

  /* ==========================================================================
     2. UI INITIALIZATIONS & SCROLL BAR
     ========================================================================== */

  const scrollProgress = document.getElementById('scroll-progress');
  const mainHeader = document.getElementById('main-header');
  const backToTopBtn = document.getElementById('back-to-top');

  // Enforce today's date as minimum on date inputs
  const dateInputs = document.querySelectorAll('input[type="date"]');
  const todayIso = new Date().toISOString().split('T')[0];
  dateInputs.forEach(input => {
    input.setAttribute('min', todayIso);
  });

  // Window Scroll Event Handling
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;

    // Update Progress Bar
    if (scrollProgress) {
      scrollProgress.style.width = `${scrollPercent}%`;
    }

    // Sticky Header Elevation
    if (mainHeader) {
      if (scrollY > 20) {
        mainHeader.classList.add('scrolled');
      } else {
        mainHeader.classList.remove('scrolled');
      }
    }

    // Back to Top Visibility
    if (backToTopBtn) {
      if (scrollY > 400) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }

    // Highlight Active Nav Item
    updateActiveNavOnScroll();
  });

  // Back to Top Click
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ==========================================================================
     3. NAVIGATION & MOBILE DRAWER LOGIC
     ========================================================================== */

  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileClose = document.getElementById('mobile-menu-close');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileOverlay = document.getElementById('mobile-overlay');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link, .mobile-nav-footer button');

  function openMobileNav() {
    if (mobileNav && mobileOverlay && mobileToggle) {
      mobileNav.classList.add('open');
      mobileOverlay.classList.add('active');
      mobileToggle.setAttribute('aria-expanded', 'true');
      mobileNav.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeMobileNav() {
    if (mobileNav && mobileOverlay && mobileToggle) {
      mobileNav.classList.remove('open');
      mobileOverlay.classList.remove('active');
      mobileToggle.setAttribute('aria-expanded', 'false');
      mobileNav.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  }

  if (mobileToggle) mobileToggle.addEventListener('click', openMobileNav);
  if (mobileClose) mobileClose.addEventListener('click', closeMobileNav);
  if (mobileOverlay) mobileOverlay.addEventListener('click', closeMobileNav);

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', closeMobileNav);
  });

  // Update Active Link on Scroll
  const navSections = document.querySelectorAll('section[id]');
  const desktopNavLinks = document.querySelectorAll('.desktop-nav .nav-link');

  function updateActiveNavOnScroll() {
    const scrollPos = window.scrollY + 120;

    navSections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        desktopNavLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  /* ==========================================================================
     4. SCROLL REVEAL ANIMATIONS (IntersectionObserver)
     ========================================================================== */

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // If reduced motion is preferred or IntersectionObserver not supported, make everything visible
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('active'));
  }

  /* ==========================================================================
     5. TOAST NOTIFICATION SYSTEM
     ========================================================================== */

  const toastContainer = document.getElementById('toast-container');

  window.showToast = function(message, type = 'info', duration = 4000) {
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    let iconClass = 'fa-solid fa-circle-info';
    if (type === 'success') iconClass = 'fa-solid fa-circle-check';
    if (type === 'error') iconClass = 'fa-solid fa-triangle-exclamation';

    toast.innerHTML = `
      <i class="${iconClass}" aria-hidden="true"></i>
      <span>${message}</span>
    `;

    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(-100%)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  };

  /* ==========================================================================
     6. MODAL MANAGEMENT SYSTEM
     ========================================================================== */

  window.openModal = function(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;

    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Focus on first input if present
    const firstInput = modal.querySelector('input, select, textarea, button:not(.modal-close)');
    if (firstInput) {
      setTimeout(() => firstInput.focus(), 100);
    }
  };

  window.closeModal = function(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;

    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  // Attach data-open-modal and data-close-modal handlers
  document.addEventListener('click', (e) => {
    const openBtn = e.target.closest('[data-open-modal]');
    if (openBtn) {
      const modalId = openBtn.getAttribute('data-open-modal');
      const closeCurrentId = openBtn.getAttribute('data-close-current');

      if (closeCurrentId) {
        closeModal(closeCurrentId);
      }

      openModal(modalId);
    }

    const closeBtn = e.target.closest('[data-close-modal]');
    if (closeBtn) {
      const modal = closeBtn.closest('.modal');
      if (modal) {
        closeModal(modal.id);
      }
    }
  });

  // Escape key handler to close modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const activeModal = document.querySelector('.modal.active');
      if (activeModal) {
        closeModal(activeModal.id);
      }
    }
  });

  /* ==========================================================================
     7. SPECIALTIES TABS CONTROLLER
     ========================================================================== */

  const tabButtons = document.querySelectorAll('.tab-btn');
  const panelContainer = document.getElementById('specialties-panel-container');

  function renderSpecialtyPanel(key) {
    const data = SPECIALTIES_DATA[key];
    if (!data || !panelContainer) return;

    const topicsHtml = data.topics.map(t => `
      <li><i class="fa-solid fa-circle-check" aria-hidden="true"></i> ${t}</li>
    `).join('');

    panelContainer.innerHTML = `
      <div class="specialties-panel-card">
        <div class="panel-content">
          <div class="panel-header-icon">
            <i class="${data.icon}" aria-hidden="true"></i>
          </div>
          <h3 class="panel-title">${data.title}</h3>
          <p class="panel-desc">${data.description}</p>
          <ul class="topics-list">
            ${topicsHtml}
          </ul>
          <button type="button" class="btn btn-primary" data-action="book-specialty" data-dept="${data.departmentName}">
            <i class="fa-regular fa-calendar-check" aria-hidden="true"></i>
            <span>Discuss Health Concerns With a Doctor</span>
          </button>
        </div>
        <div class="panel-image-wrapper">
          <img src="${data.image}" alt="${data.title}" loading="lazy" />
        </div>
      </div>
    `;
  }

  // Initial render
  renderSpecialtyPanel('primary');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-tab');
      tabButtons.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      renderSpecialtyPanel(key);
    });
  });

  // Event Delegation for Specialty Booking CTA
  document.addEventListener('click', (e) => {
    const bookSpecBtn = e.target.closest('[data-action="book-specialty"]');
    if (bookSpecBtn) {
      const dept = bookSpecBtn.getAttribute('data-dept');
      preselectDepartment(dept);
      openModal('appointment-modal');
    }
  });

  /* ==========================================================================
     8. SERVICES DETAILS MODAL CONTROLLER
     ========================================================================== */

  const serviceModalBody = document.getElementById('service-modal-body');

  document.addEventListener('click', (e) => {
    const srvBtn = e.target.closest('[data-action="learn-more-service"]');
    if (srvBtn) {
      const serviceKey = srvBtn.getAttribute('data-service');
      const data = SERVICES_DATA[serviceKey];

      if (data && serviceModalBody) {
        const detailsList = data.details.map(d => `<li><i class="fa-solid fa-check"></i> ${d}</li>`).join('');

        serviceModalBody.innerHTML = `
          <div class="service-modal-content">
            <div class="panel-header-icon" style="margin-bottom:16px;">
              <i class="${data.icon}"></i>
            </div>
            <h3 style="font-size:1.5rem; font-weight:800; margin-bottom:12px; color:var(--primary);">${data.title}</h3>
            <p style="font-size:1rem; color:var(--text-muted); margin-bottom:20px; line-height:1.6;">${data.overview}</p>
            
            <h4 style="font-size:1.05rem; font-weight:700; margin-bottom:12px; color:var(--primary);">What the Consultation May Involve:</h4>
            <ul class="about-features-list" style="margin-bottom:24px;">
              ${detailsList}
            </ul>

            <div style="background-color:var(--bg-alt); border-left:4px solid var(--secondary); padding:16px; border-radius:var(--radius-sm); margin-bottom:24px;">
              <strong style="font-size:0.875rem; color:var(--primary); display:block; margin-bottom:4px;">Who This Consultation Is Suitable For:</strong>
              <p style="font-size:0.875rem; color:var(--text-muted); margin:0;">${data.suitability}</p>
            </div>

            <div class="modal-footer-align">
              <button type="button" class="btn btn-outline" data-close-modal>Close</button>
              <button type="button" class="btn btn-primary" data-action="book-from-service" data-dept="${data.department}">
                <i class="fa-regular fa-calendar-check"></i> Book Appointment
              </button>
            </div>
          </div>
        `;

        openModal('service-modal');
      }
    }

    const bookSrvBtn = e.target.closest('[data-action="book-from-service"]');
    if (bookSrvBtn) {
      const dept = bookSrvBtn.getAttribute('data-dept');
      closeModal('service-modal');
      preselectDepartment(dept);
      openModal('appointment-modal');
    }
  });

  /* ==========================================================================
     9. DOCTOR DETAILS MODAL CONTROLLER
     ========================================================================== */

  const doctorModalBody = document.getElementById('doctor-modal-body');

  document.addEventListener('click', (e) => {
    const docViewBtn = e.target.closest('[data-action="view-doctor"]');
    if (docViewBtn) {
      const docKey = docViewBtn.getAttribute('data-doctor');
      const data = DOCTORS_DATA[docKey];

      if (data && doctorModalBody) {
        const interestsList = data.interests.map(i => `<li><i class="fa-solid fa-check"></i> ${i}</li>`).join('');

        doctorModalBody.innerHTML = `
          <div style="display:grid; grid-template-columns: 240px 1fr; gap:32px; align-items:start;">
            <div>
              <img src="${data.image}" alt="${data.name}" style="width:100%; height:280px; object-fit:cover; border-radius:var(--radius-lg); box-shadow:var(--shadow-md);" />
              <div style="margin-top:16px; background-color:var(--bg-alt); padding:12px; border-radius:var(--radius-md); font-size:0.8rem; color:var(--text-muted);">
                <i class="fa-regular fa-clock" style="color:var(--secondary);"></i> <strong>Consultation Hours:</strong><br>${data.hours}
              </div>
            </div>

            <div>
              <h3 style="font-size:1.6rem; font-weight:800; color:var(--primary); margin-bottom:4px;">${data.name}</h3>
              <div style="font-size:1rem; font-weight:700; color:var(--secondary-dark); margin-bottom:6px;">${data.title}</div>
              <div style="font-size:0.85rem; color:var(--text-light); margin-bottom:16px;">${data.qualifications} | ${data.experience}</div>

              <p style="font-size:0.95rem; color:var(--text-muted); line-height:1.6; margin-bottom:20px;">${data.bio}</p>

              <h4 style="font-size:1rem; font-weight:700; color:var(--primary); margin-bottom:10px;">Clinical Areas of Focus:</h4>
              <ul class="about-features-list" style="margin-bottom:28px;">
                ${interestsList}
              </ul>

              <div class="modal-footer-align" style="justify-content:flex-start;">
                <button type="button" class="btn btn-primary" data-action="book-from-doctor" data-doc-name="${data.name}" data-dept="${data.department}">
                  <i class="fa-regular fa-calendar-check"></i> Book Consultation with ${data.name.split(' ')[1]}
                </button>
                <button type="button" class="btn btn-outline" data-close-modal>Close</button>
              </div>
            </div>
          </div>
        `;

        openModal('doctor-modal');
      }
    }

    const docBookDirectBtn = e.target.closest('[data-action="book-doctor"]');
    if (docBookDirectBtn) {
      const docName = docBookDirectBtn.getAttribute('data-doctor-name');
      const dept = docBookDirectBtn.getAttribute('data-dept');

      preselectDoctorAndDept(docName, dept);
      openModal('appointment-modal');
    }

    const docBookFromModalBtn = e.target.closest('[data-action="book-from-doctor"]');
    if (docBookFromModalBtn) {
      const docName = docBookFromModalBtn.getAttribute('data-doc-name');
      const dept = docBookFromModalBtn.getAttribute('data-dept');

      closeModal('doctor-modal');
      preselectDoctorAndDept(docName, dept);
      openModal('appointment-modal');
    }
  });

  /* Pre-select Helpers */
  function preselectDepartment(dept) {
    const selects = [document.getElementById('app-department'), document.getElementById('m-app-department')];
    selects.forEach(s => {
      if (s) {
        s.value = dept || '';
        s.dispatchEvent(new Event('change'));
      }
    });
  }

  function preselectDoctorAndDept(docName, dept) {
    preselectDepartment(dept);
    const docSelects = [document.getElementById('app-doctor'), document.getElementById('m-app-doctor')];
    docSelects.forEach(s => {
      if (s) {
        // Find matching option or set
        for (let i = 0; i < s.options.length; i++) {
          if (s.options[i].value.includes(docName)) {
            s.selectedIndex = i;
            break;
          }
        }
      }
    });
  }

  /* ==========================================================================
     10. APPOINTMENT FORM VALIDATION & SUBMISSION
     ========================================================================== */

  const inlineForm = document.getElementById('inline-appointment-form');
  const modalForm = document.getElementById('modal-appointment-form');

  function validateAppointmentForm(form) {
    let isValid = true;

    // Field refs
    const nameInput = form.querySelector('[name="patientName"]');
    const phoneInput = form.querySelector('[name="phone"]');
    const emailInput = form.querySelector('[name="email"]');
    const dateInput = form.querySelector('[name="date"]');
    const timeInput = form.querySelector('[name="time"]');
    const deptInput = form.querySelector('[name="department"]');

    // Helper to toggle error
    function setError(input, isError) {
      const group = input.closest('.form-group');
      if (group) {
        if (isError) {
          group.classList.add('has-error');
          isValid = false;
        } else {
          group.classList.remove('has-error');
        }
      }
    }

    // Name validation
    if (!nameInput.value.trim() || nameInput.value.trim().length < 2) {
      setError(nameInput, true);
    } else {
      setError(nameInput, false);
    }

    // Phone validation
    const phoneRegex = /^[+\d\s().-]{7,20}$/;
    if (!phoneInput.value.trim() || !phoneRegex.test(phoneInput.value.trim())) {
      setError(phoneInput, true);
    } else {
      setError(phoneInput, false);
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
      setError(emailInput, true);
    } else {
      setError(emailInput, false);
    }

    // Date validation
    if (!dateInput.value) {
      setError(dateInput, true);
    } else {
      const selectedDate = new Date(dateInput.value);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (selectedDate < today) {
        setError(dateInput, true);
      } else {
        setError(dateInput, false);
      }
    }

    // Time validation
    if (!timeInput.value) {
      setError(timeInput, true);
    } else {
      setError(timeInput, false);
    }

    // Department validation
    if (!deptInput.value) {
      setError(deptInput, true);
    } else {
      setError(deptInput, false);
    }

    return isValid;
  }

  function handleAppointmentSubmission(e, form) {
    e.preventDefault();

    if (!validateAppointmentForm(form)) {
      showToast('Please correct the highlighted fields in the form.', 'error');
      return;
    }

    // Extract form values
    const patientName = form.querySelector('[name="patientName"]').value.trim();
    const phone = form.querySelector('[name="phone"]').value.trim();
    const email = form.querySelector('[name="email"]').value.trim();
    const date = form.querySelector('[name="date"]').value;
    const time = form.querySelector('[name="time"]').value;
    const department = form.querySelector('[name="department"]').value;
    const doctor = form.querySelector('[name="doctor"]')?.value || 'Any Available Doctor';
    const reason = form.querySelector('[name="reason"]')?.value.trim() || 'General Consultation';

    // Populate Confirmation Modal
    const confirmList = document.getElementById('confirm-details-list');
    if (confirmList) {
      confirmList.innerHTML = `
        <li><span class="key">Patient Name:</span> <span class="val">${patientName}</span></li>
        <li><span class="key">Contact Phone:</span> <span class="val">${phone}</span></li>
        <li><span class="key">Contact Email:</span> <span class="val">${email}</span></li>
        <li><span class="key">Preferred Date:</span> <span class="val">${date}</span></li>
        <li><span class="key">Time Slot:</span> <span class="val">${time}</span></li>
        <li><span class="key">Department:</span> <span class="val">${department}</span></li>
        <li><span class="key">Doctor:</span> <span class="val">${doctor}</span></li>
      `;
    }

    // Generate WhatsApp Message Link
    const waLink = document.getElementById('whatsapp-demo-link');
    if (waLink) {
      const msg = encodeURIComponent(`Hello Vitalis Medical Centre, I would like to inquire about my demo appointment request:\n\nName: ${patientName}\nDate: ${date}\nTime: ${time}\nDepartment: ${department}\nDoctor: ${doctor}`);
      waLink.setAttribute('href', `https://wa.me/?text=${msg}`);
    }

    // Close appointment modal if open
    closeModal('appointment-modal');

    // Open confirmation modal
    openModal('confirmation-modal');

    // Reset form
    form.reset();

    showToast('Demo appointment request recorded successfully!', 'success');
  }

  if (inlineForm) {
    inlineForm.addEventListener('submit', (e) => handleAppointmentSubmission(e, inlineForm));
  }

  if (modalForm) {
    modalForm.addEventListener('submit', (e) => handleAppointmentSubmission(e, modalForm));
  }

  /* ==========================================================================
     11. FAQS SEARCH & CATEGORY FILTER
     ========================================================================== */

  const faqSearchInput = document.getElementById('faq-search');
  const faqSearchClear = document.getElementById('faq-search-clear');
  const faqFilterPills = document.querySelectorAll('.filter-pill');
  const faqItems = document.querySelectorAll('.faq-item');
  const faqEmptyState = document.getElementById('faq-empty-state');

  let currentCategory = 'all';
  let currentSearchQuery = '';

  function filterFaqs() {
    let visibleCount = 0;

    faqItems.forEach(item => {
      const category = item.getAttribute('data-category');
      const questionText = item.querySelector('.faq-question span').textContent.toLowerCase();
      const answerText = item.querySelector('.faq-answer p').textContent.toLowerCase();

      const matchesCategory = (currentCategory === 'all' || category === currentCategory);
      const matchesSearch = (!currentSearchQuery || questionText.includes(currentSearchQuery) || answerText.includes(currentSearchQuery));

      if (matchesCategory && matchesSearch) {
        item.style.display = 'block';
        visibleCount++;
      } else {
        item.style.display = 'none';
      }
    });

    if (faqEmptyState) {
      faqEmptyState.style.display = visibleCount === 0 ? 'block' : 'none';
    }
  }

  if (faqSearchInput) {
    faqSearchInput.addEventListener('input', (e) => {
      currentSearchQuery = e.target.value.toLowerCase().trim();
      if (faqSearchClear) {
        faqSearchClear.style.display = currentSearchQuery.length > 0 ? 'block' : 'none';
      }
      filterFaqs();
    });
  }

  if (faqSearchClear) {
    faqSearchClear.addEventListener('click', () => {
      if (faqSearchInput) {
        faqSearchInput.value = '';
        currentSearchQuery = '';
        faqSearchClear.style.display = 'none';
        filterFaqs();
      }
    });
  }

  faqFilterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      faqFilterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      currentCategory = pill.getAttribute('data-filter');
      filterFaqs();
    });
  });

  // Accordion Expand/Collapse
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach(q => {
    q.addEventListener('click', () => {
      const item = q.closest('.faq-item');
      const isActive = item.classList.contains('active');

      // Close other accordion items
      faqItems.forEach(i => {
        i.classList.remove('active');
        const qBtn = i.querySelector('.faq-question');
        if (qBtn) qBtn.setAttribute('aria-expanded', 'false');
      });

      if (!isActive) {
        item.classList.add('active');
        q.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ==========================================================================
     12. GENERAL CONTACT ENQUIRY FORM
     ========================================================================== */

  const contactForm = document.getElementById('contact-enquiry-form');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const message = document.getElementById('contact-message').value.trim();

      let valid = true;

      // Validate Name
      if (!name) {
        document.getElementById('contact-name').closest('.form-group').classList.add('has-error');
        valid = false;
      } else {
        document.getElementById('contact-name').closest('.form-group').classList.remove('has-error');
      }

      // Validate Email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email || !emailRegex.test(email)) {
        document.getElementById('contact-email').closest('.form-group').classList.add('has-error');
        valid = false;
      } else {
        document.getElementById('contact-email').closest('.form-group').classList.remove('has-error');
      }

      // Validate Message
      if (!message) {
        document.getElementById('contact-message').closest('.form-group').classList.add('has-error');
        valid = false;
      } else {
        document.getElementById('contact-message').closest('.form-group').classList.remove('has-error');
      }

      if (valid) {
        showToast('Thank you! Your demo enquiry message has been submitted.', 'success');
        contactForm.reset();
      } else {
        showToast('Please fill in all required contact fields.', 'error');
      }
    });
  }

});
