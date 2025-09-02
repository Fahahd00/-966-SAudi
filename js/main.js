// إعدادات الثيم
let currentTheme = localStorage.getItem('theme') || 'dark';

// تطبيق الثيم المحفوظ
document.documentElement.setAttribute('data-theme', currentTheme);
updateThemeIcon(currentTheme);

// زر تبديل الثيم
const themeToggle = document.querySelector('.theme-toggle');
const moonIcon = document.querySelector('.moon-icon');
const sunIcon = document.querySelector('.sun-icon');

themeToggle.addEventListener('click', () => {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('theme', currentTheme);
    updateThemeIcon(currentTheme);
});

function updateThemeIcon(theme) {
    if (theme === 'dark') {
        moonIcon.style.display = 'inline-block';
        sunIcon.style.display = 'none';
    } else {
        moonIcon.style.display = 'none';
        sunIcon.style.display = 'inline-block';
    }
}

// إضافة الأعضاء إلى الصفحة
function renderMembers() {
    const membersGrid = document.querySelector('.members-grid');
    members.forEach(member => {
        const memberCard = document.createElement('div');
        memberCard.className = 'member-card';
        memberCard.innerHTML = `
            <img src="${member.avatar}" alt="${member.name}" class="member-avatar">
            <h3>${member.name}</h3>
            <p>${member.rank}</p>
        `;
        membersGrid.appendChild(memberCard);
    });
}

// إنشاء تأثير النجوم
function createStar() {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.left = Math.random() * 100 + 'vw';
    star.style.top = Math.random() * 100 + 'vh';
    document.querySelector('.stars').appendChild(star);
    
    setTimeout(() => {
        star.remove();
    }, 5000);
}

// تحريك الصفحة بسلاسة عند النقر على روابط القائمة
function initSmoothScroll() {
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
}

// التعامل مع نموذج الانضمام
function handleJoinForm() {
    const form = document.querySelector('.join-form');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const formData = {
            playerName: document.getElementById('playerName').value,
            preferredRole: document.getElementById('preferredRole').value,
            experience: document.getElementById('experience').value
        };
        
        // هنا يمكنك إضافة الكود لإرسال البيانات إلى الخادم
        console.log('تم استلام طلب الانضمام:', formData);
        alert('تم إرسال طلبك بنجاح! سنتواصل معك قريباً.');
        form.reset();
    });
}

// القائمة المتجاوبة للجوال
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navLinks = document.querySelector('.nav-links');
const navLinksItems = document.querySelectorAll('.nav-link');

if (mobileMenuToggle && navLinks) {
    mobileMenuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
    });

    // إغلاق القائمة عند النقر على أي رابط
    navLinksItems.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
        });
    });

    // إغلاق القائمة عند النقر خارجها
    document.addEventListener('click', (e) => {
        if (!navLinks.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
            navLinks.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
        }
    });
}

// تحسين التمرير السلس
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            const headerOffset = 80;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        }
    });
});

// تحسين أداء التمرير
let isScrolling;
window.addEventListener('scroll', function() {
    window.clearTimeout(isScrolling);
    document.body.classList.add('is-scrolling');

    isScrolling = setTimeout(function() {
        document.body.classList.remove('is-scrolling');
    }, 66);
}, false);

// التحقق من حجم الشاشة عند التحميل وتغيير الحجم
function checkScreenSize() {
    const isMobile = window.innerWidth <= 768;
    document.body.classList.toggle('is-mobile', isMobile);
}

window.addEventListener('load', checkScreenSize);
window.addEventListener('resize', checkScreenSize);

// التحكم في قائمة الجوال
function initMobileMenu() {
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const navbar = document.querySelector('.navbar');
    const navContent = document.querySelector('.nav-content');
    const navLinks = document.querySelectorAll('.nav-link');
    const menuOverlay = document.querySelector('.menu-overlay');
    let isMenuOpen = false;

    if (menuToggle && navbar && navContent) {
        // فتح/إغلاق القائمة
        function toggleMenu() {
            isMenuOpen = !isMenuOpen;
            menuToggle.classList.toggle('active');
            navContent.classList.toggle('active');
            document.body.classList.toggle('menu-open');
            
            // تحريك زر القائمة عند فتحها
            if (isMenuOpen) {
                menuToggle.style.right = '320px';
            } else {
                menuToggle.style.right = '1rem';
            }
        }

        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleMenu();
        });

        // إغلاق القائمة عند النقر على أي رابط
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navbar.classList.remove('menu-open');
                navContent.classList.remove('active');
                document.body.classList.remove('menu-open');
            });
        });

        // إغلاق القائمة عند النقر خارجها
        document.addEventListener('click', (e) => {
            if (isMenuOpen && !navContent.contains(e.target) && !menuToggle.contains(e.target)) {
                toggleMenu();
            }
        });

        // إغلاق القائمة عند النقر على الروابط
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (isMenuOpen) {
                    toggleMenu();
                }
            });
        });

        // إغلاق القائمة عند تغيير حجم النافذة
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768 && isMenuOpen) {
                toggleMenu();
            }
        });
    }
}

// تهيئة الصفحة
function init() {
    checkScreenSize();
    initSmoothScroll();
    initMobileMenu();
    setInterval(createStar, 100);
}

// تنفيذ الدالة عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', init);
