//core.js
// ===== GLOBAL VARIABLES =====
let currentUserType = 'patient';
let currentUser = null;
let darkMode = false;
let allDoctors = [];
let currentBookingData = {};
let currentDoctorForBooking = '';
let currentDoctorDept = '';
let selectedStarRating = 0;
let selectedSiteStarRating = 0;

// ===== DOCTORS DATA WITH ICONS =====
const data = {
    'باطنة': {
        icon: 'fas fa-heart',
        doctors: [
            {
                name: "أحمد محمود",
                speciality: "أخصائي باطنة وجهاز هضمي",
                description: "متخصص في أمراض الجهاز الهضمي والكبد بخبرة 15 سنة",
                extra: "الخبرة: 15 سنة | التقييم: ⭐⭐⭐⭐⭐ (4.8/5)",
                image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&h=400&fit=crop",
                rating: 4.8,
                reviews: []
            }
        ]
    },
    'عظام': {
        icon: 'fas fa-bone',
        doctors: [
            {
                name: "محمد علي",
                speciality: "استشاري جراحة عظام",
                description: "خبرة في جراحات العظام والمفاصل والعمود الفقري والتقويم",
                extra: "الخبرة: 20 سنة | التقييم: ⭐⭐⭐⭐⭐ (4.9/5)",
                image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
                rating: 4.9,
                reviews: []
            }
        ]
    },
    'أطفال': {
        icon: 'fas fa-baby',
        doctors: [
            {
                name: "سارة حسن",
                speciality: "أخصائية أطفال وحديثي الولادة",
                description: "متخصصة في طب الأطفال والعناية بحديثي الولادة والخدج",
                extra: "الخبرة: 14 سنة | التقييم: ⭐⭐⭐⭐⭐ (4.9/5)",
                image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
                rating: 4.9,
                reviews: []
            }
        ]
    },
    'جلدية': {
        icon: 'fas fa-spa',
        doctors: [
            {
                name: "منى إبراهيم",
                speciality: "أخصائية جلدية وتجميل",
                description: "متخصصة في أمراض الجلد والعلاجات التجميلية والفيلر",
                extra: "الخبرة: 12 سنة | التقييم: ⭐⭐⭐⭐⭐ (4.8/5)",
                image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
                rating: 4.8,
                reviews: []
            }
        ]
    },
    'قلب': {
        icon: 'fas fa-heartbeat',
        doctors: [
            {
                name: "محمود إبراهيم",
                speciality: "استشاري أمراض القلب",
                description: "متخصص في أمراض القلب والأوعية الدموية والقسطرة",
                extra: "الخبرة: 19 سنة | التقييم: ⭐⭐⭐⭐⭐ (4.9/5)",
                image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
                rating: 4.9,
                reviews: []
            }
        ]
    },
    'أسنان': {
        icon: 'fas fa-tooth',
        doctors: [
            {
                name: "فاطمة محمد",
                speciality: "أخصائية طب الأسنان والتقويم",
                description: "متخصصة في علاج الأسنان وتقويمها والتجميل",
                extra: "الخبرة: 11 سنة | التقييم: ⭐⭐⭐⭐⭐ (4.8/5)",
                image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
                rating: 4.8,
                reviews: []
            }
        ]
    },
    'عيون': {
        icon: 'fas fa-eye',
        doctors: [
            {
                name: "علي حسن",
                speciality: "أخصائي طب وجراحة العيون",
                description: "متخصص في أمراض العيون والليزك والمياه البيضاء",
                extra: "الخبرة: 16 سنة | التقييم: ⭐⭐⭐⭐⭐ (4.9/5)",
                image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
                rating: 4.9,
                reviews: []
            }
        ]
    },
    'أنف وأذن وحنجرة': {
        icon: 'fas fa-ear',
        doctors: [
            {
                name: "ياسر إبراهيم",
                speciality: "أخصائي الأنف والأذن والحنجرة",
                description: "متخصص في أمراض الأنف والأذن والحنجرة والجيوب",
                extra: "الخبرة: 13 سنة | التقييم: ⭐⭐⭐⭐ (4.7/5)",
                image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
                rating: 4.7,
                reviews: []
            }
        ]
    },
    'الأعصاب': {
        icon: 'fas fa-brain',
        doctors: [
            {
                name: "إيمان سالم",
                speciality: "أخصائية الأمراض العصبية",
                description: "متخصصة في أمراض الأعصاب والصرع والسكتات",
                extra: "الخبرة: 14 سنة | التقييم: ⭐⭐⭐⭐⭐ (4.8/5)",
                image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
                rating: 4.8,
                reviews: []
            }
        ]
    },
    'نساء وولادة': {
        icon: 'fas fa-baby-carriage',
        doctors: [
            {
                name: "رنا أحمد",
                speciality: "أخصائية نساء وولادة",
                description: "متخصصة في أمراض النساء والولادة والعقم",
                extra: "الخبرة: 15 سنة | التقييم: ⭐⭐⭐⭐⭐ (4.9/5)",
                image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
                rating: 4.9,
                reviews: []
            }
        ]
    }
};

// ===== CONSULTATION TYPES WITH PRICES =====
const consultationTypes = {
    'كشف عام': { price: 150, description: 'كشف طبي عام أولي' },
    'كشف متخصص': { price: 250, description: 'كشف متخصص للحالات المعقدة' },
    'متابعة': { price: 100, description: 'متابعة للحالات السابقة' },
    'استشارة': { price: 200, description: 'استشارة طبية متخصصة' },
    'فحوصات': { price: 300, description: 'فحوصات ومختبرات شاملة' }
};

// ===== DARK MODE =====
function toggleDarkMode() {
    darkMode = !darkMode;
    document.body.classList.toggle('dark-mode', darkMode);
    localStorage.setItem('darkMode', darkMode);
    
    const darkModeBtn = document.querySelector('.dark-mode-btn');
    if (darkModeBtn) {
        darkModeBtn.innerHTML = darkMode ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    }
}

function applyDarkMode() {
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    if (savedDarkMode) {
        darkMode = true;
        document.body.classList.add('dark-mode');
        const darkModeBtn = document.querySelector('.dark-mode-btn');
        if (darkModeBtn) {
            darkModeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
        }
    }
}

// ===== ALERT FUNCTION =====
function showAlert(message, type = 'info', duration = 4000) {
    const alertBox = document.createElement('div');
    alertBox.className = `custom-alert alert-${type}`;
    alertBox.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 24px;
        background: ${type === 'success' ? '#4caf50' : type === 'error' ? '#f44336' : type === 'warning' ? '#ff9800' : '#2196F3'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        font-weight: 600;
        z-index: 10000;
        animation: slideIn 0.3s ease;
        max-width: 400px;
        word-wrap: break-word;
    `;
    
    alertBox.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px;">
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()" style="background: none; border: none; color: white; font-size: 20px; cursor: pointer; padding: 0;">×</button>
        </div>
    `;
    
    document.body.appendChild(alertBox);
    
    const style = document.createElement('style');
    if (!document.getElementById('alertStyles')) {
        style.id = 'alertStyles';
        style.innerHTML = `
            @keyframes slideIn {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(400px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    setTimeout(() => {
        alertBox.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => alertBox.remove(), 300);
    }, duration);
}

// ===== UTILITY FUNCTIONS =====
function clearErrors(errorIds) {
    errorIds.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = '';
        }
    });
}

function convertTo12HourFormat(time24) {
    if (!time24) return '';
    
    const [hours, minutes] = time24.split(':');
    let hours12 = parseInt(hours);
    const period = hours12 >= 12 ? 'م' : 'ص';
    
    if (hours12 > 12) {
        hours12 -= 12;
    } else if (hours12 === 0) {
        hours12 = 12;
    }
    
    return `${hours12.toString().padStart(2, '0')}:${minutes} ${period}`;
}

function convertTimeRangeTo12Hour(timeRange) {
    if (!timeRange) return '';
    const [start, end] = timeRange.split('-');
    return `${convertTo12HourFormat(start)} - ${convertTo12HourFormat(end)}`;
}

function scrollToSection(sectionId) {
    if (sectionId === 'contact') {
        openContactModal();
        return;
    }
    
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// ===== SCROLL REVEAL =====
function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        if (elementTop < windowHeight - 100) {
            element.classList.add('active');
        }
    });

    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        const statTop = statsSection.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (statTop < windowHeight - 100 && !statsSection.classList.contains('counting')) {
            statsSection.classList.add('counting');
            startCounters();
        }
    }
}

function startCounters() {
    const statCards = document.querySelectorAll('.stat-card h3');
    const targets = [500, 50000, 100, 4.9];

    statCards.forEach((card, index) => {
        const target = targets[index];
        const isDecimal = target === 4.9;
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            let text = '';
            
            if (isDecimal) {
                text = current.toFixed(1);
                text += '<span class="star-icon">★</span>';
            } else if (target > 1000) {
                text = Math.floor(current).toLocaleString() + '+';
            } else {
                text = Math.floor(current) + '+';
            }
            
            card.innerHTML = text;
        }, 16);
    });
}

// ===== MODAL CLICK OUTSIDE =====
window.onclick = function(event) {
    const bookingModal = document.getElementById('bookingModal');
    const confirmationModal = document.getElementById('confirmationModal');
    const successModal = document.getElementById('successModal');
    const profileModal = document.getElementById('profileModal');

    if (event.target == bookingModal) {
        bookingModal.style.display = 'none';
    }
    if (event.target == confirmationModal) {
        confirmationModal.style.display = 'none';
    }
    if (event.target == successModal) {
        successModal.style.display = 'none';
    }
    if (event.target == profileModal) {
        profileModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// ===== STYLES =====
const deptCardFixStyle = document.createElement('style');
deptCardFixStyle.innerHTML = `
    .dept-card {
        min-height: 200px !important;
        max-height: 200px !important;
        height: 200px !important;
    }
    
    @media (max-width: 768px) {
        .dept-card {
            min-height: 180px !important;
            max-height: 180px !important;
            height: 180px !important;
        }
    }
`;
document.head.appendChild(deptCardFixStyle);

const patientBookingsScrollStyle = document.createElement('style');
patientBookingsScrollStyle.innerHTML = `
    .patient-bookings-list {
        max-height: 400px;
        overflow-y: auto;
        padding-right: 10px;
    }
    
    .patient-bookings-list::-webkit-scrollbar {
        width: 8px;
    }
    
    .patient-bookings-list::-webkit-scrollbar-track {
        background: #f1f1f1;
        border-radius: 10px;
    }
    
    .patient-bookings-list::-webkit-scrollbar-thumb {
        background: #0066cc;
        border-radius: 10px;
    }
    
    .patient-bookings-list::-webkit-scrollbar-thumb:hover {
        background: #004a99;
    }
`;
document.head.appendChild(patientBookingsScrollStyle);

const fadeOutStyle = document.createElement('style');
fadeOutStyle.innerHTML = `
    @keyframes fadeOut {
        from {
            opacity: 1;
        }
        to {
            opacity: 0;
        }
    }
`;
document.head.appendChild(fadeOutStyle);

const contactFormDarkStyle = document.createElement('style');
contactFormDarkStyle.innerHTML = `
    body.dark-mode #contactFormModal > div {
        background: #0f0f0f !important;
        color: #ffffff !important;
        border: 1px solid #333;
    }
    
    body.dark-mode #contactFormModal h2 {
        color: #66b3ff !important;
    }
    
    body.dark-mode #contactFormModal label {
        color: #ffffff !important;
    }
    
    body.dark-mode #contactFormModal input,
    body.dark-mode #contactFormModal textarea {
        background: #1a1a1a !important;
        color: #ffffff !important;
        border: 2px solid #333 !important;
    }
    
    body.dark-mode #contactFormModal input::placeholder,
    body.dark-mode #contactFormModal textarea::placeholder {
        color: #666 !important;
    }
    
    body.dark-mode #contactFormModal button[type="button"] {
        background: #1a1a1a !important;
        color: #ffffff !important;
        border: 1px solid #333 !important;
    }
    
    body.dark-mode #contactFormModal button[type="submit"] {
        background: linear-gradient(135deg, #1a3a52 0%, #0d2438 100%) !important;
        border: 1px solid #66b3ff !important;
    }
`;

document.head.appendChild(contactFormDarkStyle);

// ===== ENABLE SCROLLING =====
function enableScrolling() {
    document.body.style.overflow = 'auto';
    document.body.style.height = 'auto';
    document.documentElement.style.overflow = 'auto';
}

// ===== AUTO RELOAD ON CHANGES =====
//function autoReloadOnChanges() {
    // Reload when login/signup
   // const allForms = document.querySelectorAll('form');
    //allForms.forEach(form => {
      //  form.addEventListener('submit', function() {
        //    setTimeout(() => {
          //      location.reload();
            //}, 1500);
        //});
    //});
    
    // Reload when booking
    //const bookingBtn = document.querySelector('.submit-btn');
    //if (bookingBtn) {
      //  bookingBtn.addEventListener('click', function() {
        //    setTimeout(() => {
          //      location.reload();
          //  }, 2000);
        //});
    //}
//}



// ===== INITIALIZE ALL =====
document.addEventListener('DOMContentLoaded', function() {
    enableScrolling();
    //autoReloadOnChanges();
    applyDarkMode();
    initializeAllDoctors();
    renderDepartments();
    populateDepartmentsMenu();
    checkUserLogin();
});

// Apply on load
window.addEventListener('load', function() {
    enableScrolling();
});

