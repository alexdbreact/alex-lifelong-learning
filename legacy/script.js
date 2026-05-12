
// Dictionary object for translations
const translations = {
    ar: {
        logo: "مبادرة التعلم مدى الحياة",
        nav_vision: "الرؤية",
        nav_about: "عن المبادرة",
        nav_centers: "المراكز",
        nav_services: "الخدمات",
        nav_courses: "الدورات",
        nav_partners: "الشركاء",
        nav_contact: "اتصل بنا",
        
        hero_title: "نبني المستقبل بالمعرفة",
        hero_subtitle: "تمكين، تعليم، وتطوير مستمر للجميع",
        btn_join: "انضم إلينا مجاناً",
        btn_learn_more: "اعرف المزيد",
        
        vision_title: "رؤيتنا",
        vision_text: "أن نكون المنارة الرائدة في توفير فرص التعلم مدى الحياة، وسد الفجوة بين التعليم الأكاديمي واحتياجات سوق العمل المتغيرة، لبناء مجتمع معرفي متطور.",
        
        mission_title: "رسالتنا",
        mission_text: "تقديم محتوى تعليمي وموارد تدريبية عالية الجودة ومتاحة للجميع، لتمكين الأفراد من تحقيق أقصى إمكاناتهم.",
        objectives_title: "أهدافنا",
        objectives_text: "تعزيز ثقافة التعلم المستمر، تطوير المهارات الرقمية والمهنية، ودعم الابتكار والإبداع.",
        values_title: "قيمنا",
        values_text: "التميز، الشمولية، الابتكار، والمسؤولية المجتمعية.",

        centers_title: "المراكز التابعة",
        center_tech: "مركز التكنولوجيا والابتكار",
        center_tech_desc: "متخصص في الدورات البرمجية والتحول الرقمي والذكاء الاصطناعي.",
        center_design: "مركز التصميم والإبداع",
        center_design_desc: "ورش عمل في التصميم الجرافيكي، المونتاج، وتجربة المستخدم.",
        center_lang: "معهد اللغات والترجمة",
        center_lang_desc: "تطوير المهارات اللغوية للغات الحية المطلوبة في سوق العمل.",
        center_business: "مركز ريادة الأعمال",
        center_business_desc: "برامج لدعم المشاريع الصغيرة وتطوير المهارات الإدارية.",

        services_title: "خدماتنا",
        service_1: "استشارات تعليمية",
        service_1_desc: "نقدم نصائح وتوجيهات للمسار التعليمي والمهني الأمثل.",
        service_2: "دورات تدريبية",
        service_2_desc: "مجموعة واسعة من الدورات في مختلف المجالات.",
        service_3: "ورش عمل تفاعلية",
        service_3_desc: "تطبيق عملي للمهارات المكتسبة مع خبراء متخصصين.",
        service_4: "شهادات معتمدة",
        service_4_desc: "شهادات توثق إنجازاتك وتدعم سيرتك الذاتية.",

        courses_title: "دورات مجانية",
        courses_subtitle: "ابدأ رحلتك التعليمية الآن بدون تكلفة",
        course_1: "أساسيات البرمجة",
        course_2: "التسويق الرقمي",
        course_3: "المهارات الشخصية",
        course_duration: "المدة",
        btn_enroll: "سجل الآن",
        
        partners_title: "شركاؤنا",
        
        footer_desc: "منصة تعليمية تهدف إلى نشر المعرفة وتطوير المهارات للجميع.",
        nav_links: "روابط سريعة",
        contact_info: "معلومات التواصل",
        rights: "جميع الحقوق محفوظة. تصميم"
    },
    en: {
        logo: "Lifelong Learning",
        nav_vision: "Vision",
        nav_about: "About",
        nav_centers: "Centers",
        nav_services: "Services",
        nav_courses: "Courses",
        nav_partners: "Partners",
        nav_contact: "Contact",
        
        hero_title: "Building the Future Through Knowledge",
        hero_subtitle: "Empowerment, Education, and Continuous Development for Everyone",
        btn_join: "Join for Free",
        btn_learn_more: "Learn More",
        
        vision_title: "Our Vision",
        vision_text: "To be the leading beacon in providing lifelong learning opportunities, bridging the gap between academic education and changing market needs, to build an advanced knowledge society.",
        
        mission_title: "Our Mission",
        mission_text: "Providing high-quality educational content and training resources accessible to everyone, empowering individuals to achieve their full potential.",
        objectives_title: "Our Objectives",
        objectives_text: "Promoting a culture of continuous learning, developing digital and professional skills, and supporting innovation and creativity.",
        values_title: "Our Values",
        values_text: "Excellence, Inclusivity, Innovation, and Social Responsibility.",

        centers_title: "Affiliated Centers",
        center_tech: "Tech & Innovation Hub",
        center_tech_desc: "Specializing in programming courses, digital transformation, and AI.",
        center_design: "Design & Creativity Center",
        center_design_desc: "Workshops in graphic design, editing, and user experience.",
        center_lang: "Language Institute",
        center_lang_desc: "Developing language skills for living languages required in the job market.",
        center_business: "Entrepreneurship Center",
        center_business_desc: "Programs to support small businesses and develop management skills.",

        services_title: "Our Services",
        service_1: "Educational Consulting",
        service_1_desc: "Providing advice and guidance for the optimal educational and career path.",
        service_2: "Training Courses",
        service_2_desc: "A wide range of courses in various fields.",
        service_3: "Interactive Workshops",
        service_3_desc: "Practical application of acquired skills with specialized experts.",
        service_4: "Accredited Certificates",
        service_4_desc: "Certificates documenting your achievements and supporting your CV.",

        courses_title: "Free Courses",
        courses_subtitle: "Start your educational journey now at no cost",
        course_1: "Programming Basics",
        course_2: "Digital Marketing",
        course_3: "Soft Skills",
        course_duration: "Duration",
        btn_enroll: "Enroll Now",
        
        partners_title: "Our Partners",
        
        footer_desc: "An educational platform aiming to spread knowledge and develop skills for everyone.",
        nav_links: "Quick Links",
        contact_info: "Contact Info",
        rights: "All rights reserved.",

        // Modal Translations
        modal_join_title: "Join Us",
        modal_join_desc: "Fill the form below to join our community.",
        btn_submit: "Submit",
        modal_info_title: "About Initiative",
        modal_info_text: "The Lifelong Learning Initiative is a step towards a better future. We provide a comprehensive educational environment linking technology and innovation to develop personal and professional skills.",
        btn_enroll_confirm: "Enroll Now"
    }
};

document.addEventListener('DOMContentLoaded', () => {
    
    // --- State ---
    let currentLang = 'ar';
    let isDarkMode = localStorage.getItem('theme') === 'dark';

    // --- Elements ---
    const htmlEl = document.documentElement;
    const langToggleBtn = document.getElementById('lang-toggle');
    const themeToggleBtn = document.getElementById('theme-toggle');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    const translatableElements = document.querySelectorAll('[data-i18n]');

    // --- Functions ---
    
    // Update Language Content and Direction
    const updateLanguage = (lang) => {
        // Set dir and lang attributes
        htmlEl.setAttribute('lang', lang);
        htmlEl.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
        
        // Update text content
        translatableElements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                el.innerText = translations[lang][key];
            }
        });

        // Update Toggle Button Text
        langToggleBtn.innerText = lang === 'ar' ? 'English' : 'العربية';
        
        currentLang = lang;
    };

    // Toggle Theme
    const updateTheme = () => {
        if (isDarkMode) {
            document.body.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark');
        } else {
            document.body.classList.remove('dark-mode');
            localStorage.setItem('theme', 'light');
        }
    };

    // --- Event Listeners ---

    // Initial Theme Check
    updateTheme();

    // Language Toggle Click
    langToggleBtn.addEventListener('click', () => {
        const newLang = currentLang === 'ar' ? 'en' : 'ar';
        updateLanguage(newLang);
    });

    // Theme Toggle Click
    themeToggleBtn.addEventListener('click', () => {
        isDarkMode = !isDarkMode;
        updateTheme();
    });

    // Mobile Menu Toggle
    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        
        // Transform hamburger to X (optional simple css trick can handle this via class)
        // For now, simple class toggle triggers CSS transition
    });

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
             navMenu.classList.remove('active');
        });
    });

    // --- Animations (Intersection Observer) ---
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });

    // --- Hero Carousel ---
    const slides = document.querySelectorAll('.hero-slide');
    if (slides.length > 0) {
        let currentSlide = 0;
        setInterval(() => {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        }, 3000);
    }

    // --- Modals Logic ---
    const overlay = document.getElementById('modal-overlay');
    const modals = document.querySelectorAll('.modal');
    const closeBtns = document.querySelectorAll('.modal-close');
    
    // Close function
    const closeModal = () => {
        overlay.classList.remove('active');
        modals.forEach(m => m.classList.remove('active'));
    };

    // Open function
    const openModal = (id) => {
        closeModal(); // Close others first
        const modal = document.getElementById(id);
        if (modal) {
            overlay.classList.add('active');
            modal.classList.add('active');
        }
    };

    // Event Listeners for Close
    closeBtns.forEach(btn => btn.addEventListener('click', closeModal));
    overlay.addEventListener('click', closeModal);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    // 1. Hero Join Button
    const heroJoinBtn = document.querySelector('a[data-i18n="btn_join"]');
    if (heroJoinBtn) {
        heroJoinBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal('modal-register');
        });
    }

    // 2. Hero Learn More Button
    const heroLearnBtn = document.querySelector('a[data-i18n="btn_learn_more"]');
    if (heroLearnBtn) {
        heroLearnBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal('modal-info');
        });
    }

    // 3. Course Enrollment Buttons (Dynamic)
    const courseBtns = document.querySelectorAll('.course-card .btn-text');
    const courseModal = document.getElementById('modal-course');
    const modalTitle = document.getElementById('modal-course-title');
    const modalMeta = document.getElementById('modal-course-duration');
    const modalDesc = document.getElementById('modal-course-desc');

    courseBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const card = btn.closest('.course-card');
            const title = card.querySelector('h4').innerText;
            const duration = card.querySelector('p').innerText;
            
            // Populate dynamic content
            modalTitle.innerText = title;
            modalMeta.innerText = duration;
            // Simple description generation based on title (mock logic)
            modalDesc.innerHTML = `<p>سجل الآن في دورة <strong>${title}</strong> لتبدأ رحلتك التعليمية. المقاعد محدودة!</p>`;
            
            openModal('modal-course');
        });
    });

    // Prevent Form Submit (Demo only)
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('تم إرسال طلبك بنجاح! (نسخة تجريبية)');
            closeModal();
        });
    });
});
