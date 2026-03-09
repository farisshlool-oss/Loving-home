// ==========================================
// Loving Homes - JavaScript Code
// ==========================================

// تهيئة المتغيرات
const menuBtn = document.getElementById('menuBtn');
const closeMenuBtn = document.getElementById('closeMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const overlay = document.getElementById('overlay');
const bookingForm = document.getElementById('bookingForm');
const successModal = document.getElementById('successModal');

// ==========================================
// قائمة الموبايل
// ==========================================

function openMenu() {
    mobileMenu.classList.add('open');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    menuBtn.setAttribute('aria-expanded', 'true');
}

function closeMenu() {
    mobileMenu.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    menuBtn.setAttribute('aria-expanded', 'false');
}

menuBtn.addEventListener('click', openMenu);
closeMenuBtn.addEventListener('click', closeMenu);
overlay.addEventListener('click', closeMenu);

// إغلاق القائمة عند الضغط على أي رابط
document.querySelectorAll('.mobile-menu a').forEach(link => {
    link.addEventListener('click', closeMenu);
});

// ==========================================
// تأثيرات التمرير (Scroll Animations)
// ==========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
});

// ==========================================
// تحديث رابط التنقل النشط
// ==========================================

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveNav() {
    const scrollPos = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + sectionId) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveNav);

// ==========================================
// التحقق من صحة النموذج
// ==========================================

function validateForm() {
    let isValid = true;
    const ownerName = document.getElementById('ownerName');
    const phone = document.getElementById('phone');
    const dogName = document.getElementById('dogName');
    const duration = document.getElementById('duration');

    // مسح الأخطاء السابقة
    document.querySelectorAll('.form-input').forEach(input => {
        input.classList.remove('error');
    });

    // التحقق من اسم المالك
    if (!ownerName.value.trim()) {
        ownerName.classList.add('error');
        isValid = false;
    }

    // التحقق من رقم الهاتف (تنسيق أردني)
    const phoneRegex = /^07\d{7}$/;
    if (!phoneRegex.test(phone.value.trim())) {
        phone.classList.add('error');
        isValid = false;
    }

    // التحقق من اسم الكلب
    if (!dogName.value.trim()) {
        dogName.classList.add('error');
        isValid = false;
    }

    // التحقق من مدة الإقامة
    if (!duration.value) {
        duration.classList.add('error');
        isValid = false;
    }

    return isValid;
}

// ==========================================
// إرسال النموذج
// ==========================================

bookingForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    if (validateForm()) {
        successModal.classList.add('show');
        bookingForm.reset();
    }
});

// ==========================================
// إغلاق نافذة النجاح
// ==========================================

function closeModal() {
    successModal.classList.remove('show');
}

// إغلاق عند الضغط خارج النافذة
successModal.addEventListener('click', function(e) {
    if (e.target === successModal) {
        closeModal();
    }
});

// إغلاق بالضغط على Escape
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
        closeMenu();
    }
});

// ==========================================
// التمرير السلس
// ==========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.offsetTop;
            const offsetPosition = elementPosition - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});