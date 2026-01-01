//navigation.js
// ===== DEPARTMENTS AND NAVIGATION =====
function renderDepartments() {
    const grid = document.getElementById('departments-grid');
    if (!grid) return;

    grid.innerHTML = '';

    const deptIcons = {
        'باطنة': 'fa-solid fa-heart-pulse',
        'عظام': 'fa-solid fa-bone',
        'أطفال': 'fa-solid fa-baby',
        'جلدية': 'fa-solid fa-spa',
        'قلب': 'fa-solid fa-heartbeat',
        'أسنان': 'fa-solid fa-tooth',
        'عيون': 'fa-solid fa-eye',
        'أنف وأذن وحنجرة': 'fa-solid fa-ear-listen',
        'الأعصاب': 'fa-solid fa-brain',
        'نساء وولادة': 'fa-solid fa-person-pregnant'
    };

    for (let dept in data) {
        const card = document.createElement('div');
        card.className = 'dept-card';
        
        const iconClass = deptIcons[dept] || 'fa-solid fa-hospital';
        
        card.innerHTML = `
            <div class="dept-icon">
                <i class="${iconClass}"></i>
            </div>
            <h4>${dept}</h4>
        `;
        
        card.onclick = function() {
            showDoctors(dept);
        };
        grid.appendChild(card);
    }
}

function showDoctors(dept) {
    const homePage = document.getElementById('home-page');
    const doctorDashboard = document.getElementById('doctor-dashboard');
    const doctorsPage = document.getElementById('doctors-page');
    const backBtn = document.querySelector('.back-btn');

    if (homePage) homePage.style.display = 'none';
    if (doctorDashboard) doctorDashboard.style.display = 'none';
    if (doctorsPage) doctorsPage.style.display = 'block';
    if (backBtn) backBtn.style.display = 'inline-block';

    window.scrollTo(0, 0);

    const selectedDept = document.getElementById('selected-dept');
    if (selectedDept) selectedDept.textContent = 'قسم ' + dept;

    const doctorsGrid = document.getElementById('doctors-grid');
    if (!doctorsGrid) return;

    doctorsGrid.innerHTML = '';

    const doctors = data[dept].doctors;

    for (let i = 0; i < doctors.length; i++) {
        const doctor = doctors[i];
        const card = document.createElement('div');
        card.className = 'doctor-card';
        
        const html = `
            <div class="doctor-image">
                <img src="${doctor.image}" alt="د. ${doctor.name}">
            </div>
            <div class="doctor-info">
                <h4>د. ${doctor.name}</h4>
                <p class="doctor-speciality">${doctor.speciality}</p>
                <p class="doctor-description">${doctor.description}</p>
                <div class="doctor-extra">${doctor.extra}</div>
                <div class="doctor-buttons">
                    <a href="javascript:void(0);" class="book-btn" onclick="bookDoctor('د. ${doctor.name}', '${dept}')">حجز موعد</a>
                    <a href="javascript:void(0);" class="view-btn" onclick="viewDoctor('د. ${doctor.name}', '${dept}')">عرض الملف</a>
                </div>
            </div>
        `;
        
        card.innerHTML = html;
        doctorsGrid.appendChild(card);
    }
}

function showDepartments() {
    const homePage = document.getElementById('home-page');
    const doctorDashboard = document.getElementById('doctor-dashboard');
    const doctorsPage = document.getElementById('doctors-page');
    const backBtn = document.querySelector('.back-btn');

    if (homePage) homePage.style.display = 'block';
    if (doctorDashboard) doctorDashboard.style.display = 'none';
    if (doctorsPage) doctorsPage.style.display = 'none';
    if (backBtn) backBtn.style.display = 'none';

    renderDepartments();
    window.scrollTo(0, 0);
}

function showHome() {
    const homePage = document.getElementById('home-page');
    const doctorDashboard = document.getElementById('doctor-dashboard');
    const doctorsPage = document.getElementById('doctors-page');
    const backBtn = document.querySelector('.back-btn');

    if (homePage) homePage.style.display = 'block';
    if (doctorDashboard) doctorDashboard.style.display = 'none';
    if (doctorsPage) doctorsPage.style.display = 'none';
    if (backBtn) backBtn.style.display = 'none';

    renderDepartments();
    window.scrollTo(0, 0);
}

function goToHome() {
    if (!currentUser) return;
    showHome();
}

// ===== DEPARTMENTS DROPDOWN =====
function toggleDepartmentsDropdown() {
    const menu = document.getElementById('departmentsMenu');
    if (menu) {
        menu.classList.toggle('show');
    }
}

function populateDepartmentsMenu() {
    const menu = document.getElementById('departmentsMenu');
    if (!menu) return;
    
    menu.innerHTML = '';
    
    const deptData = {
        'باطنة': 'fa-solid fa-heart-pulse',
        'عظام': 'fa-solid fa-bone',
        'أطفال': 'fa-solid fa-baby',
        'جلدية': 'fa-solid fa-spa',
        'قلب': 'fa-solid fa-heartbeat',
        'أسنان': 'fa-solid fa-tooth',
        'عيون': 'fa-solid fa-eye',
        'أنف وأذن وحنجرة': 'fa-solid fa-ear-listen',
        'الأعصاب': 'fa-solid fa-brain',
        'نساء وولادة': 'fa-solid fa-person-pregnant'
    };
    
    for (let dept in deptData) {
        const item = document.createElement('a');
        item.className = 'dept-menu-item';
        item.innerHTML = `<i class="${deptData[dept]}"></i> ${dept}`;
        item.onclick = function() {
            showDoctors(dept);
            menu.classList.remove('show');
        };
        menu.appendChild(item);
    }
}

document.addEventListener('click', function(event) {
    const deptBtn = document.querySelector('.departments-btn');
    const menu = document.getElementById('departmentsMenu');
    
    if (deptBtn && menu && !event.target.closest('.departments-dropdown')) {
        menu.classList.remove('show');
    }
});

// ===== SEARCH FUNCTIONS =====
function initializeAllDoctors() {
    allDoctors = [];
    for (let dept in data) {
        data[dept].doctors.forEach(doctor => {
            allDoctors.push({
                ...doctor,
                department: dept,
                fullName: `د. ${doctor.name}`
            });
        });
    }
}

function doSearch() {
    const searchBox = document.querySelector('.search-box');

    if (!searchBox) return;
    searchBox.focus();

    const query = searchBox.value.trim().toLowerCase();
    const resultsDiv = document.getElementById('searchResults');
    const clearBtn = document.querySelector('.search-clear-btn');

    if (query.length === 0) {
        if (resultsDiv) resultsDiv.style.display = 'none';
        if (clearBtn) clearBtn.style.display = 'none';
        return;
    }

    if (clearBtn) clearBtn.style.display = 'block';

    let results = [];
    for (let doc of allDoctors) {
        if (doc.name.toLowerCase().includes(query) ||
            doc.speciality.toLowerCase().includes(query) ||
            doc.department.toLowerCase().includes(query)) {
            results.push(doc);
        }
    }

    displaySearchDropdown(results, query);
}

function displaySearchDropdown(results, query) {
    const resultsDiv = document.getElementById('searchResults');
    if (!resultsDiv) return;

    if (results.length === 0) {
        resultsDiv.innerHTML = `<div class="search-no-results"><i class="fas fa-search"></i> لم يتم العثور على نتائج</div>`;
        resultsDiv.style.display = 'block';
        return;
    }

    // ✅ الحد الأقصى 5 نتائج فقط
    const limitedResults = results.slice(0, 5);

    let html = '';
    for (let doc of limitedResults) {
        html += `
            <div class="search-result-item" onclick="selectDoctor('د. ${doc.name}')">
                <div class="search-result-name"><i class="fas fa-user-md"></i> د. ${doc.name}</div>
                <div class="search-result-specialty">${doc.speciality}</div>
                <div class="search-result-dept"><i class="fas fa-hospital"></i> قسم: ${doc.department}</div>
            </div>
        `;
    }

 

    resultsDiv.innerHTML = html;
    resultsDiv.style.display = 'block';
}

function showAllSearchResults(query) {
    let allResults = [];
    const lowerQuery = query.toLowerCase();
    
    for (let doc of allDoctors) {
        if (doc.name.toLowerCase().includes(lowerQuery) ||
            doc.speciality.toLowerCase().includes(lowerQuery) ||
            doc.department.toLowerCase().includes(lowerQuery)) {
            allResults.push(doc);
        }
    }

    const resultsDiv = document.getElementById('searchResults');
    if (!resultsDiv) return;

    let html = `
        <div class="search-all-results-header">
            <h4>نتائج البحث: "${query}" (${allResults.length})</h4>
            <button onclick="closeSearchResults()" class="search-close-all">
                <i class="fa-solid fa-xmark"></i>
            </button>
        </div>
    `;

    for (let doc of allResults) {
        html += `
            <div class="search-result-item" onclick="selectDoctorFromSearch('${doc.name}', '${doc.department}')">
                <div class="search-result-name">د. ${doc.name}</div>
                <div class="search-result-specialty">${doc.speciality}</div>
                <div class="search-result-dept">قسم: ${doc.department}</div>
            </div>
        `;
    }

    resultsDiv.innerHTML = html;
    resultsDiv.style.display = 'block';
    resultsDiv.classList.add('show-all-mode');
}

function closeSearchResults() {
    const resultsDiv = document.getElementById('searchResults');
    const searchBox = document.querySelector('.search-box');
    const clearBtn = document.querySelector('.search-clear-btn');
    
    if (resultsDiv) {
        resultsDiv.style.display = 'none';
        resultsDiv.classList.remove('show-all-mode');
    }
    if (searchBox) searchBox.value = '';
    if (clearBtn) clearBtn.style.display = 'none';
}

function selectDoctorFromSearch(doctorName, department) {
    closeSearchResults();
    viewDoctor('د. ' + doctorName, department);
}

function selectDoctor(doctorName) {
    const resultsDiv = document.getElementById('searchResults');
    const searchBox = document.querySelector('.search-box');
    const clearBtn = document.querySelector('.search-clear-btn');

    if (resultsDiv) resultsDiv.style.display = 'none';
    if (searchBox) searchBox.value = '';
    if (clearBtn) clearBtn.style.display = 'none';

    // ✅ البحث عن القسم الصحيح للدكتور
    let doctorDept = '';
    for (let dept in data) {
        const doctor = data[dept].doctors.find(d => 'د. ' + d.name === doctorName);
        if (doctor) {
            doctorDept = dept;
            break;
        }
    }

    viewDoctor(doctorName, doctorDept); // ✅ هيفتح الملف دلوقتي
}

function clearSearch() {
    const searchBox = document.querySelector('.search-box');
    const resultsDiv = document.getElementById('searchResults');
    const clearBtn = document.querySelector('.search-clear-btn');

    if (searchBox) searchBox.value = '';
    if (resultsDiv) resultsDiv.style.display = 'none';
    if (clearBtn) clearBtn.style.display = 'none';
}

// ===== CONTACT FORM =====
function openContactModal() {
    const modal = document.createElement('div');
    modal.id = 'contactModal';
    modal.className = 'modal';
    modal.style.display = 'block';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>تواصل معنا</h2>
                <button class="close-btn" onclick="closeContactModal()">&times;</button>
            </div>
            
            <form onsubmit="event.preventDefault(); submitContactForm();">
                <div class="form-group">
                    <label for="contactName">الاسم الكامل *</label>
                    <input type="text" id="contactName" placeholder="اسمك الكامل" required>
                </div>
                
                <div class="form-group">
                    <label for="contactEmail">البريد الإلكتروني *</label>
                    <input type="email" id="contactEmail" placeholder="example@email.com" required>
                </div>
                
                <div class="form-group">
                    <label for="contactPhone">رقم الهاتف *</label>
                    <input type="tel" id="contactPhone" placeholder="01012345678" required>
                </div>
                
                <div class="form-group">
                    <label for="contactSubject">الموضوع *</label>
                    <select id="contactSubject" required>
                        <option value="">اختر الموضوع</option>
                        <option value="استفسار عام">استفسار عام</option>
                        <option value="مشكلة تقنية">مشكلة تقنية</option>
                        <option value="شكوى">شكوى</option>
                        <option value="اقتراح">اقتراح</option>
                        <option value="طلب دعم">طلب دعم</option>
                    </select>
                </div>
                
                <div class="form-group">
                    <label for="contactMessage">الرسالة *</label>
                    <textarea id="contactMessage" placeholder="اكتب رسالتك هنا..." required style="min-height: 150px;"></textarea>
                </div>
                
                <div class="form-buttons">
                    <button type="button" class="cancel-btn" onclick="closeContactModal()">إلغاء</button>
                    <button type="submit" class="submit-btn">إرسال الرسالة</button>
                </div>
            </form>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    if (currentUser) {
        document.getElementById('contactName').value = currentUser.name || '';
        document.getElementById('contactEmail').value = currentUser.email || '';
        document.getElementById('contactPhone').value = currentUser.phone || '';
    }
}

function closeContactModal() {
    const modal = document.getElementById('contactModal');
    if (modal) {
        const inputs = modal.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.value = '';
        });
        modal.remove();
    }
}

function submitContactForm() {
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const phone = document.getElementById('contactPhone').value.trim();
    const subject = document.getElementById('contactSubject').value;
    const message = document.getElementById('contactMessage').value.trim();
    
    if (!name || !email || !phone || !subject || !message) {
        showAlert('الرجاء ملء جميع الحقول المطلوبة', 'warning', 4000);
        return;
    }
    
    const contactData = {
        name: name,
        email: email,
        phone: phone,
        subject: subject,
        message: message,
        date: new Date().toISOString()
    };
    
    let contactMessages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
    contactMessages.push(contactData);
    localStorage.setItem('contactMessages', JSON.stringify(contactMessages));
    
    closeContactModal();
    
    const successModal = document.createElement('div');
    successModal.className = 'success-modal';
    successModal.style.display = 'flex';
    successModal.innerHTML = `
        <div class="success-content">
            <div class="success-icon">✓</div>
            <h2>تم إرسال رسالتك بنجاح!</h2>
            <p>شكراً لتواصلك معنا. سنقوم بالرد عليك في أقرب وقت ممكن.</p>
            <button class="close-success-btn" onclick="this.closest('.success-modal').remove();">حسناً</button>
        </div>
    `;
    document.body.appendChild(successModal);
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    applyDarkMode();
    initializeAllDoctors();
    renderDepartments();
    populateDepartmentsMenu();
    checkUserLogin();

    const searchBox = document.querySelector('.search-box');
    if (searchBox) {
        searchBox.addEventListener('input', doSearch);
        searchBox.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') doSearch();
        });
        
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.search-container')) {
                const resultsDiv = document.getElementById('searchResults');
                if (resultsDiv) {
                    resultsDiv.style.display = 'none';
                }
            }
        });
    }

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();
});

// ===== FOOTER LINKS FUNCTIONS =====
function openPrivacyPolicy() {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'block';
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 700px; max-height: 80vh; overflow-y: auto;">
            <div class="modal-header">
                <h2>سياسة الخصوصية</h2>
                <button class="close-btn" onclick="this.closest('.modal').remove();">&times;</button>
            </div>
            
            <div style="padding: 20px; line-height: 1.8; color: #333;">
                <h3>1. جمع البيانات</h3>
                <p>نحن نجمع بيانات شخصية مثل الاسم ورقم الهاتف والبريد الإلكتروني لأغراض حجز المواعيد وتقديم الخدمات.</p>
                
                <h3>2. استخدام البيانات</h3>
                <p>تُستخدم بياناتك فقط لتحسين خدماتنا والتواصل معك بخصوص حجوزاتك وتحديثات الموقع.</p>
                
                <h3>3. حماية البيانات</h3>
                <p>نحن نحافظ على سرية بيانات المستخدمين ولا نشاركها مع أطراف ثالثة دون موافقتك.</p>
                
                <h3>4. الكوكيز</h3>
                <p>يستخدم الموقع تقنيات التخزين المحلي لتحسين تجربة المستخدم.</p>
                
                <h3>5. الحقوق</h3>
                <p>لديك الحق في طلب حذف بيانات حسابك في أي وقت بالتواصل معنا.</p>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

function openTermsOfService() {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'block';
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 700px; max-height: 80vh; overflow-y: auto;">
            <div class="modal-header">
                <h2>شروط الاستخدام</h2>
                <button class="close-btn" onclick="this.closest('.modal').remove();">&times;</button>
            </div>
            
            <div style="padding: 20px; line-height: 1.8; color: #333;">
                <h3>1. الاستخدام المقبول</h3>
                <p>يجب استخدام الموقع بطريقة قانونية ومسؤولة ولا تضر بالآخرين.</p>
                
                <h3>2. حسابات المستخدمين</h3>
                <p>أنت مسؤول عن سرية كلمة مرورك وأي نشاط يتم من خلال حسابك.</p>
                
                <h3>3. محتوى المستخدمين</h3>
                <p>التقييمات والتعليقات يجب أن تكون حقيقية وليست مسيئة أو تحتوي على معلومات خاصة.</p>
                
                <h3>4. الحجوزات والمواعيد</h3>
                <p>الموقع وسيط بين المرضى والدكاترة، ولا يتحمل مسؤولية الخدمات الطبية.</p>
                
                <h3>5. التعديلات</h3>
                <p>نحتفظ بحق تعديل الشروط في أي وقت مع إشعار المستخدمين.</p>
                
                <h3>6. المسؤولية</h3>
                <p>الموقع يُقدم "كما هو" دون ضمانات صريحة أو ضمنية.</p>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

function openFAQ() {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'block';
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 700px; max-height: 80vh; overflow-y: auto;">
            <div class="modal-header">
                <h2>الأسئلة الشائعة</h2>
                <button class="close-btn" onclick="this.closest('.modal').remove();">&times;</button>
            </div>
            
            <div style="padding: 20px; line-height: 1.8; color: #333;">
                <h3>❓ كيف أحجز موعد؟</h3>
                <p>اختر التخصص المطلوب، ثم اختر الدكتور، ثم اضغط "حجز موعد" واملأ البيانات المطلوبة.</p>
                
                <h3>❓ هل يمكن تعديل الموعد؟</h3>
                <p>نعم، يمكنك تعديل موعدك من خلال ملفك الشخصي قبل 24 ساعة من الموعد.</p>
                
                <h3>❓ ما هي طرق الدفع؟</h3>
                <p>الدفع يكون في العيادة مباشرة عند الحضور. لا تدفع أي مبلغ عبر الموقع.</p>
                
                <h3>❓ ماذا إذا تأخرت عن الموعد؟</h3>
                <p>يرجى الاتصال بالدكتور فوراً على الرقم المعطى لك لتأجيل الموعد.</p>
                
                <h3>❓ كيف أترك تقييم؟</h3>
                <p>بعد مشاهدة ملف الدكتور، يمكنك اترك تقييماً وتعليقاً عن تجربتك.</p>
                
                <h3>❓ هل بيانات حسابي آمنة؟</h3>
                <p>نعم، نحن نحافظ على سرية بيانات المستخدمين ولا نشاركها مع أحد.</p>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}
