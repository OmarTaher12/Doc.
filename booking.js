// ===== BOOKING FUNCTIONS =====
function bookDoctor(doctorName, dept = '') {
    if (!currentUser) {
        showAlert('الرجاء تسجيل الدخول أولاً', 'warning', 4000);
        return;
    }

    if (currentUser.type === 'doctor') {
        showAlert('الدكاترة لا يستطيعون حجز المواعيد', 'error', 4000);
        return;
    }

    // ✅ مسح البيانات القديمة أولاً
    currentBookingData = {};
    
    currentBookingData.doctorName = doctorName;
    currentDoctorDept = dept;

    let doctorData = null;
    for (let dept_key in data) {
        const doctors = data[dept_key].doctors;
        const foundDoctor = doctors.find(d => d.name === doctorName.replace('د. ', ''));
        if (foundDoctor) {
            doctorData = foundDoctor;
            currentDoctorDept = dept_key; // ✅ حفظ القسم الصحيح
            break;
        }
    }

    const modal = document.getElementById('bookingModal');
    if (modal) modal.style.display = 'block';

    const patientNameInput = document.getElementById('patientName');
    const patientPhoneInput = document.getElementById('patientPhone');
    const patientEmailInput = document.getElementById('patientEmail');

    if (patientNameInput) patientNameInput.value = currentUser.name || '';
    if (patientPhoneInput) patientPhoneInput.value = currentUser.phone || '';
    if (patientEmailInput) patientEmailInput.value = currentUser.email || '';
    
    const appointmentDateInput = document.getElementById('appointmentDate');
    const appointmentTimeSelect = document.getElementById('appointmentTime');
    
    if (appointmentDateInput) {
        const today = new Date();
        const minDate = today.toISOString().split('T')[0];
        appointmentDateInput.setAttribute('min', minDate);
        appointmentDateInput.value = '';
        
        // ✅ إضافة event listener
        appointmentDateInput.removeEventListener('change', updateAvailableTimesHandler);
        appointmentDateInput.addEventListener('change', updateAvailableTimesHandler);
    }
    
    if (appointmentTimeSelect) {
        appointmentTimeSelect.innerHTML = '<option value="">اختر الوقت</option>';
    }
}

// ✅ Handler منفصل
function updateAvailableTimesHandler() {
    let doctorData = null;
    for (let dept_key in data) {
        const doctors = data[dept_key].doctors;
        const foundDoctor = doctors.find(d => d.name === currentBookingData.doctorName.replace('د. ', ''));
        if (foundDoctor) {
            doctorData = foundDoctor;
            break;
        }
    }
    updateAvailableTimes(doctorData);
}

function updateAvailableTimes(doctorData) {
    const appointmentDateInput = document.getElementById('appointmentDate');
    const appointmentTimeSelect = document.getElementById('appointmentTime');
    
    if (!appointmentDateInput || !appointmentTimeSelect || !appointmentDateInput.value) {
        return;
    }
    
    const selectedDate = new Date(appointmentDateInput.value);
    const dayName = selectedDate.toLocaleDateString('ar-EG', { weekday: 'long' });
    
    const allUsers = JSON.parse(localStorage.getItem('allUsers') || '[]');
    const doctor = allUsers.find(u => 
        u.type === 'doctor' && 
        u.name === currentBookingData.doctorName.replace('د. ', '')
    );
    
    appointmentTimeSelect.innerHTML = '<option value="">اختر الوقت</option>';
    
    if (doctor && doctor.workingDays && !doctor.workingDays.includes(dayName)) {
        appointmentTimeSelect.innerHTML = '<option value="">الدكتور لا يعمل في هذا اليوم</option>';
        return;
    }
    
    const workingHours = doctor ? doctor.clinicHours : '08:00-18:00';
    const [startHour, endHour] = workingHours.split('-');
    
    const start = parseInt(startHour.split(':')[0]);
    const end = parseInt(endHour.split(':')[0]);
    
    for (let hour = start; hour < end; hour++) {
        const time24 = `${hour.toString().padStart(2, '0')}:00`;
        const time12 = convertTo12HourFormat(time24);
        
        const option = document.createElement('option');
        option.value = time24;
        option.textContent = time12;
        appointmentTimeSelect.appendChild(option);
    }
}

function updateConsultationPrice() {
    const specInput = document.getElementById('patientSpecialization');
    const priceInfo = document.getElementById('consultationPriceInfo');
    
    if (!specInput || !priceInfo) return;
    
    const selectedType = specInput.value;
    
    if (selectedType && consultationTypes[selectedType]) {
        const consultationType = consultationTypes[selectedType];
        priceInfo.innerHTML = `<i class="fas fa-money-bill-wave"></i> سعر الكشف: <strong>${consultationType.price}</strong> جنيه - ${consultationType.description}`;
        priceInfo.style.display = 'block';
        currentBookingData.consultationPrice = consultationType.price;
    } else {
        priceInfo.style.display = 'none';
    }
}

function closeBookingModal() {
    const modal = document.getElementById('bookingModal');
    if (modal) {
        modal.style.display = 'none';
        
        // ✅ مسح كل الحقول ماعدا الاسم والهاتف
        const nameInput = document.getElementById('patientName');
        const phoneInput = document.getElementById('patientPhone');
        const emailInput = document.getElementById('patientEmail');
        const notesInput = document.getElementById('patientNotes');
        const specInput = document.getElementById('patientSpecialization');
        const dateInput = document.getElementById('appointmentDate');
        const timeInput = document.getElementById('appointmentTime');
        
        if (emailInput) emailInput.value = '';
        if (notesInput) notesInput.value = '';
        if (specInput) specInput.value = '';
        if (dateInput) dateInput.value = '';
        if (timeInput) timeInput.innerHTML = '<option value="">اختر الوقت</option>';
        
        const priceInfo = document.getElementById('consultationPriceInfo');
        if (priceInfo) priceInfo.style.display = 'none';
    }
}

function submitBooking() {
    const nameInput = document.getElementById('patientName');
    const phoneInput = document.getElementById('patientPhone');
    const emailInput = document.getElementById('patientEmail');
    const notesInput = document.getElementById('patientNotes');
    const specInput = document.getElementById('patientSpecialization');
    const dateInput = document.getElementById('appointmentDate');
    const timeInput = document.getElementById('appointmentTime');

    if (!nameInput || !phoneInput || !specInput || !dateInput || !timeInput) {
        showAlert('خطأ في النموذج', 'error', 4000);
        return;
    }

    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const email = emailInput ? emailInput.value.trim() : '';
    const notes = notesInput ? notesInput.value.trim() : '';
    const specialization = specInput.value.trim();
    const appointmentDate = dateInput.value;
    const appointmentTime = timeInput.value;

    if (!name || !phone || !specialization || !appointmentDate || !appointmentTime) {
        showAlert('الرجاء إدخال جميع البيانات المطلوبة', 'warning', 4000);
        return;
    }

    if (phone.length < 10) {
        showAlert('الرجاء إدخال رقم هاتف صحيح', 'error', 4000);
        return;
    }

    // ✅ حفظ البيانات في currentBookingData
    currentBookingData.patientName = name;
    currentBookingData.patientPhone = phone;
    currentBookingData.patientEmail = email;
    currentBookingData.patientNotes = notes;
    currentBookingData.specialization = specialization;
    currentBookingData.appointmentDate = appointmentDate;
    currentBookingData.appointmentTime = appointmentTime;
    currentBookingData.bookingId = 'BK' + Date.now();

    // ✅ حفظ السعر
    if (consultationTypes[specialization]) {
        currentBookingData.consultationPrice = consultationTypes[specialization].price;
    }

    console.log('✅ Booking Data:', currentBookingData); // للتأكد

    closeBookingModal();
    showConfirmationModal();
}

function showConfirmationModal() {
    const modal = document.getElementById('confirmationModal');
    if (modal) modal.style.display = 'block';

    // ✅ تنسيق التاريخ بشكل صحيح
    let dateText = 'غير محدد';
    if (currentBookingData.appointmentDate) {
        try {
            const parts = currentBookingData.appointmentDate.split('-');
            const dateObj = new Date(parts[0], parts[1] - 1, parts[2]);
            dateText = dateObj.toLocaleDateString('ar-EG', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
        } catch (e) {
            dateText = currentBookingData.appointmentDate;
        }
    }
    
    const timeText = currentBookingData.appointmentTime 
        ? convertTo12HourFormat(currentBookingData.appointmentTime)
        : 'غير محدد';

    const confirmationContent = document.querySelector('.confirmation-content');
    if (confirmationContent) {
        confirmationContent.innerHTML = `
            <h3>تأكيد حجز الموعد</h3>
            <p>هل تريد تأكيد حجز الموعد مع البيانات التالية؟</p>
            
            <div class="confirmation-details">
                <p><strong>الدكتور:</strong> ${currentBookingData.doctorName || 'غير محدد'}</p>
                <p><strong>الاسم:</strong> ${currentBookingData.patientName || 'غير محدد'}</p>
                <p><strong>الهاتف:</strong> ${currentBookingData.patientPhone || 'غير محدد'}</p>
                <p><strong>التاريخ:</strong> ${dateText}</p>
                <p><strong>الوقت:</strong> ${timeText}</p>
                <p><strong>نوع الكشف:</strong> ${currentBookingData.specialization || 'غير محدد'}</p>
                <p style="border-top: 1px solid #ddd; margin-top: 10px; padding-top: 10px;"><strong>السعر:</strong> ${currentBookingData.consultationPrice || 0} جنيه</p>
            </div>

            <div style="padding: 15px; background: #f0f6ff; border-radius: 8px; border-right: 3px solid #0066cc; margin: 20px 0;">
                <p style="margin: 0; color: #0066cc; font-weight: 600;">💰 تفاصيل الدفع</p>
                <p style="margin: 8px 0 0 0; color: #666; font-size: 14px;">الدفع في العيادة فقط</p>
            </div>
            
            <div class="confirmation-buttons">
                <button class="confirm-no" onclick="closeConfirmationModal()">إلغاء</button>
                <button class="confirm-yes" onclick="confirmBooking()">نعم، أؤكد</button>
            </div>
        `;
    }
}

function closeConfirmationModal() {
    const modal = document.getElementById('confirmationModal');
    if (modal) modal.style.display = 'none';
}

function confirmBooking() {
    // ✅ التحقق من البيانات
    if (!currentBookingData.doctorName || 
        !currentBookingData.patientName || 
        !currentBookingData.patientPhone ||
        !currentBookingData.appointmentDate ||
        !currentBookingData.appointmentTime ||
        !currentBookingData.specialization) {
        showAlert('بيانات الحجز غير كاملة', 'error', 4000);
        console.error('❌ Missing data:', currentBookingData);
        return;
    }

    if (currentUser && currentUser.type === 'patient') {
        if (!currentUser.bookings) {
            currentUser.bookings = [];
        }
        
        const bookingData = {
            bookingId: currentBookingData.bookingId || 'BK' + Date.now(),
            doctorName: currentBookingData.doctorName,
            department: currentDoctorDept,
            appointmentDate: currentBookingData.appointmentDate,
            appointmentTime: currentBookingData.appointmentTime,
            specialization: currentBookingData.specialization,
            notes: currentBookingData.patientNotes || '',
            status: 'مؤكد',
            consultationPrice: currentBookingData.consultationPrice || 0,
            createdAt: new Date().toISOString()
        };

        currentUser.bookings.push(bookingData);
        
        // ✅ حفظ في localStorage
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        const allUsers = JSON.parse(localStorage.getItem('allUsers') || '[]');
        const userIndex = allUsers.findIndex(u => 
            (u.email && u.email === currentUser.email) || 
            (u.phone && u.phone === currentUser.phone)
        );
        
        if (userIndex !== -1) {
            allUsers[userIndex] = currentUser;
            localStorage.setItem('allUsers', JSON.stringify(allUsers));
            console.log('✅ Booking saved successfully!');
        } else {
            console.error('❌ User not found in allUsers');
        }
    }
    
    closeConfirmationModal();
    showSuccessMessage();
}

function showSuccessMessage() {
    const modal = document.getElementById('successModal');
    if (modal) modal.style.display = 'block';

    // ✅ تنسيق التاريخ
    let dateText = 'غير محدد';
    if (currentBookingData.appointmentDate) {
        try {
            const parts = currentBookingData.appointmentDate.split('-');
            const dateObj = new Date(parts[0], parts[1] - 1, parts[2]);
            dateText = dateObj.toLocaleDateString('ar-EG', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
        } catch (e) {
            dateText = currentBookingData.appointmentDate;
        }
    }
    
    const timeText = currentBookingData.appointmentTime 
        ? convertTo12HourFormat(currentBookingData.appointmentTime)
        : 'غير محدد';
        
    const successDetails = document.querySelector('.success-details');
    if (successDetails) {
        successDetails.innerHTML = `
            <p><strong>الدكتور:</strong> ${currentBookingData.doctorName || 'غير محدد'}</p>
            <p><strong>الاسم:</strong> ${currentBookingData.patientName || 'غير محدد'}</p>
            <p><strong>رقم الهاتف:</strong> ${currentBookingData.patientPhone || 'غير محدد'}</p>
            <p><strong>التاريخ:</strong> ${dateText}</p>
            <p><strong>الوقت:</strong> ${timeText}</p>
            <p style="margin-top: 15px; border-top: 1px solid #ddd; padding-top: 15px; color: #0066cc; font-weight: 600;">
                💰 سعر الكشف: ${currentBookingData.consultationPrice || 0} جنيه<br>
                <small style="color: #666; font-weight: normal;">الدفع في العيادة فقط</small>
            </p>
        `;
    }
    
    // ✅ مسح البيانات بعد العرض
    setTimeout(() => {
        currentBookingData = {};
    }, 1000);
}

function closeSuccessModal() {
    const modal = document.getElementById('successModal');
    if (modal) modal.style.display = 'none';
    currentBookingData = {};
    
    showAlert('⚠️ يرجى تحديث الصفحة لرؤية التغييرات', 'info', 5000);
    
    setTimeout(() => {
        location.reload();
    }, 2000);
}

// ===== DOCTOR DASHBOARD =====
function showDoctorDashboard() {
    if (!currentUser || currentUser.type !== 'doctor') return;
    
    const homePage = document.getElementById('home-page');
    const doctorsPage = document.getElementById('doctors-page');
    const doctorDashboard = document.getElementById('doctor-dashboard');
    const backBtn = document.querySelector('.back-btn');
    
    if (homePage) homePage.style.display = 'none';
    if (doctorsPage) doctorsPage.style.display = 'none';
    if (doctorDashboard) doctorDashboard.style.display = 'block';
    if (backBtn) backBtn.style.display = 'none';
    
    updateDoctorDashboard();
    window.scrollTo(0, 0);
}

function updateDoctorDashboard() {
    const content = document.getElementById('doctor-dashboard-content');
    if (!content) return;
    
    const bookingsCount = currentUser.bookings ? currentUser.bookings.length : 0;
    const startHour = currentUser.clinicHours.split('-')[0];
    const endHour = currentUser.clinicHours.split('-')[1];
    const workingDays = currentUser.workingDays || ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء'];
    
    content.innerHTML = `
        <div class="doctor-dashboard-header">
            <h2>لوحة التحكم - د. ${currentUser.name}</h2>
            <p class="dept-badge">${currentUser.department}</p>
        </div>
        
        <div class="dashboard-stats">
            <div class="stat-box">
                <h4>📅 الحجوزات</h4>
                <p class="stat-number">${bookingsCount}</p>
            </div>
            <div class="stat-box">
                <h4>⏰ ساعات العمل</h4>
                <p class="stat-text">${convertTimeRangeTo12Hour(currentUser.clinicHours)}</p>
            </div>
            <div class="stat-box">
                <h4>🏥 العيادة</h4>
                <p class="stat-text">${currentUser.clinicName}</p>
            </div>
        </div>
        
        <div class="dashboard-section">
            <h3>إدارة ساعات العمل</h3>
            <div class="hours-form">
                <input type="time" id="startTime" value="${startHour}" placeholder="وقت البداية">
                <input type="time" id="endTime" value="${endHour}" placeholder="وقت النهاية">
                <button onclick="updateClinicHours()">تحديث الساعات</button>
            </div>
        </div>
        
        <div class="dashboard-section">
            <h3>أيام العمل</h3>
            <div style="display: flex; gap: 10px; flex-wrap: wrap; margin-top: 15px;">
                ${['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'].map(day => `
                    <label style="display: flex; align-items: center; gap: 5px; padding: 10px 15px; background: ${workingDays.includes(day) ? '#0066cc' : '#e0e0e0'}; color: ${workingDays.includes(day) ? 'white' : '#333'}; border-radius: 8px; cursor: pointer; transition: 0.3s;">
                        <input type="checkbox" onchange="toggleWorkingDay('${day}')" ${workingDays.includes(day) ? 'checked' : ''} style="cursor: pointer;">
                        <span>${day}</span>
                    </label>
                `).join('')}
            </div>
        </div>
        
        <div class="dashboard-section">
            <h3>الحجوزات الحالية</h3>
            <div class="bookings-list">
                ${bookingsCount === 0 ? '<p>لا توجد حجوزات حالياً</p>' : generateBookingsList()}
            </div>
        </div>
    `;
}

function generateBookingsList() {
    if (!currentUser.bookings || currentUser.bookings.length === 0) {
        return '<p><i class="fas fa-inbox"></i> لا توجد حجوزات</p>';
    }
    
    return currentUser.bookings.map((booking, index) => `
        <div class="booking-item">
            <div class="booking-info">
                <h4><i class="fas fa-user-md"></i> ${booking.patientName}</h4>
                <p><i class="fas fa-phone"></i> ${booking.patientPhone}</p>
                <p><i class="fas fa-stethoscope"></i> ${booking.specialization}</p>
                <p><i class="fas fa-sticky-note"></i> ملاحظات: ${booking.notes || 'لا توجد'}</p>
            </div>
            <div class="booking-date">
                <p><i class="fas fa-calendar"></i> ${new Date(booking.appointmentDate).toLocaleDateString('ar-EG')}</p>
            </div>
        </div>
    `).join('');
}

function updateClinicHours() {
    const startTimeInput = document.getElementById('startTime');
    const endTimeInput = document.getElementById('endTime');
    
    if (!startTimeInput || !endTimeInput) return;
    
    const startTime = startTimeInput.value;
    const endTime = endTimeInput.value;
    
    if (!startTime || !endTime) {
        showAlert('الرجاء تحديد ساعات العمل', 'warning', 4000);
        return;
    }
    
    currentUser.clinicHours = `${startTime}-${endTime}`;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    showAlert(`تم تحديث ساعات العمل: ${convertTimeRangeTo12Hour(currentUser.clinicHours)}`, 'success', 4000);
    updateDoctorDashboard();
}

function toggleWorkingDay(day) {
    if (!currentUser.workingDays) {
        currentUser.workingDays = [];
    }
    
    const index = currentUser.workingDays.indexOf(day);
    if (index > -1) {
        currentUser.workingDays.splice(index, 1);
    } else {
        currentUser.workingDays.push(day);
    }
    
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    showAlert('تم تحديث أيام العمل', 'success', 4000);
    updateDoctorDashboard();
}

// ===== EDIT BOOKING =====
function editBooking(bookingId) {
    if (!currentUser || !currentUser.bookings) {
        showAlert('خطأ: لا توجد بيانات حجوزات', 'error', 4000);
        return;
    }
    
    const booking = currentUser.bookings.find(b => b.bookingId === bookingId);
    if (!booking) {
        showAlert('خطأ: الحجز غير موجود', 'error', 4000);
        return;
    }
    
    // الحصول على بيانات الدكتور
    let doctorData = null;
    const allUsers = JSON.parse(localStorage.getItem('allUsers') || '[]');
    doctorData = allUsers.find(u => u.type === 'doctor' && u.name === booking.doctorName.replace('د. ', ''));
    
    const clinicHours = doctorData ? doctorData.clinicHours : '08:00-18:00';
    const [startHour, endHour] = clinicHours.split('-');
    const startTime = startHour;
    const endTimeValue = endHour;
    
    // إغلاق البروفايل الحالي
    const profileModal = document.querySelector('.profile-modal');
    if (profileModal) {
        profileModal.remove();
    }
    
    // فتح modal التعديل
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'block';
    modal.style.zIndex = '3000';
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 600px;">
            <div class="modal-header">
                <h2>تعديل الحجز</h2>
                <button class="close-btn" onclick="this.closest('.modal').remove(); setTimeout(() => showUserProfile(), 500);">&times;</button>
            </div>
            
            <div style="max-height: 70vh; overflow-y: auto;">
                <div class="form-group">
                    <label>الدكتور</label>
                    <input type="text" value="${booking.doctorName}" disabled style="background: #f5f5f5; color: #666; cursor: not-allowed; width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 6px;">
                </div>
                
                <div class="form-group">
                    <label for="editSpecialization">نوع الكشف</label>
                    <select id="editSpecialization" onchange="updateEditConsultationPrice()" style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 6px;">
                        <option value="كشف عام" ${booking.specialization === 'كشف عام' ? 'selected' : ''}>كشف عام - 150 جنيه</option>
                        <option value="كشف متخصص" ${booking.specialization === 'كشف متخصص' ? 'selected' : ''}>كشف متخصص - 250 جنيه</option>
                        <option value="متابعة" ${booking.specialization === 'متابعة' ? 'selected' : ''}>متابعة - 100 جنيه</option>
                        <option value="استشارة" ${booking.specialization === 'استشارة' ? 'selected' : ''}>استشارة - 200 جنيه</option>
                        <option value="فحوصات" ${booking.specialization === 'فحوصات' ? 'selected' : ''}>فحوصات - 300 جنيه</option>
                    </select>
                    <small id="editConsultationPriceInfo" style="color: #0066cc; font-weight: 600; display: block; margin-top: 8px;"></small>
                </div>
                
                <div class="form-group">
                    <label for="editDate">التاريخ</label>
                    <input type="date" id="editDate" value="${booking.appointmentDate}" style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 6px;">
                </div>
                
                <div class="form-group">
                    <label for="editTime">الوقت (ساعات العمل: ${startTime} - ${endTimeValue})</label>
                    <select id="editTime" style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 6px;">
                        <option value="">اختر الوقت</option>
                    </select>
                </div>
                
                <div class="form-group">
                    <label for="editNotes">ملاحظات</label>
                    <textarea id="editNotes" style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 6px; min-height: 80px;">${booking.notes || ''}</textarea>
                </div>
            </div>
            
            <div class="form-buttons" style="padding: 20px; border-top: 1px solid #ddd;">
                <button type="button" class="cancel-btn" onclick="this.closest('.modal').remove(); setTimeout(() => showUserProfile(), 500)">إلغاء</button>
                <button type="button" class="submit-btn" onclick="saveBookingChanges('${bookingId}')">حفظ التعديلات</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    
    // ملء الأوقات المتاحة
    populateEditTimes(booking.appointmentDate, startTime, endTimeValue, booking.appointmentTime);
    
    // تحديث السعر عند التحميل
    updateEditConsultationPrice();
    
    // إضافة مستمع للتاريخ
    const dateInput = document.getElementById('editDate');
    dateInput.addEventListener('change', () => {
        populateEditTimes(dateInput.value, startTime, endTimeValue, booking.appointmentTime);
    });
}

function updateEditConsultationPrice() {
    const specInput = document.getElementById('editSpecialization');
    const priceInfo = document.getElementById('editConsultationPriceInfo');
    
    if (!specInput || !priceInfo) return;
    
    const selectedType = specInput.value;
    
    const prices = {
        'كشف عام': 150,
        'كشف متخصص': 250,
        'متابعة': 100,
        'استشارة': 200,
        'فحوصات': 300
    };
    
    if (selectedType && prices[selectedType]) {
        const price = prices[selectedType];
        priceInfo.innerHTML = `<i class="fas fa-money-bill-wave"></i> سعر الكشف: <strong>${price}</strong> جنيه`;
        priceInfo.style.display = 'block';
    } else {
        priceInfo.style.display = 'none';
    }
}

function populateEditTimes(selectedDate, startTime, endTime, currentTime) {
    const timeSelect = document.getElementById('editTime');
    if (!timeSelect) return;
    
    const startHour = parseInt(startTime.split(':')[0]);
    const endHour = parseInt(endTime.split(':')[0]);
    
    timeSelect.innerHTML = '<option value="">اختر الوقت</option>';
    
    for (let hour = startHour; hour < endHour; hour++) {
        const time24 = `${hour.toString().padStart(2, '0')}:00`;
        const time12 = convertTo12HourFormat(time24);
        
        const option = document.createElement('option');
        option.value = time24;
        option.textContent = time12;
        
        if (time24 === currentTime) {
            option.selected = true;
        }
        
        timeSelect.appendChild(option);
    }
}

function saveBookingChanges(bookingId) {
    const editDate = document.getElementById('editDate').value;
    const editTime = document.getElementById('editTime').value;
    const editSpecialization = document.getElementById('editSpecialization').value;
    const editNotes = document.getElementById('editNotes').value.trim();
    
    if (!editDate || !editTime) {
        showAlert('الرجاء ملء جميع الحقول المطلوبة', 'warning', 4000);
        return;
    }
    
    const bookingIndex = currentUser.bookings.findIndex(b => b.bookingId === bookingId);
    if (bookingIndex === -1) {
        showAlert('خطأ: الحجز غير موجود', 'error', 4000);
        return;
    }
    
    // الحصول على السعر الجديد
    const prices = {
        'كشف عام': 150,
        'كشف متخصص': 250,
        'متابعة': 100,
        'استشارة': 200,
        'فحوصات': 300
    };
    
    const newPrice = prices[editSpecialization] || booking.consultationPrice;
    
    // تحديث البيانات
    currentUser.bookings[bookingIndex].appointmentDate = editDate;
    currentUser.bookings[bookingIndex].appointmentTime = editTime;
    currentUser.bookings[bookingIndex].specialization = editSpecialization;
    currentUser.bookings[bookingIndex].notes = editNotes;
    currentUser.bookings[bookingIndex].consultationPrice = newPrice; // ✅ تحديث السعر
    
    // حفظ في localStorage
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    const allUsers = JSON.parse(localStorage.getItem('allUsers') || '[]');
    const userIndex = allUsers.findIndex(u => 
        (u.email && u.email === currentUser.email) || 
        (u.phone && u.phone === currentUser.phone)
    );
    
    if (userIndex !== -1) {
        allUsers[userIndex] = currentUser;
        localStorage.setItem('allUsers', JSON.stringify(allUsers));
    }
    
    // إغلاق النافذة
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => modal.remove());
    
    showAlert('تم تحديث الحجز بنجاح!', 'success', 4000);
    
    // إعادة فتح البروفايل
    setTimeout(() => {
        showUserProfile();
    }, 500);
}

function saveBookingChanges(bookingId) {
    const editDate = document.getElementById('editDate').value;
    const editTime = document.getElementById('editTime').value;
    const editSpecialization = document.getElementById('editSpecialization').value;
    const editNotes = document.getElementById('editNotes').value.trim();
    
    if (!editDate || !editTime) {
        showAlert('الرجاء ملء جميع الحقول المطلوبة', 'warning', 4000);
        return;
    }
    
    const bookingIndex = currentUser.bookings.findIndex(b => b.bookingId === bookingId);
    if (bookingIndex === -1) {
        showAlert('خطأ: الحجز غير موجود', 'error', 4000);
        return;
    }
    
    // تحديث البيانات
    currentUser.bookings[bookingIndex].appointmentDate = editDate;
    currentUser.bookings[bookingIndex].appointmentTime = editTime;
    currentUser.bookings[bookingIndex].specialization = editSpecialization;
    currentUser.bookings[bookingIndex].notes = editNotes;
    
    // حفظ في localStorage
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    const allUsers = JSON.parse(localStorage.getItem('allUsers') || '[]');
    const userIndex = allUsers.findIndex(u => 
        (u.email && u.email === currentUser.email) || 
        (u.phone && u.phone === currentUser.phone)
    );
    
    if (userIndex !== -1) {
        allUsers[userIndex] = currentUser;
        localStorage.setItem('allUsers', JSON.stringify(allUsers));
    }
    
    // إغلاق النافذة
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => modal.remove());
    
    showAlert('تم تحديث الحجز بنجاح!', 'success', 4000);
    
    // إعادة فتح البروفايل
    setTimeout(() => {
        showUserProfile();
    }, 500);
}