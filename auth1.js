//auth1.js
// ===== الجزء الأول: طرق الدفع والتحقق من البيانات =====

// ===== بيانات طرق الدفع مع الأيقونات =====
const paymentMethodsWithIcons = {
    'credit-card': {
        label: 'بطاقة ائتمان',
        icon: 'fa-brands fa-cc-visa',
        color: '#1A1F71',
        image: 'https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png'
    },
    'debit-card': {
        label: 'بطاقة خصم',
        icon: 'fa-brands fa-cc-mastercard',
        color: '#EB001B',
        image:'https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg'
    },
    'PayPal': {
        label: 'PayPal',
        icon: 'fa-brands fa-paypal',
        color: '#0066CC',
        image: 'https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg'
    },
    'vodafone-cash': {
        label: 'Vodafone Cash',
        icon: 'fa-solid fa-mobile-screen-button',
        color: '#E60000',
        image: 'https://upload.wikimedia.org/wikipedia/commons/e/ef/Vodafone_Logo.svg'
    },
    'orange-money': {
        label: 'Orange Money',
        icon: 'fa-solid fa-money-bill-wave',
        color: '#FF6600',
        image: 'https://upload.wikimedia.org/wikipedia/commons/c/c8/Orange_logo.svg'
    },
    'instapay': {
        label: 'InstaPay',
        icon: 'fa-solid fa-bolt',
        color: '#6B4CE6',
        image:'https://upload.wikimedia.org/wikipedia/commons/2/20/InstaPay_Logo.png'
    }
};

// ===== وظيفة عرض طرق الدفع =====
function renderPaymentMethods() {
    const paymentSelect = document.getElementById('doctorSignUpPayment');
    if (!paymentSelect) return;
    
    paymentSelect.innerHTML = '<option value="">اختر وسيلة الدفع</option>';
    
    for (let method in paymentMethodsWithIcons) {
        const option = document.createElement('option');
        option.value = method;
        option.textContent = paymentMethodsWithIcons[method].label;
        paymentSelect.appendChild(option);
    }
}

// ===== تحديث عرض طريقة الدفع المختارة =====
function updatePaymentMethodDisplay() {
    const paymentSelect = document.getElementById('doctorSignUpPayment');
    const paymentDisplay = document.getElementById('payment-method-display');
    
    if (!paymentSelect || !paymentDisplay) return;
    
    const selectedValue = paymentSelect.value;
    
    if (!selectedValue) {
        paymentDisplay.innerHTML = '<div style="padding: 15px; text-align: center; color: #999;"><i class="fas fa-info-circle"></i> اختر وسيلة الدفع للاشتراك</div>';
        return;
    }
    
    const method = paymentMethodsWithIcons[selectedValue];
    paymentDisplay.innerHTML = `
        <div style="display: flex; align-items: center; gap: 15px; padding: 20px; background: linear-gradient(135deg, ${method.color}15 0%, ${method.color}05 100%); border-radius: 12px; border-right: 4px solid ${method.color}; animation: slideIn 0.3s ease; margin: 15px 0;">
            <div style="width: 80px; height: 60px; display: flex; align-items: center; justify-content: center; background: white; border-radius: 10px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); overflow: hidden;">
                <img src="${method.image}" alt="${method.label}" style="width: 100%; height: 100%; object-fit: contain; padding: 8px;">
            </div>
            <div style="flex: 1;">
                <p style="margin: 0; font-weight: 700; color: ${method.color}; font-size: 18px;">${method.label}</p>
                <p style="margin: 5px 0 0 0; font-size: 13px; color: #666;">
                    <i class="fas fa-check-circle" style="color: ${method.color};"></i> 
                    وسيلة الدفع المختارة للاشتراك الشهري
                </p>
            </div>
            <div style="font-size: 32px; color: ${method.color}; opacity: 0.2;">
                <i class="${method.icon}"></i>
            </div>
        </div>
    `;
}

// ===== إضافة CSS للأنيميشن =====
const animationStyle = document.createElement('style');
animationStyle.innerHTML = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(20px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
`;
document.head.appendChild(animationStyle);

// ===== وظائف التحقق من البيانات =====
function isArabicName(name) {
    const arabicRegex = /^[\u0600-\u06FF\s]+$/;
    return arabicRegex.test(name);
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function clearAuthErrors(errorIds) {
    errorIds.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = '';
        }
    });
}

// ===== وظائف قاعدة البيانات =====
function saveUserToDatabase(userData) {
    let allUsers = JSON.parse(localStorage.getItem('allUsers') || '[]');
    
    const existingUserIndex = allUsers.findIndex(u => 
        u.email === userData.email || u.phone === userData.phone
    );
    
    if (existingUserIndex !== -1) {
        allUsers[existingUserIndex] = userData;
    } else {
        allUsers.push(userData);
    }
    
    localStorage.setItem('allUsers', JSON.stringify(allUsers));
}

function validateUserLogin(identifier, password, userType) {
    const allUsers = JSON.parse(localStorage.getItem('allUsers') || '[]');
    
    return allUsers.find(user => 
        user.type === userType &&
        (user.email === identifier || user.phone === identifier) &&
        user.password === password
    );
}

// ===== إظهار/إخفاء كلمة المرور =====
function togglePasswordVisibility(inputId, button) {
    const input = document.getElementById(inputId);
    if (!input || !button) return;
    
    const icon = button.querySelector('i');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
        button.title = 'إخفاء كلمة المرور';
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
        button.title = 'إظهار كلمة المرور';
    }
}

// ===== التحقق الفوري من الإدخال =====
document.addEventListener('DOMContentLoaded', function() {
    // تهيئة طرق الدفع
    renderPaymentMethods();
    
    // إضافة مستمع لتحديث عرض طريقة الدفع
    const paymentSelect = document.getElementById('doctorSignUpPayment');
    if (paymentSelect) {
        paymentSelect.addEventListener('change', updatePaymentMethodDisplay);
    }
    
    // التحقق من حقول الأسماء أثناء الكتابة
    const nameInputs = [
        { id: 'patientSignInName', errorId: 'patientSignInNameError' },
        { id: 'patientSignUpName', errorId: 'patientSignUpNameError' },
        { id: 'doctorSignUpName', errorId: 'doctorSignUpNameError' }
    ];

    nameInputs.forEach(input => {
        const inputElement = document.getElementById(input.id);
        const errorElement = document.getElementById(input.errorId);
        
        if (inputElement) {
            inputElement.addEventListener('input', function() {
                const value = this.value.trim();
                
                if (value && !isArabicName(value)) {
                    if (errorElement) {
                        errorElement.textContent = 'الاسم يجب أن يكون بالعربية فقط';
                        errorElement.style.display = 'block';
                    }
                    inputElement.style.borderColor = '#ff6b6b';
                } else {
                    if (errorElement) {
                        errorElement.textContent = '';
                        errorElement.style.display = 'none';
                    }
                    inputElement.style.borderColor = '';
                }
            });

            inputElement.addEventListener('keypress', function(e) {
                const char = e.key;
                const arabicRegex = /[\u0600-\u06FF\s]/;
                
                if (e.ctrlKey || e.altKey || e.metaKey || 
                    char === 'Backspace' || char === 'Delete' || 
                    char === 'ArrowLeft' || char === 'ArrowRight' ||
                    char === 'Tab') {
                    return;
                }
                
                if (!arabicRegex.test(char)) {
                    e.preventDefault();
                    
                    const errorElement = document.getElementById(input.errorId);
                    if (errorElement) {
                        errorElement.textContent = 'الاسم يجب أن يكون بالعربية فقط';
                        errorElement.style.display = 'block';
                        
                        setTimeout(() => {
                            if (!inputElement.value || isArabicName(inputElement.value)) {
                                errorElement.textContent = '';
                                errorElement.style.display = 'none';
                            }
                        }, 2000);
                    }
                }
            });
        }
    });
});