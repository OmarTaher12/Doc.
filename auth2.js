//auth2.js
// ===== COMPLETE GOVERNORATES AND CITIES DATA =====
const governoratesAndCities = {
    'القاهرة': {
        icon: 'fas fa-city',
        cities: [
            'القاهرة الجديدة',
            'مصر الجديدة',
            'المعادي',
            'الجيزة',
            'حلوان',
            'شبرا',
            'الزاوية الحمراء',
            'عين شمس',
            'النزهة',
            'المقطم',
            'الدرج',
            'القصر العيني',
            'البساتين',
            'السيدة زينب',
            'الظاهر',
            'الفاتح',
            'باب الشعرية',
            'الساحة',
            'الدقي',
            'الهرم'
        ]
    },
    'الجيزة': {
        icon: 'fas fa-pyramid',
        cities: [
            'الجيزة',
            'الهرم',
            'السادس من أكتوبر',
            'الشيخ زايد',
            'أكتوبر',
            'العمرانية',
            'كرداسة',
            'الواحات البحرية',
            'الفيوم',
            'البدرشين',
            'أوسيم',
            'إمبابة'
        ]
    },
    'الإسكندرية': {
        icon: 'fas fa-water',
        cities: [
            'الإسكندرية',
            'برج العرب',
            'الدخيلة',
            'مارينا',
            'العجمي',
            'سيدي بشر',
            'محرم بك',
            'سموحة',
            'الإبراهيمية',
            'المنشية',
            'كفر عبده',
            'بدر الدين'
        ]
    },
    'المنوفية': {
        icon: 'fas fa-home',
        cities: [
            'شبين الكوم',
            'منوف',
            'أشمون',
            'الباجور',
            'قويسنا',
            'بركة السبع',
            'تلا',
            'السادات',
            'الشهداء',
            'حوصي',
            'قرين',
            'مويس'
        ]
    },
    'الشرقية': {
        icon: 'fas fa-building',
        cities: [
            'الزقازيق',
            'بنها',
            'العاشر من رمضان',
            'أبو حماد',
            'الحسينية',
            'القنطرة',
            'الدقهلية',
            'ههيا',
            'منيا القمح',
            'القرين',
            'الإبراهيمية',
            'فاقوس',
            'صان الحجر'
        ]
    },
    'البحيرة': {
        icon: 'fas fa-leaf',
        cities: [
            'دمنهور',
            'كفر الدوار',
            'إيتاي البارود',
            'شبراخيت',
            'رشيد',
            'الدلجة',
            'رياض',
            'النوبارية',
            'باجور',
            'وادي النطرون'
        ]
    },
    'الدقهلية': {
        icon: 'fas fa-trees',
        cities: [
            'المنصورة',
            'الدقهلية',
            'ميت غمر',
            'بلقاس',
            'طلخا',
            'السنبلاوين',
            'جمصة',
            'ديرب نجم',
            'منية النمل',
            'المنزلة',
            'الطيرة',
            'الجديدة'
        ]
    },
    'كفر الشيخ': {
        icon: 'fas fa-rural',
        cities: [
            'كفر الشيخ',
            'فوة',
            'سيدي سالم',
            'الرياح',
            'بيلا',
            'حامول',
            'مطوبس',
            'دسوق',
            'القلعة',
            'دمياط'
        ]
    },
    'دمياط': {
        icon: 'fas fa-anchor',
        cities: [
            'دمياط',
            'رأس البر',
            'الزرقا',
            'فارسكور',
            'الروضة',
            'السرو',
            'عزبة البرج'
        ]
    },
    'الغربية': {
        icon: 'fas fa-pagelines',
        cities: [
            'طنطا',
            'المحلة الكبرى',
            'سمنود',
            'قطور',
            'الحامول',
            'زفتى',
            'كفر الزيات',
            'سمطاي',
            'بسيون',
            'الدلجة'
        ]
    },
    'المنيا': {
        icon: 'fas fa-mountain',
        cities: [
            'المنيا',
            'بني حسن',
            'ملوي',
            'سمالوط',
            'ديروط',
            'أبو قرقاص',
            'بني مزار',
            'العدوة',
            'الفشن'
        ]
    },
    'أسيوط': {
        icon: 'fas fa-sun',
        cities: [
            'أسيوط',
            'منفلوط',
            'أبنوب',
            'الفيوم',
            'سوهاج',
            'القوصية',
            'ساحل سليم',
            'الغنايم',
            'ديروط'
        ]
    },
    'سوهاج': {
        icon: 'fas fa-mosque',
        cities: [
            'سوهاج',
            'أخميم',
            'البلينا',
            'جرجا',
            'طهطا',
            'دار السلام',
            'المراغة',
            'الكشح',
            'العسيرة'
        ]
    },
    'قنا': {
        icon: 'fas fa-monuments',
        cities: [
            'قنا',
            'نجع حمادي',
            'قفط',
            'الوقف',
            'دشنا',
            'الأقصر',
            'أرمنت',
            'إسنا'
        ]
    },
    'الأقصر': {
        icon: 'fas fa-crown',
        cities: [
            'الأقصر',
            'إسنا',
            'أرمنت',
            'البياضية',
            'الطود'
        ]
    },
    'أسوان': {
        icon: 'fas fa-gem',
        cities: [
            'أسوان',
            'كوم أمبو',
            'ادفو',
            'نصر',
            'الشلال',
            'دراو',
            'كلابشة'
        ]
    },
    'البحر الأحمر': {
        icon: 'fas fa-fish',
        cities: [
            'الغردقة',
            'القصير',
            'سفاجا',
            'مرسى علم',
            'البريقة',
            'مرسى مطروح',
            'الشلاتين'
        ]
    },
    'مطروح': {
        icon: 'fas fa-compass',
        cities: [
            'مطروح',
            'السلوم',
            'العلمين',
            'برنيس',
            'سيدي براني',
            'رومेل',
            'النجيلة'
        ]
    },
    'شمال سيناء': {
        icon: 'fas fa-peace',
        cities: [
            'العريش',
            'رفح',
            'الشيخ زويد',
            'بئر العبد',
            'نخل',
            'الحسنة',
            'القنطرة'
        ]
    },
    'جنوب سيناء': {
        icon: 'fas fa-mountain',
        cities: [
            'شرم الشيخ',
            'دهب',
            'نويبع',
            'طابا',
            'سانت كاترين',
            'أبو رديس',
            'أبو زنيمة'
        ]
    },
    'الفيوم': {
        icon: 'fas fa-water',
        cities: [
            'الفيوم',
            'طامية',
            'يوسف الصديق',
            'الرياض',
            'سنورس',
            'إطسا',
            'قاره',
            'الحمراوية'
        ]
    },
    'بني سويف': {
        icon: 'fas fa-village',
        cities: [
            'بني سويف',
            'الفشن',
            'الواسطى',
            'ببا',
            'سمسطا',
            'الحوامدية',
            'ناصر',
            'أهناسيا'
        ]
    },
    'الإسماعيلية': {
        icon: 'fas fa-bridge',
        cities: [
            'الإسماعيلية',
            'أبو سويف',
            'التل الكبير',
            'فايد',
            'القنطرة',
            'القاصمة',
            'بالحصافة'
        ]
    },
    'السويس': {
        icon: 'fas fa-oil',
        cities: [
            'السويس',
            'الأربعين',
            'الجناينة',
            'عتاقة'
        ]
    },
    'بورسعيد': {
        icon: 'fas fa-ship',
        cities: [
            'بورسعيد',
            'بورفؤاد',
            'الضواحي',
            'الشرقية'
        ]
    }
};

// ===== إدارة صفحة تسجيل الدخول =====
function showLoginPage() {
    const loginPage = document.getElementById('login-page');
    const nav = document.querySelector('nav');
    const homePage = document.getElementById('home-page');
    const doctorsPage = document.getElementById('doctors-page');
    const doctorDashboard = document.getElementById('doctor-dashboard');
    
    if (loginPage) loginPage.style.display = 'flex';
    if (nav) nav.style.display = 'none';
    if (homePage) homePage.style.display = 'none';
    if (doctorsPage) doctorsPage.style.display = 'none';
    if (doctorDashboard) doctorDashboard.style.display = 'none';
    
    window.scrollTo(0, 0);
}

// ===== التبديل بين تسجيل الدخول والتسجيل =====
function switchAuthMode(mode) {
    const patientDiv = document.getElementById('patient-signin-form');
    const doctorDiv = document.getElementById('doctor-signin-form');
    
    let activeDiv = null;
    if (patientDiv && patientDiv.style.display !== 'none') {
        activeDiv = patientDiv;
    } else if (doctorDiv && doctorDiv.style.display !== 'none') {
        activeDiv = doctorDiv;
    }
    
    if (!activeDiv) return;
    
    const signInForm = activeDiv.querySelector('#sign-in-form');
    const signUpForm = activeDiv.querySelector('#sign-up-form');
    const tabs = activeDiv.querySelectorAll('.auth-tab');
    
    if (mode === 'signin') {
        if (signInForm) signInForm.classList.add('active-auth-form');
        if (signUpForm) signUpForm.classList.remove('active-auth-form');
        if (tabs[0]) tabs[0].classList.add('active-tab');
        if (tabs[1]) tabs[1].classList.remove('active-tab');
    } else {
        if (signUpForm) signUpForm.classList.add('active-auth-form');
        if (signInForm) signInForm.classList.remove('active-auth-form');
        if (tabs[1]) tabs[1].classList.add('active-tab');
        if (tabs[0]) tabs[0].classList.remove('active-tab');
    }
    
}

// ===== اختيار نوع المستخدم =====
function selectUserType(type) {
    currentUserType = type;
    
    const buttons = document.querySelectorAll('.user-type-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    
    if (event && event.target) {
        const clickedBtn = event.target.closest('.user-type-btn');
        if (clickedBtn) clickedBtn.classList.add('active');
    }
    
    const patientDiv = document.getElementById('patient-signin-form');
    const doctorDiv = document.getElementById('doctor-signin-form');
    
    if (type === 'patient') {
        if (patientDiv) patientDiv.style.display = 'block';
        if (doctorDiv) doctorDiv.style.display = 'none';
    } else {
        if (doctorDiv) doctorDiv.style.display = 'block';
        if (patientDiv) patientDiv.style.display = 'none';
        populateGovernoratesDropdown();
    }
}

// ===== تسجيل دخول المريض =====
function patientSignIn(event) {
        event.preventDefault();    
    
    const name = document.getElementById('patientSignInName')?.value.trim();
    const phone = document.getElementById('patientSignInPhone')?.value.trim();
    const password = document.getElementById('patientSignInPassword')?.value.trim();
    
    if (!name || !phone || !password) {
        showAlert('الرجاء ملء جميع الحقول', 'warning', 4000);
        return false;
    }
    
    const allUsers = JSON.parse(localStorage.getItem('allUsers') || '[]');
    const user = allUsers.find(u => u.type === 'patient' && u.phone === phone && u.password === password);
    
    if (!user) {
        showAlert('بيانات الدخول غير صحيحة', 'error', 4000);
        return false;
    }
    
    currentUser = user;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    showAuthSuccessModal('مرحباً ' + name, 'تم تسجيل دخولك بنجاح');
    return false;
}

// ===== تسجيل مريض جديد =====
function patientSignUp(event) {
    event.preventDefault();    
    const name = document.getElementById('patientSignUpName')?.value.trim();
    const phone = document.getElementById('patientSignUpPhone')?.value.trim();
    const email = document.getElementById('patientSignUpEmail')?.value.trim();
    const password = document.getElementById('patientSignUpPassword')?.value.trim();
    
    if (!name || !phone || !email || !password) {
        showAlert('الرجاء ملء جميع الحقول', 'warning', 4000);
        return false;
    }
    
    const allUsers = JSON.parse(localStorage.getItem('allUsers') || '[]');
    if (allUsers.find(u => u.phone === phone || u.email === email)) {
        showAlert('الحساب موجود بالفعل', 'error', 4000);
        return false;
    }
    
    currentUser = {
        type: 'patient',
        name, phone, email, password,
        registrationTime: new Date().toISOString(),
        bookings: []
    };
    
    allUsers.push(currentUser);
    localStorage.setItem('allUsers', JSON.stringify(allUsers));
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    showAuthSuccessModal('أهلاً ' + name, 'تم إنشاء حسابك بنجاح');
    return false;
}

// ===== تسجيل دخول الطبيب =====
function doctorSignIn(event) {
    event.preventDefault();    
    const email = document.getElementById('doctorSignInEmail')?.value.trim();
    const password = document.getElementById('doctorSignInPassword')?.value.trim();
    
    if (!email || !password) {
        showAlert('الرجاء ملء جميع الحقول', 'warning', 4000);
        return false;
    }
    
    const allUsers = JSON.parse(localStorage.getItem('allUsers') || '[]');
    const user = allUsers.find(u => u.type === 'doctor' && u.email === email && u.password === password);
    
    if (!user) {
        showAlert('بيانات الدخول غير صحيحة', 'error', 4000);
        return false;
    }
    
    currentUser = user;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    showAuthSuccessModal('مرحباً د. ' + user.name, 'تم تسجيل دخولك بنجاح');
    return false;
}

// ===== تسجيل طبيب جديد =====
function doctorSignUp(event) {
    event.preventDefault();
    event.stopPropagation(); // ✅ منع تكرار التنفيذ
    
    // ✅ منع الضغط المتكرر
    const submitBtn = event.target.querySelector('button[type="submit"]');
    if (submitBtn && submitBtn.disabled) return false;
    if (submitBtn) submitBtn.disabled = true;
    
    console.log('🚀 doctorSignUp called');
    
    const name = document.getElementById('doctorSignUpName')?.value.trim();
    const phone = document.getElementById('doctorSignUpPhone')?.value.trim();
    const email = document.getElementById('doctorSignUpEmail')?.value.trim();
    const department = document.getElementById('doctorSignUpDepartment')?.value;
    const bio = document.getElementById('doctorSignUpBio')?.value.trim();
    const governorate = document.getElementById('doctorSignUpGovernorate')?.value;
    const city = document.getElementById('doctorSignUpCity')?.value;
    const address = document.getElementById('doctorSignUpAddress')?.value.trim();
    const paymentMethod = document.getElementById('doctorSignUpPayment')?.value;
    const password = document.getElementById('doctorSignUpPassword')?.value.trim();
    const photoInput = document.getElementById('doctorSignUpPhoto');
    
    console.log('📋 Form data:', {name, phone, email, department, governorate, city});
    
    if (!name || !phone || !email || !department || !bio || !governorate || !city || !address || !paymentMethod || !password) {
        showAlert('الرجاء ملء جميع الحقول المطلوبة', 'warning', 4000);
        if (submitBtn) submitBtn.disabled = false; // ✅ إعادة تفعيل الزر
        return false;
    }
    
    const allUsers = JSON.parse(localStorage.getItem('allUsers') || '[]');
    if (allUsers.find(u => u.email === email)) {
        showAlert('الحساب موجود بالفعل', 'error', 4000);
        if (submitBtn) submitBtn.disabled = false; // ✅ إعادة تفعيل الزر
        return false;
    }
    
    const prices = {
        generalCheck: parseInt(document.getElementById('doctorSignUpGeneralCheckPrice')?.value || 150),
        specializedCheck: parseInt(document.getElementById('doctorSignUpSpecializedCheckPrice')?.value || 250),
        followUp: parseInt(document.getElementById('doctorSignUpFollowUpPrice')?.value || 100),
        consultation: parseInt(document.getElementById('doctorSignUpConsultationPrice')?.value || 200),
        tests: parseInt(document.getElementById('doctorSignUpTestsPrice')?.value || 300)
    };
    
    // ✅ حل مشكلة الصورة - تصغير الصورة قبل الحفظ
    if (photoInput?.files?.[0]) {
        const file = photoInput.files[0];
        
        // ✅ التحقق من حجم الملف (أقل من 500KB)
        if (file.size > 500000) {
            showAlert('الصورة كبيرة جداً! الرجاء اختيار صورة أصغر من 500KB', 'warning', 4000);
            if (submitBtn) submitBtn.disabled = false;
            return false;
        }
        
        const reader = new FileReader();
        reader.onload = (e) => {
            // ✅ تصغير الصورة
            const img = new Image();
            img.onload = function() {
                const canvas = document.createElement('canvas');
                const MAX_WIDTH = 200;
                const MAX_HEIGHT = 200;
                let width = img.width;
                let height = img.height;
                
                if (width > height) {
                    if (width > MAX_WIDTH) {
                        height *= MAX_WIDTH / width;
                        width = MAX_WIDTH;
                    }
                } else {
                    if (height > MAX_HEIGHT) {
                        width *= MAX_HEIGHT / height;
                        height = MAX_HEIGHT;
                    }
                }
                
                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);
                
                // ✅ تحويل لـ base64 بجودة منخفضة
                const compressedPhoto = canvas.toDataURL('image/jpeg', 0.6);
                
                completeDoctorRegistration(name, phone, email, department, paymentMethod, bio, password, compressedPhoto, governorate, city, address, prices);
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    } else {
        completeDoctorRegistration(name, phone, email, department, paymentMethod, bio, password, null, governorate, city, address, prices);
    }
    
    return false;
}
function completeDoctorRegistration(name, phone, email, department, paymentMethod, bio, password, photoData, governorate, city, address, prices) {
    console.log('✅ Completing registration...');
    
    currentUser = {
        type: 'doctor',
        name, phone, email, department, paymentMethod, bio, password,
        photo: photoData, // ✅ دلوقتي الصورة مضغوطة
        clinicGovernorate: governorate,
        clinicCity: city,
        clinicAddress: address,
        subscriptionStatus: 'active',
        subscriptionStartDate: new Date().toISOString(),
        subscriptionEndDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        clinicHours: '08:00-18:00',
        workingDays: ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء'],
        bookings: [],
        clinicName: `عيادة ${department} - ${name}`,
        consultationPrices: prices,
        registrationTime: new Date().toISOString()
    };
    
    try {
        const allUsers = JSON.parse(localStorage.getItem('allUsers') || '[]');
        allUsers.push(currentUser);
        localStorage.setItem('allUsers', JSON.stringify(allUsers));
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        console.log('✅ Registration complete!');
        showAuthSuccessModal('أهلاً د. ' + name, 'تم تفعيل اشتراكك بنجاح!');
    } catch (error) {
        console.error('❌ Storage error:', error);
        
        if (error.name === 'QuotaExceededError') {
            showAlert('مساحة التخزين ممتلئة! حاول بدون صورة أو امسح البيانات القديمة', 'error', 5000);
        } else {
            showAlert('حدث خطأ في التسجيل', 'error', 4000);
        }
        
        // ✅ إعادة تفعيل الزر
        const submitBtn = document.querySelector('button[type="submit"]');
        if (submitBtn) submitBtn.disabled = false;
    }
}

// ===== عرض نافذة النجاح =====
function showAuthSuccessModal(title, message) {
    const modal = document.createElement('div');
    modal.className = 'success-modal';
    modal.style.display = 'flex';
    modal.style.zIndex = '9999';
    modal.innerHTML = `
        <div class="success-content">
            <div class="success-icon">✓</div>
            <h2>${title}</h2>
            <p>${message}</p>
            <button class="close-success-btn" onclick="this.closest('.success-modal').remove(); redirectAfterAuth();">
                المتابعة
            </button>
        </div>
    `;
    document.body.appendChild(modal);
}

// ===== إعادة التوجيه بعد النجاح =====
function redirectAfterAuth() {
    const loginPage = document.getElementById('login-page');
    const nav = document.querySelector('nav');
    const homePage = document.getElementById('home-page');
    
    if (loginPage) loginPage.style.display = 'none';
    if (nav) nav.style.display = 'flex';
    
    updateNavForUser();
    
    if (currentUser?.type === 'doctor') {
        showDoctorDashboard();
    } else {
        if (homePage) homePage.style.display = 'block';
        renderDepartments();
    }
    
    window.scrollTo(0, 0);
}

// ===== POPULATE GOVERNORATES =====
function populateGovernoratesDropdown() {
    const select = document.getElementById('doctorSignUpGovernorate');
    if (!select) return;
    
    console.log('✅ Populating governorates...');
    select.innerHTML = '<option value="">اختر المحافظة</option>';
    
    for (let gov in governoratesAndCities) {
        const option = document.createElement('option');
        option.value = gov;
        option.textContent = gov;
        select.appendChild(option);
    }
}

// ===== UPDATE CITIES =====
function updateCitiesDropdown() {
    const govSelect = document.getElementById('doctorSignUpGovernorate');
    const citySelect = document.getElementById('doctorSignUpCity');
    
    if (!govSelect || !citySelect) return;
    
    const gov = govSelect.value;
    
    if (!gov) {
        citySelect.innerHTML = '<option value="">اختر المحافظة أولاً</option>';
        citySelect.disabled = true;
        return;
    }
    
    const cities = governoratesAndCities[gov]?.cities || [];
    citySelect.innerHTML = '<option value="">اختر المدينة</option>';
    
    cities.forEach(city => {
        const option = document.createElement('option');
        option.value = city;
        option.textContent = city;
        citySelect.appendChild(option);
    });
    
    citySelect.disabled = false;
}

// ===== UPDATE NAV FOR USER =====
function updateNavForUser() {
    if (!currentUser) return;
    
    const navButtons = document.querySelector('.nav-buttons');
    if (!navButtons) return;
    
    const oldMenu = document.querySelector('.user-menu');
    if (oldMenu) oldMenu.remove();
    
    const userMenu = document.createElement('div');
    userMenu.className = 'user-menu';
    userMenu.innerHTML = `
        <button class="user-profile-btn" onclick="showUserProfile()">
            <i class="fa-solid fa-user-circle"></i>
            <span>${currentUser.name}</span>
        </button>
        <button class="logout-btn" onclick="logoutUser()">
            <i class="fa-solid fa-sign-out-alt"></i>
        </button>
    `;
    
    navButtons.appendChild(userMenu);
}

// ===== LOGOUT =====
function logoutUser() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    showAlert('تم تسجيل خروجك', 'success', 3000);
    setTimeout(() => showLoginPage(), 500);
}

// ===== CHECK USER LOGIN =====
function checkUserLogin() {
    const saved = localStorage.getItem('currentUser');
    
    if (saved) {
        currentUser = JSON.parse(saved);
        
        const loginPage = document.getElementById('login-page');
        const nav = document.querySelector('nav');
        
        if (loginPage) loginPage.style.display = 'none';
        if (nav) nav.style.display = 'flex';
        
        updateNavForUser();
        
        if (currentUser.type === 'doctor') {
            showDoctorDashboard();
        } else {
            showHome();
        }
    } else {
        showLoginPage();
    }
}

// ===== INIT =====
setTimeout(() => {
    console.log('🚀 Initializing governorates...');
    populateGovernoratesDropdown();
}, 500);

