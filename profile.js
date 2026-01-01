//profile.js
// ===== USER PROFILE FUNCTIONS =====
function showUserProfile() {
    if (!currentUser) return;
    
    const profileHTML = currentUser.type === 'patient' 
        ? createPatientProfileModal()
        : createDoctorProfileModal();
    
    const modal = document.createElement('div');
    modal.className = 'profile-modal';
    modal.style.display = 'flex';
    modal.innerHTML = profileHTML;
    modal.onclick = (e) => {
        if (e.target === modal) modal.remove();
    };
    document.body.appendChild(modal);
}

function createPatientProfileModal() {
    // ✅ التأكد من تحديث البيانات
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
    }
    
    const loginDate = new Date(currentUser.loginTime || currentUser.registrationTime).toLocaleDateString('ar-EG');
    const bookingsCount = currentUser.bookings ? currentUser.bookings.length : 0;
    
    console.log('📊 Current bookings count:', bookingsCount);
    console.log('📋 Bookings data:', currentUser.bookings);
    
    let bookingsHTML = '';
    if (bookingsCount > 0) {
        bookingsHTML = currentUser.bookings.map((booking, index) => {
            // ✅ تنسيق التاريخ بشكل صحيح
            let dateText = 'غير محدد';
            try {
                if (booking.appointmentDate) {
                    const parts = booking.appointmentDate.split('-');
                    const dateObj = new Date(parts[0], parts[1] - 1, parts[2]);
                    dateText = dateObj.toLocaleDateString('ar-EG', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                    });
                }
            } catch (e) {
                dateText = booking.appointmentDate;
            }
            
            const timeText = booking.appointmentTime 
                ? convertTo12HourFormat(booking.appointmentTime)
                : 'غير محدد';
            
                    return `
                        <div class="patient-booking-item" data-booking-id="${booking.bookingId}">
                            <div class="booking-info">
                                <h4>${booking.doctorName}</h4>
                                <p>📅 التاريخ: ${dateText}</p>
                                <p>⏰ الوقت: ${timeText}</p>
                                <p>🏥 التخصص: ${booking.department}</p>
                                <p>📋 نوع الكشف: ${booking.specialization}</p>
                                <p>💰 السعر: ${booking.consultationPrice} جنيه</p>
                                <p class="booking-status status-${booking.status === 'مؤكد' ? 'confirmed' : 'cancelled'}">
                                    ${booking.status}
                                </p>
                            </div>
                            <div class="booking-actions" style="display: flex; gap: 8px;">
                                <button class="edit-booking-btn" onclick="editBooking('${booking.bookingId}')" title="تعديل الحجز" style="background: #0066cc; color: white; border: none; padding: 8px 12px; border-radius: 6px; cursor: pointer; transition: 0.3s;">
                                    <i class="fa-solid fa-pen"></i>
                                </button>
                                <button class="cancel-booking-btn" onclick="cancelBooking('${booking.bookingId}')" title="إلغاء الحجز" style="background: #f44336; color: white; border: none; padding: 8px 12px; border-radius: 6px; cursor: pointer; transition: 0.3s;">
                                    <i class="fa-solid fa-times"></i>
                                </button>
                            </div>
                        </div>
                    `;}).join(''); }
                     else { bookingsHTML = '<p style="text-align: center; color: #999;">لا توجد حجوزات</p>'; }
                    return `
                        <div class="profile-content" style="max-width: 700px;">
                            <div class="profile-header">
                                <h2>ملفي الشخصي</h2>
                                <div style="display: flex; gap: 10px;">
                                    <button class="settings-btn" onclick="openPatientSettingsModal()" title="تعديل الملف الشخصي">
                                        <i class="fa-solid fa-gear"></i> تعديل
                                    </button>
                                    <button class="profile-close-btn" onclick="this.closest('.profile-modal').remove();">&times;</button>
                                </div>
                            </div>
                            <div class="profile-body" style="max-height: 70vh; overflow-y: auto;">
                                <div class="profile-info">
                                    <i class="fa-solid fa-user-injured" style="font-size: 50px; color: #0066cc; margin-bottom: 15px;"></i>
                                    <h3>${currentUser.name}</h3>
                                    <p style="color: #666;">مريض</p>
                                </div>
                                
                        <div class="profile-details">
                            <div class="detail-item">
                                <h4>📱 رقم الهاتف</h4>
                                <p>${currentUser.phone}</p>
                            </div>
                            <div class="detail-item">
                                <h4>📅 تاريخ الانضمام</h4>
                                <p>${loginDate}</p>
                            </div>
                            <div class="detail-item">
                                <h4>📦 عدد الحجوزات</h4>
                                <p>${bookingsCount}</p>
                            </div>
                        </div>
                        
                        <div class="patient-bookings-section">
                            <h3 style="color: #0066cc; margin-bottom: 20px; text-align: center;">حجوزاتي</h3>
                            <div class="patient-bookings-list">
                                ${bookingsHTML}
                            </div>
                        </div>
                        
                        <button class="profile-book-btn" onclick="this.closest('.profile-modal').remove(); showHome();">
                            العودة للموقع
                        </button>
                    </div>
                </div>
            `;
}
// ===== فتح نافذة تعديل بيانات المريض =====
function openPatientSettingsModal() {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'block';
    modal.style.zIndex = '3000';
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 500px;">
            <div class="modal-header">
                <h2>تعديل البيانات الشخصية</h2>
                <button class="close-btn" onclick="this.closest('.modal').remove();">&times;</button>
            </div>
            
            <div style="max-height: 70vh; overflow-y: auto; padding: 20px;">
                <div class="form-group">
                    <label for="patientSettingsName">الاسم الكامل *</label>
                    <input type="text" id="patientSettingsName" value="${currentUser.name}" placeholder="اسمك الكامل" style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 6px; font-family: inherit;">
                    <small style="color: #666; display: block; margin-top: 5px;">اكتب اسمك بالعربي</small>
                </div>

                <div class="form-group">
                    <label for="patientSettingsPhone">رقم الهاتف *</label>
                    <input type="tel" id="patientSettingsPhone" value="${currentUser.phone}" placeholder="01012345678" style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 6px; font-family: inherit;">
                    <small style="color: #666; display: block; margin-top: 5px;">رقم الهاتف المستخدم في الحجوزات</small>
                </div>

                <div class="form-group">
                    <label for="patientSettingsEmail">البريد الإلكتروني</label>
                    <input type="email" id="patientSettingsEmail" value="${currentUser.email || ''}" placeholder="your@email.com" style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 6px; font-family: inherit;">
                    <small style="color: #666; display: block; margin-top: 5px;">اختياري - للتواصل</small>
                </div>
            </div>
            
            <div class="form-buttons" style="padding: 20px; border-top: 1px solid #ddd;">
                <button type="button" class="cancel-btn" onclick="this.closest('.modal').remove()">إلغاء</button>
                <button type="button" class="submit-btn" onclick="savePatientSettings()">حفظ التعديلات</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}
// ===== حفظ تعديلات المريض =====
function savePatientSettings() {
    const name = document.getElementById('patientSettingsName').value.trim();
    const phone = document.getElementById('patientSettingsPhone').value.trim();
    const email = document.getElementById('patientSettingsEmail').value.trim();
    
    if (!name) {
        showAlert('الرجاء كتابة الاسم الكامل', 'warning', 4000);
        return;
    }
    
    if (!phone) {
        showAlert('الرجاء كتابة رقم الهاتف', 'warning', 4000);
        return;
    }
    
    const phonePattern = /^01[0-2,5]{1}[0-9]{8}$/;
    if (!phonePattern.test(phone)) {
        showAlert('رقم الهاتف غير صحيح. يجب أن يبدأ بـ 01 ويتكون من 11 رقم', 'error', 4000);
        return;
    }
    
    if (email) {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            showAlert('البريد الإلكتروني غير صحيح', 'error', 4000);
            return;
        }
    }
    
    currentUser.name = name;
    currentUser.phone = phone;
    if (email) {
        currentUser.email = email;
    }
    
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    const allUsers = JSON.parse(localStorage.getItem('allUsers') || '[]');
    const userIndex = allUsers.findIndex(u => 
        (u.phone && u.phone === currentUser.phone) ||
        (u.email && u.email === currentUser.email)
    );
    
    if (userIndex !== -1) {
        allUsers[userIndex] = currentUser;
        localStorage.setItem('allUsers', JSON.stringify(allUsers));
    }
    
    const modals = document.querySelectorAll('.modal');
    modals.forEach(m => m.remove());
    
    showAlert('تم حفظ التعديلات بنجاح! ✓', 'success', 4000);
    
    setTimeout(() => {
        showUserProfile();
    }, 300);
}

// ===== تعديل createDoctorProfileModal =====
function createDoctorProfileModal() {
    // ✅ التأكد من تحديث البيانات
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
    }
    
    const endDate = new Date(currentUser.subscriptionEndDate);
    const today = new Date();
    const daysLeft = Math.ceil((endDate - today) / (1000 * 60 * 60 * 24));
    const formattedEndDate = endDate.toLocaleDateString('ar-EG');
    
    // ✅ الأسعار
    const prices = currentUser.consultationPrices || {
        generalCheck: 150,
        specializedCheck: 250,
        followUp: 100,
        consultation: 200,
        tests: 300
    };
    
    // ✅ الصورة
    const hasPhoto = currentUser.photo && currentUser.photo !== null;
    const photoHTML = hasPhoto 
        ? `<img src="${currentUser.photo}" alt="د. ${currentUser.name}" style="width: 150px; height: 150px; border-radius: 50%; object-fit: cover; border: 4px solid #0066cc;">`
        : `<div style="width: 150px; height: 150px; border-radius: 50%; background: #f0f0f0; display: flex; align-items: center; justify-content: center; border: 4px solid #ddd; color: #999; font-size: 40px;"><i class="fa-solid fa-user-md"></i></div>`;
    
    // ✅ الحصول على تقييمات المريضين
    let doctorReviews = [];
    for (let dept in data) {
        const doctor = data[dept].doctors.find(d => d.name === currentUser.name);
        if (doctor) {
            doctorReviews = doctor.reviews || [];
            break;
        }
    }
    
    let reviewsHTML = '';
    if (doctorReviews.length > 0) {
        reviewsHTML = doctorReviews.map(review => `
            <div class="review-item" style="background: #f9f9f9; padding: 15px; border-radius: 8px; margin-bottom: 15px; border-right: 3px solid #0066cc;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                    <strong style="color: #333;">${review.patientName}</strong>
                    <span style="color: #ffc107; font-size: 18px;">
                        ${Array(Math.round(review.rating)).fill('⭐').join('')}
                        <span style="color: #0066cc; font-weight: bold; margin-right: 5px;">${review.rating}/5</span>
                    </span>
                </div>
                <p style="color: #666; margin: 8px 0; line-height: 1.5;">${review.comment}</p>
                <small style="color: #999; font-size: 12px;">${new Date(review.date).toLocaleDateString('ar-EG')}</small>
            </div>
        `).join('');
    } else {
        reviewsHTML = '<p style="text-align: center; color: #999; padding: 20px;">لا توجد تقييمات من المرضى حتى الآن</p>';
    }
    
    return `
        <div class="profile-content" style="max-width: 600px;">
            <div class="profile-header">
                <h2>ملفي الشخصي</h2>
                <div style="display: flex; gap: 10px;">
                    <button class="settings-btn" onclick="openDoctorSettingsModal()" title="تعديل الملف الشخصي">
                        <i class="fa-solid fa-gear"></i> تعديل
                    </button>
                    <button class="profile-close-btn" onclick="this.closest('.profile-modal').remove();">&times;</button>
                </div>
            </div>
            <div class="profile-body" style="max-height: 70vh; overflow-y: auto;">
                <div class="profile-info" style="text-align: center;">
                    ${photoHTML}
                    <h3 style="margin-top: 20px;">د. ${currentUser.name}</h3>
                    <p style="color: #0066cc; font-weight: 600;">${currentUser.department}</p>
                </div>
                
                <div class="profile-description" style="background: #f9f9f9; padding: 20px; border-radius: 8px; margin: 20px 0; border-right: 3px solid #0066cc; text-align: right;">
                    <h4 style="color: #0066cc; margin-bottom: 10px;">📝 النبذة</h4>
                    <p style="margin: 0; color: #666; line-height: 1.8;">${currentUser.bio}</p>
                </div>
                
                <div class="profile-details" style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin: 20px 0;">
                    <div class="detail-item">
                        <h4>📱 رقم الهاتف</h4>
                        <p>${currentUser.phone}</p>
                    </div>
                    <div class="detail-item">
                        <h4>📧 البريد الإلكتروني</h4>
                        <p>${currentUser.email}</p>
                    </div>
                    <div class="detail-item">
                        <h4>📍 المدينة</h4>
                        <p>${currentUser.clinicGovernorate || 'غير محدد'} - ${currentUser.clinicCity || 'غير محدد'}</p>
                    </div>
                    <div class="detail-item">
                        <h4>🏥 العيادة</h4>
                        <p>${currentUser.clinicName || `عيادة ${currentUser.department}`}</p>
                    </div>
                    <div class="detail-item">
                        <h4>📍 عنوان العيادة</h4>
                        <p>${currentUser.clinicAddress || 'غير محدد'}</p>
                    </div>
                </div>
                
                <!-- ✅ جدول الأسعار -->
                <div style="background: #f0f6ff; padding: 20px; border-radius: 8px; margin: 20px 0; border-right: 3px solid #0066cc;">
                    <h4 style="color: #0066cc; margin-bottom: 15px; text-align: center;">💰 أسعار الاستشارات</h4>
                    <table style="width: 100%; border-collapse: collapse; text-align: right;">
                        <tr style="background: #e0f0ff; border-bottom: 2px solid #0066cc;">
                            <th style="padding: 10px; font-weight: 600; color: #0066cc;">السعر (جنيه)</th>
                            <th style="padding: 10px; font-weight: 600; color: #0066cc;">نوع الكشف</th>
                        </tr>
                        <tr style="border-bottom: 1px solid #ddd;">
                            <td style="padding: 10px; color: #0066cc; font-weight: 600;">${prices.generalCheck}</td>
                            <td style="padding: 10px; color: #333;">كشف عام</td>
                        </tr>
                        <tr style="border-bottom: 1px solid #ddd;">
                            <td style="padding: 10px; color: #0066cc; font-weight: 600;">${prices.specializedCheck}</td>
                            <td style="padding: 10px; color: #333;">كشف متخصص</td>
                        </tr>
                        <tr style="border-bottom: 1px solid #ddd;">
                            <td style="padding: 10px; color: #0066cc; font-weight: 600;">${prices.followUp}</td>
                            <td style="padding: 10px; color: #333;">متابعة</td>
                        </tr>
                        <tr style="border-bottom: 1px solid #ddd;">
                            <td style="padding: 10px; color: #0066cc; font-weight: 600;">${prices.consultation}</td>
                            <td style="padding: 10px; color: #333;">استشارة</td>
                        </tr>
                        <tr>
                            <td style="padding: 10px; color: #0066cc; font-weight: 600;">${prices.tests}</td>
                            <td style="padding: 10px; color: #333;">فحوصات</td>
                        </tr>
                    </table>
                </div>
                
                <!-- ✅ قسم تقييمات المرضى -->
                <div style="background: #f0f6ff; padding: 20px; border-radius: 8px; margin: 20px 0; border-right: 3px solid #0066cc;">
                    <h4 style="color: #0066cc; margin-bottom: 15px; display: flex; align-items: center; gap: 10px;">
                        <i class="fa-solid fa-star" style="color: #ffc107;"></i> تقييمات المرضى
                    </h4>
                    <div style="max-height: 400px; overflow-y: auto;">
                        ${reviewsHTML}
                    </div>
                </div>
                
                <div style="background: #f0f6ff; padding: 20px; border-radius: 8px; margin: 20px 0; border-right: 3px solid #0066cc;">
                    <h4 style="color: #0066cc; margin-bottom: 10px;">📦 حالة الاشتراك</h4>
                    <p style="margin: 8px 0;"><strong>الحالة:</strong> <span style="color: #4caf50;">نشط ✓</span></p>
                    <p style="margin: 8px 0;"><strong>الأيام المتبقية:</strong> <span style="color: #0066cc; font-weight: bold;">${daysLeft} يوم</span></p>
                    <p style="margin: 8px 0; font-size: 13px; color: #999;">تجديد الاشتراك: ${formattedEndDate}</p>
                </div>
                
                <button class="profile-book-btn" onclick="this.closest('.profile-modal').remove(); showDoctorDashboard();">
                    العودة للوحة التحكم
                </button>
            </div>
        </div>
    `;
}

function openDoctorSettingsModal() {
    const prices = currentUser.consultationPrices || {
        generalCheck: 150,
        specializedCheck: 250,
        followUp: 100,
        consultation: 200,
        tests: 300
    };
    
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'block';
    modal.style.zIndex = '3000';
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 600px;">
            <div class="modal-header">
                <h2>تعديل الملف الشخصي</h2>
                <button class="close-btn" onclick="this.closest('.modal').remove();">&times;</button>
            </div>
            
            <div style="max-height: 70vh; overflow-y: auto;">
                <!-- عرض الاسم والتخصص (غير قابل للتعديل) -->
                <div class="form-group">
                    <label style="color: #999; font-weight: 600;">الاسم (غير قابل للتعديل)</label>
                    <input type="text" value="د. ${currentUser.name}" disabled style="background: #f5f5f5; color: #666; cursor: not-allowed;">
                </div>

                <div class="form-group">
                    <label style="color: #999; font-weight: 600;">التخصص (غير قابل للتعديل)</label>
                    <input type="text" value="${currentUser.department}" disabled style="background: #f5f5f5; color: #666; cursor: not-allowed;">
                </div>

                <!-- تعديل البيانات الأساسية -->
                <div class="form-group">
                    <label for="settingsPhone">رقم الهاتف</label>
                    <input type="tel" id="settingsPhone" value="${currentUser.phone}" placeholder="01012345678">
                </div>

                <div class="form-group">
                    <label for="settingsGovernorate">المحافظة</label>
                    <select id="settingsGovernorate" onchange="updateSettingsCitiesDropdown()" style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 6px;">
                        <option value="">اختر المحافظة</option>
                    </select>
                </div>

                <div class="form-group">
                    <label for="settingsCity">المدينة</label>
                    <select id="settingsCity" style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 6px;">
                        <option value="">اختر المدينة</option>
                    </select>
                </div>

                <div class="form-group">
                    <label for="settingsAddress">عنوان العيادة</label>
                    <textarea id="settingsAddress" placeholder="عنوان العيادة بالتفصيل" style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 6px; min-height: 80px;">${currentUser.clinicAddress || ''}</textarea>
                </div>
                
                <!-- تعديل الصورة -->
                <div class="form-group" style="text-align: center; padding: 20px;">
                    <label>صورتك الشخصية</label>
                    <div id="photoPreview" style="width: 120px; height: 120px; margin: 10px auto; border-radius: 50%; background: #f0f0f0; display: flex; align-items: center; justify-content: center; border: 3px solid #0066cc; overflow: hidden;">
                        ${currentUser.photo 
                            ? `<img src="${currentUser.photo}" alt="صورتك" style="width: 100%; height: 100%; object-fit: cover;">` 
                            : '<i class="fa-solid fa-user-md" style="font-size: 40px; color: #999;"></i>'}
                    </div>
                    <input type="file" id="settingsPhotoInput" accept="image/*" onchange="previewPhoto()">
                    <small style="color: #999; display: block; margin-top: 10px;">اختر صورة جديدة (اختياري)</small>
                </div>
                
                <!-- تعديل النبذة -->
                <div class="form-group">
                    <label for="settingsBio">النبذة</label>
                    <textarea id="settingsBio" placeholder="اكتب نبذة عن خبرتك..." style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 6px; min-height: 100px;">${currentUser.bio}</textarea>
                </div>
                
                <!-- تعديل الأسعار -->
                <div class="form-group">
                    <label>أسعار الكشف والاستشارات</label>
                    <div class="prices-grid" style="margin-top: 10px;">
                        <div class="price-input-group">
                            <label>كشف عام</label>
                            <input type="number" id="settingsGeneralPrice" value="${prices.generalCheck}" min="50">
                        </div>
                        <div class="price-input-group">
                            <label>كشف متخصص</label>
                            <input type="number" id="settingsSpecializedPrice" value="${prices.specializedCheck}" min="100">
                        </div>
                        <div class="price-input-group">
                            <label>متابعة</label>
                            <input type="number" id="settingsFollowUpPrice" value="${prices.followUp}" min="50">
                        </div>
                        <div class="price-input-group">
                            <label>استشارة</label>
                            <input type="number" id="settingsConsultationPrice" value="${prices.consultation}" min="100">
                        </div>
                        <div class="price-input-group">
                            <label>فحوصات</label>
                            <input type="number" id="settingsTestsPrice" value="${prices.tests}" min="150">
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="form-buttons" style="padding: 20px; border-top: 1px solid #ddd;">
                <button type="button" class="cancel-btn" onclick="this.closest('.modal').remove()">إلغاء</button>
                <button type="button" class="submit-btn" onclick="saveDoctorSettings()">حفظ التعديلات</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    // ✅ ملء المحافظات
    populateSettingsGovernoratesDropdown();
    
    // ✅ اختيار المحافظة والمدينة الحالية
    setTimeout(() => {
        const govSelect = document.getElementById('settingsGovernorate');
        const citySelect = document.getElementById('settingsCity');
        
        if (currentUser.clinicGovernorate) {
            govSelect.value = currentUser.clinicGovernorate;
            updateSettingsCitiesDropdown();
            
            setTimeout(() => {
                if (currentUser.clinicCity) {
                    citySelect.value = currentUser.clinicCity;
                }
            }, 100);
        }
    }, 100);
}

// ✅ دالة جديدة لملء المحافظات في التعديل
function populateSettingsGovernoratesDropdown() {
    const select = document.getElementById('settingsGovernorate');
    if (!select) return;
    
    select.innerHTML = '<option value="">اختر المحافظة</option>';
    
    for (let gov in governoratesAndCities) {
        const option = document.createElement('option');
        option.value = gov;
        option.textContent = gov;
        select.appendChild(option);
    }
}

// ✅ دالة جديدة لتحديث المدن في التعديل
function updateSettingsCitiesDropdown() {
    const govSelect = document.getElementById('settingsGovernorate');
    const citySelect = document.getElementById('settingsCity');
    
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

function previewPhoto() {
    const input = document.getElementById('settingsPhotoInput');
    const preview = document.getElementById('photoPreview');
    
    if (input.files && input.files[0]) {
        const reader = new FileReader();
        reader.onload = (e) => {
            preview.innerHTML = `<img src="${e.target.result}" alt="صورة جديدة" style="width: 100%; height: 100%; object-fit: cover;">`;
        };
        reader.readAsDataURL(input.files[0]);
    }
}

function saveDoctorSettings() {
    const phone = document.getElementById('settingsPhone').value.trim();
    const governorate = document.getElementById('settingsGovernorate').value.trim();
    const city = document.getElementById('settingsCity').value.trim();
    const address = document.getElementById('settingsAddress').value.trim();
    const bio = document.getElementById('settingsBio').value.trim();
    const photoInput = document.getElementById('settingsPhotoInput');
    
    if (!phone || !governorate || !city || !address) {
        showAlert('الرجاء ملء جميع الحقول المطلوبة', 'warning', 4000);
        return;
    }
    
    const newPrices = {
        generalCheck: parseInt(document.getElementById('settingsGeneralPrice').value) || 150,
        specializedCheck: parseInt(document.getElementById('settingsSpecializedPrice').value) || 250,
        followUp: parseInt(document.getElementById('settingsFollowUpPrice').value) || 100,
        consultation: parseInt(document.getElementById('settingsConsultationPrice').value) || 200,
        tests: parseInt(document.getElementById('settingsTestsPrice').value) || 300
    };
    
    if (!bio) {
        showAlert('الرجاء كتابة نبذة', 'warning', 4000);
        return;
    }
    
    // ✅ تحديث البيانات
    currentUser.phone = phone;
    currentUser.clinicGovernorate = governorate;
    currentUser.clinicCity = city;
    currentUser.clinicAddress = address;
    currentUser.bio = bio;
    currentUser.consultationPrices = newPrices;
    
    // ✅ تحديث الصورة إن وجدت
    if (photoInput && photoInput.files && photoInput.files[0]) {
        const reader = new FileReader();
        reader.onload = (e) => {
            currentUser.photo = e.target.result;
            updateDoctorDataInStorage();
        };
        reader.readAsDataURL(photoInput.files[0]);
    } else {
        updateDoctorDataInStorage();
    }
}


function updateDoctorDataInStorage() {
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    const allUsers = JSON.parse(localStorage.getItem('allUsers') || '[]');
    const userIndex = allUsers.findIndex(u => u.email === currentUser.email);
    if (userIndex !== -1) {
        allUsers[userIndex] = currentUser;
        localStorage.setItem('allUsers', JSON.stringify(allUsers));
    }
    
    // ✅ إغلاق النافذة
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => modal.remove());
    
    showAlert('تم حفظ التعديلات بنجاح!', 'success', 4000);
    
    // ✅ إعادة فتح البروفايل
    setTimeout(() => {
        showUserProfile();
    }, 300);
}

function cancelBooking(bookingId) {
    console.log('🗑️ Attempting to cancel booking:', bookingId);
    
    const modal = document.createElement('div');
    modal.className = 'confirmation-modal';
    modal.style.display = 'block';
    modal.style.zIndex = '9999';
    modal.innerHTML = `
        <div class="confirmation-content">
            <h3>إلغاء الحجز</h3>
            <p>هل أنت متأكد من إلغاء هذا الحجز؟</p>
            <div class="confirmation-buttons">
                <button class="confirm-no" onclick="this.closest('.confirmation-modal').remove()">لا</button>
                <button class="confirm-yes" onclick="confirmCancelBooking('${bookingId}')">نعم، إلغاء</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

function confirmCancelBooking(bookingId) {
    console.log('✅ Confirming cancellation for:', bookingId);
    
    if (!currentUser || !currentUser.bookings) {
        showAlert('خطأ: لا توجد بيانات حجوزات', 'error', 4000);
        return;
    }
    
    const bookingIndex = currentUser.bookings.findIndex(b => b.bookingId === bookingId);
    
    if (bookingIndex === -1) {
        showAlert('خطأ: الحجز غير موجود', 'error', 4000);
        console.error('❌ Booking not found:', bookingId);
        console.log('📋 Available bookings:', currentUser.bookings);
        return;
    }
    
    // حذف الحجز
    const deletedBooking = currentUser.bookings.splice(bookingIndex, 1)[0];
    console.log('🗑️ Deleted booking:', deletedBooking);
    console.log('📊 Remaining bookings:', currentUser.bookings.length);
    
    // حفظ في localStorage
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    // تحديث allUsers
    const allUsers = JSON.parse(localStorage.getItem('allUsers') || '[]');
    const userIndex = allUsers.findIndex(u => 
        (u.email && u.email === currentUser.email) || 
        (u.phone && u.phone === currentUser.phone)
    );
    
    if (userIndex !== -1) {
        allUsers[userIndex] = currentUser;
        localStorage.setItem('allUsers', JSON.stringify(allUsers));
        console.log('✅ Updated allUsers');
    }
    
    // إغلاق نوافذ التأكيد والبروفايل
    const confirmationModals = document.querySelectorAll('.confirmation-modal');
    confirmationModals.forEach(m => m.remove());
    
    const profileModal = document.querySelector('.profile-modal');
    if (profileModal) {
        profileModal.remove();
    }
    
    showAlert('تم حذف الحجز بنجاح ✓', 'success', 4000);
    
    // إعادة فتح البروفايل
    setTimeout(() => {
        showUserProfile();
    }, 500);
}

// ===== DOCTOR PROFILE MODAL =====
function viewDoctor(doctorName, dept = '') {
    let doctorData = null;
    let departmentName = '';

    if (dept && data[dept]) {
        const doctors = data[dept].doctors;
        doctorData = doctors.find(d => d.name === doctorName.replace('د. ', ''));
        departmentName = dept;
    } else {
        for (let dept_key in data) {
            const doctors = data[dept_key].doctors;
            const foundDoctor = doctors.find(d => d.name === doctorName.replace('د. ', ''));
            if (foundDoctor) {
                doctorData = foundDoctor;
                departmentName = dept_key;
                break;
            }
        }
    }

    if (!doctorData) {
        showAlert('لم يتم العثور على بيانات الدكتور', 'error', 4000);
        return;
    }

    const profileImage = document.getElementById('profileImage');
    const profileName = document.getElementById('profileName');
    const profileSpecialty = document.getElementById('profileSpecialty');
    const profileExtra = document.getElementById('profileExtra');
    const profileDescription = document.getElementById('profileDescription');
    const detailExperience = document.getElementById('detailExperience');
    const detailRating = document.getElementById('detailRating');
    const addressClinic = document.getElementById('addressClinic');
    const addressPhone = document.getElementById('addressPhone');
    const addressEmail = document.getElementById('addressEmail');
    const addressHours = document.getElementById('addressHours');

    if (profileImage) profileImage.src = doctorData.image;
    if (profileName) profileName.textContent = 'د. ' + doctorData.name;
    if (profileSpecialty) profileSpecialty.textContent = doctorData.speciality;
    if (profileExtra) profileExtra.textContent = doctorData.extra;
    if (profileDescription) profileDescription.textContent = doctorData.description;

    if (detailExperience) detailExperience.textContent = doctorData.extra.split('|')[0].trim().replace('الخبرة: ', '');
    if (detailRating) detailRating.textContent = doctorData.rating + '/5 ⭐';

    if (addressClinic) addressClinic.textContent = `عيادة ${departmentName} - المنوفية`;
    if (addressPhone) addressPhone.textContent = '+20 100 123 4567';
    if (addressEmail) addressEmail.textContent = 'info@doc.com';
    if (addressHours) addressHours.textContent = 'من 8:00 صباحاً إلى 10:00 مساءً';

    currentDoctorForBooking = 'د. ' + doctorData.name;
    currentDoctorDept = departmentName;

    updateDoctorReviews(doctorData.name);

    const modal = document.getElementById('profileModal');
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    const reviewForm = document.getElementById('add-review-form');
    if (reviewForm) {
        if (currentUser && currentUser.type === 'patient') {
            reviewForm.style.display = 'block';
        } else {
            reviewForm.style.display = 'none';
        }
    }
}

function closeProfileModal() {
    const modal = document.getElementById('profileModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        
        // ✅ Reset التقييم
        const stars = document.querySelectorAll('#add-review-form .star');
        stars.forEach(star => {
            star.style.opacity = '0.3';
            star.classList.remove('selected');
        });
        selectedStarRating = 0;
        document.getElementById('selectedRating').value = 0;
        const ratingText = document.getElementById('ratingText');
        if (ratingText) ratingText.textContent = 'لم يتم اختيار تقييم';
        
        // ✅ Reset التعليق
        const reviewComment = document.getElementById('reviewComment');
        if (reviewComment) reviewComment.value = '';
        
        // ✅ Reset تقييم الموقع
        const siteStars = document.querySelectorAll('#site-rating .star');
        siteStars.forEach(star => {
            star.style.opacity = '0.3';
            star.classList.remove('selected');
        });
        selectedSiteStarRating = 0;
        const siteRatingText = document.getElementById('siteRatingText');
        if (siteRatingText) siteRatingText.textContent = 'لم يتم اختيار تقييم';
        
        const siteReviewComment = document.getElementById('siteReviewComment');
        if (siteReviewComment) siteReviewComment.value = '';
    }
}


function bookFromProfile() {
    closeProfileModal();
    bookDoctor(currentDoctorForBooking, currentDoctorDept);
}

// ===== RATING FUNCTIONS =====
function selectStar(value) {
    selectedStarRating = value;
    document.getElementById('selectedRating').value = value;
    
    const ratingText = document.getElementById('ratingText');
    const ratingLabels = ['', 'سيئ جداً', 'سيئ', 'متوسط', 'جيد', 'ممتاز'];
    if (ratingText) {
        ratingText.textContent = `${ratingLabels[value]} (${value} نجمة)`;
    }
    
    const stars = document.querySelectorAll('#add-review-form .star');
    stars.forEach((star, index) => {
        if (index < value) {
            star.style.opacity = '1';
            star.classList.add('selected');
        } else {
            star.style.opacity = '0.3';
            star.classList.remove('selected');
        }
    });
}

function submitReview() {
    if (selectedStarRating === 0) {
        showAlert('الرجاء اختيار تقييم', 'warning', 4000);
        return;
    }
    
    // ✅ التعليق أصبح اختياري
    const comment = document.getElementById('reviewComment').value.trim();
    
    addReviewToDoctor(
        currentDoctorForBooking.replace('د. ', ''),
        currentDoctorDept,
        selectedStarRating,
        comment || 'بدون تعليق' // إذا لم يكتب تعليق
    );
    
    // ✅ Reset كل حاجة
    document.getElementById('reviewComment').value = '';
    selectedStarRating = 0;
    document.getElementById('selectedRating').value = 0;
    
    const stars = document.querySelectorAll('#add-review-form .star');
    stars.forEach(star => {
        star.style.opacity = '0.3';
        star.classList.remove('selected');
    });
    const ratingText = document.getElementById('ratingText');
    if (ratingText) ratingText.textContent = 'لم يتم اختيار تقييم';
    
    updateDoctorReviews(currentDoctorForBooking.replace('د. ', ''));
}

function addReviewToDoctor(doctorName, dept, stars, comment) {
    if (!currentUser || currentUser.type !== 'patient') {
        showAlert('يجب تسجيل الدخول كمريض لإضافة تقييم', 'error', 4000);
        return;
    }
    
    for (let dept_key in data) {
        const doctors = data[dept_key].doctors;
        const doctor = doctors.find(d => d.name === doctorName);
        if (doctor) {
            doctor.reviews.push({
                patientName: currentUser.name,
                rating: stars,
                comment: comment,
                date: new Date().toISOString()
            });

            const totalRating = doctor.reviews.reduce((sum, review) => sum + review.rating, 0);
            doctor.rating = (totalRating / doctor.reviews.length).toFixed(1);
            
            showAlert('تم إضافة تقييمك بنجاح! شكراً لك', 'success', 4000);
            setTimeout(() => {
                showAlert('تقييمك يساعد المرضى الآخرين في اختيار الطبيب المناسب', 'info', 4000);
            }, 500);
            return;
        }
    }
}

function updateDoctorReviews(doctorName) {
    const reviews = getDoctorReviews(doctorName);
    const reviewsContainer = document.getElementById('doctor-reviews-list');

    if (!reviewsContainer) return;

    if (reviews.length === 0) {
        reviewsContainer.innerHTML = '<p>لا توجد تقييمات حالياً</p>';
        return;
    }

    reviewsContainer.innerHTML = reviews.map(review => `
        <div class="review-item">
            <div class="review-rating">
                ${Array(Math.round(review.rating)).fill('⭐').join('')} ${review.rating}/5
            </div>
            <p><strong>${review.patientName}</strong></p>
            <p>${review.comment}</p>
            <small>${new Date(review.date).toLocaleDateString('ar-EG')}</small>
        </div>
    `).join('');
}

function getDoctorReviews(doctorName) {
    for (let dept in data) {
        const doctor = data[dept].doctors.find(d => d.name === doctorName);
        if (doctor) {
            return doctor.reviews || [];
        }
    }
    return [];
}

// ===== SITE RATING =====
function selectSiteStar(value) {
    selectedSiteStarRating = value;
    document.getElementById('selectedSiteRating').value = value;
    
    const siteRatingText = document.getElementById('siteRatingText');
    const ratingLabels = ['', 'سيئ جداً', 'سيئ', 'متوسط', 'جيد', 'ممتاز'];
    if (siteRatingText) {
        siteRatingText.textContent = `${ratingLabels[value]} (${value} نجمة)`;
    }
    
    const stars = document.querySelectorAll('#site-rating .star');
    stars.forEach((star, index) => {
        if (index < value) {
            star.style.opacity = '1';
            star.classList.add('selected');
        } else {
            star.style.opacity = '0.3';
            star.classList.remove('selected');
        }
    });
}

function submitSiteReview() {
    if (selectedSiteStarRating === 0) {
        showAlert('الرجاء اختيار تقييم للموقع', 'warning', 4000);
        return;
    }
    
    const comment = document.getElementById('siteReviewComment').value.trim();
    
    if (!comment) {
        showAlert('الرجاء كتابة تعليق عن الموقع', 'warning', 4000);
        return;
    }
    
    const siteReview = {
        rating: selectedSiteStarRating,
        comment: comment,
        date: new Date().toISOString(),
        user: currentUser ? currentUser.name : 'زائر'
    };
    
    let siteReviews = JSON.parse(localStorage.getItem('siteReviews') || '[]');
    siteReviews.push(siteReview);
    localStorage.setItem('siteReviews', JSON.stringify(siteReviews));
    
    // ✅ Reset
    document.getElementById('siteReviewComment').value = '';
    selectedSiteStarRating = 0;
    document.getElementById('selectedSiteRating').value = 0;
    
    const stars = document.querySelectorAll('#site-rating .star');
    stars.forEach(star => {
        star.style.opacity = '0.3';
        star.classList.remove('selected');
    });
    document.getElementById('siteRatingText').textContent = 'لم يتم اختيار تقييم';
    
    showAlert('تم إرسال تقييمك للموقع بنجاح! شكراً لك', 'success', 4000);
    setTimeout(() => {
        showAlert('رأيك يساعدنا في تحسين الخدمة', 'info', 4000);
    }, 500);
}