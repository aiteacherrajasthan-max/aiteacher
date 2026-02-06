// Dashboard JavaScript - Reference Glass Design

document.addEventListener('DOMContentLoaded', function () {
    console.log('AI Teacher Dashboard Loaded');

    // Render courses list
    renderAllowedCourses();

    // Mobile menu toggle
    setupMobileMenu();

    // View switching
    setupViewSwitching();

    // Removed initTiltEffect as user requested standard design
});


// Render Allowed Courses (Simplified version matching original structure)
function renderAllowedCourses() {
    const container = document.getElementById('dynamic-course-list');
    const loadingMsg = document.getElementById('courses-loading-msg');

    if (!container) return;

    // Hide loading message
    if (loadingMsg) loadingMsg.style.display = 'none';

    // Use original departments from OFFICIAL_WEBSITES
    const coursesData = [];
    
    if (typeof OFFICIAL_WEBSITES !== 'undefined') {
        // Convert OFFICIAL_WEBSITES object to array format
        Object.keys(OFFICIAL_WEBSITES).forEach(deptName => {
            const dept = OFFICIAL_WEBSITES[deptName];
            const subCourses = dept.courses ? dept.courses.map(c => c.name) : [];
            coursesData.push({
                name: deptName,
                desc: dept.url || '',
                subCourses: subCourses
            });
        });
    } else {
        // Fallback if OFFICIAL_WEBSITES is not available
        coursesData.push(
            {
                name: "Agriculture Department (खेती, किसान)",
                desc: "https://agriculture.rajasthan.gov.in",
                subCourses: ["Agronomy (कृषि विज्ञान)", "Agriculture Chemistry (कृषि रसायन)", "Entomology (कीट विज्ञान)", "Plant Pathology (पादप रोग विज्ञान)", "Horticulture (उद्यान विज्ञान)", "Botany / Agri. Botany (वनस्पति विज्ञान)", "Animal Husbandry (पशुपालन)", "Agriculture Officer (कृषि अधिकारी)", "Asst. Agriculture Officer (सहायक कृषि अधिकारी)", "Statistical Officer (Agri. Dept.) (सांख्यिकी)", "Assistant Agriculture Engineer (सहायक कृषि अभियंता)", "Krishi Paryavekshak / Agri. Supervisor (कृषि पर्यवेक्षक)"]
            },
            {
                name: "Animal Husbandry (पशुपालन, डेयरी)",
                desc: "https://animalhusbandry.rajasthan.gov.in",
                subCourses: ["Veterinary Officer (वैटनरी अधिकारी)", "Pashudhan Sahayak / Livestock Assistant (पशुधन सहायक)", "Pashu Parichar / Animal Attendant (पशु परिचर)"]
            },
            {
                name: "Archaeology & Museums (पुरातत्व, संग्रहालय)",
                desc: "https://museumsrajasthan.gov.in",
                subCourses: ["Exploration and Excavation Officer (अन्वेषण एवं उत्खनन अधिकारी)", "Curator (क्यूरेटर / संग्रहालय अध्यक्ष)"]
            },
            {
                name: "Ayurveda Department (आयुष सेवाएँ)",
                desc: "https://ayurved.rajasthan.gov.in",
                subCourses: ["Lecturer (Ayurved Dept.) (आयुर्वेद लेक्चरर)", "Ayush Officer (आयुष अधिकारी)", "Yoga & Prakritik Chikitsa Adhikari (योग एवं प्राकृतिक चिकित्सा अधिकारी)", "Compounder / Nurse Jr. Grade (कम्पाउंडर / नर्स जूनियर)"]
            },
            {
                name: "School Education (स्कूली शिक्षा)",
                desc: "https://education.rajasthan.gov.in",
                subCourses: ["REET (राजस्थान शिक्षक पात्रता परीक्षा)", "3rd Grade Teacher (तृतीय श्रेणी शिक्षक)", "Senior Teacher Grade II / 2nd Grade (वरिष्ठ शिक्षक ग्रेड II)", "School Lecturer (स्कूल लेक्चरर)", "Librarian Grade II (School Edu.) (पुस्तकालय अध्यक्ष)"]
            },
            {
                name: "Higher Education (उच्च शिक्षा)",
                desc: "https://hte.rajasthan.gov.in",
                subCourses: ["Assistant Professor (College Education) (सहायक प्रोफेसर)", "Librarian (College Education) (पुस्तकालय अध्यक्ष)", "PTI / Physical Training Instructor (College Edu.) (शारीरिक शिक्षा प्रशिक्षक)"]
            },
            {
                name: "Home Department (गृह विभाग पुलिस)",
                desc: "https://home.rajasthan.gov.in",
                subCourses: ["Police Constable (पुलिस कांस्टेबल)", "Sub Inspector (SI) / Platoon Commander (उप निरीक्षक)", "Deputy Jailor (उप जेलर)", "Assistant Jailor (सहायक जेलर)", "Jail Prahari / Jail Warder (जेल प्रहरी)"]
            }
        );
    }

    let html = '';
    coursesData.forEach((dept, idx) => {
        const listId = `list-dept-${idx}`;
        html += `
            <li class="course-dept-wrapper" style="border-bottom: 1px solid rgba(255,255,255,0.05);">
                <div class="course-item" style="border:none;">
                    <div class="check-icon">✓</div>
                    <div class="course-info" style="cursor: pointer; width: 100%;" onclick="toggleDept('${listId}', this)">
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                            <div>
                                <span class="course-name">${dept.name}</span>
                                <span class="course-desc" style="display: block;">${dept.desc}</span>
                            </div>
                            <svg class="chevron-icon" width="16" height="16" viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                                style="transition: transform 0.3s ease; opacity: 0.7;">
                                <polyline points="6 9 12 15 18 9"></polyline>
                            </svg>
                        </div>
                    </div>
                </div>
                <ul id="${listId}" class="sub-course-list" style="display: none; padding-left: 0; margin-top: 0; padding-bottom:10px;">
                    ${dept.subCourses.map((course, cIdx) => `
                        <li class="sub-course-item" onclick="handleCourseSelection('${dept.name}', '${course}')">
                            <span style="opacity:0.5; margin-right:5px; width:20px; display:inline-block;">${cIdx + 1}.</span> ${course}
                        </li>
                    `).join('')}
                </ul>
            </li>
        `;
    });

    container.innerHTML = html;
}

// Toggle Department Accordion
function toggleDept(listId, element) {
    const list = document.getElementById(listId);
    const icon = element.querySelector('.chevron-icon');

    if (!list) return;

    // Close others
    document.querySelectorAll('.sub-course-list').forEach(el => {
        if (el.id !== listId) el.style.display = 'none';
    });
    document.querySelectorAll('.chevron-icon').forEach(el => {
        if (el !== icon) el.style.transform = 'rotate(0deg)';
    });

    // Toggle current
    const isHidden = list.style.display === 'none' || list.style.display === '';

    if (isHidden) {
        list.style.display = 'block';
        if (icon) icon.style.transform = 'rotate(180deg)';
    } else {
        list.style.display = 'none';
        if (icon) icon.style.transform = 'rotate(0deg)';
    }
}

// Handle Course Selection
function handleCourseSelection(deptName, courseName) {
    console.log('Course Selected:', deptName, '-', courseName);

    // Remove selected from all
    document.querySelectorAll('.sub-course-item').forEach(el => el.classList.remove('selected'));

    // Add selected to clicked item
    if (event && event.target) {
        event.target.closest('.sub-course-item')?.classList.add('selected');
    }

    // Map course names to course IDs for dashboard update
    const courseIdMap = {
        'Class 10th': 'rbse-10th-science',
        'REET': 'reet-l1-psychology',
        'History': 'rbse-12th-history'
    };

    // Try to find matching course ID
    let courseId = null;
    if (courseIdMap[courseName]) {
        courseId = courseIdMap[courseName];
    } else if (courseName.includes('10th') || courseName.includes('Science')) {
        courseId = 'rbse-10th-science';
    } else if (courseName.includes('12th') || courseName.includes('History')) {
        courseId = 'rbse-12th-history';
    } else if (courseName.includes('REET') || courseName.includes('Psychology')) {
        courseId = 'reet-l1-psychology';
    }

    // Update dashboard and syllabus track if course ID found
    if (courseId && typeof updateCourseContent === 'function') {
        updateCourseContent(courseId);
    }

    // Show toast if available
    if (window.showToast) {
        window.showToast(`Course Selected: ${courseName}`);
    }
}

// Mobile Menu Toggle
function setupMobileMenu() {
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const headerActions = document.getElementById('header-actions');

    if (mobileBtn && headerActions) {
        mobileBtn.addEventListener('click', () => {
            headerActions.classList.toggle('show');
            if (headerActions.classList.contains('show')) {
                mobileBtn.innerText = 'Close ✕';
                mobileBtn.style.background = 'rgba(255, 255, 255, 0.1)';
            } else {
                mobileBtn.innerText = 'More ⬇';
                mobileBtn.style.background = '';
            }
        });
    }
}

// View Switching
function setupViewSwitching() {
    // Navigation bindings
    document.getElementById('home-btn')?.addEventListener('click', () => switchView('home-view'));
    document.getElementById('lock-syllabus-btn')?.addEventListener('click', () => switchView('syllabus-lock-view'));
    document.getElementById('desktop-course-btn')?.addEventListener('click', () => switchView('chat-view'));
    document.getElementById('mobile-course-btn-action')?.addEventListener('click', () => switchView('chat-view'));
}

// Switch View Function
function switchView(viewId) {
    const views = ['home-view', 'chat-view', 'syllabus-lock-view'];
    const slider = document.querySelector('.notification-slider');

    // Hide all views
    views.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.add('hidden');
    });

    // Show target view
    const target = document.getElementById(viewId);
    if (target) {
        target.classList.remove('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Update slider visibility
    if (slider) {
        slider.style.display = (viewId === 'home-view') ? 'block' : 'none';
    }

    // Update nav state
    const homeBtn = document.getElementById('home-btn');
    const lockBtn = document.getElementById('lock-syllabus-btn');
    const courseBtn = document.getElementById('desktop-course-btn');

    [homeBtn, lockBtn, courseBtn].forEach(btn => {
        if (btn) btn.classList.remove('active');
    });

    if (viewId === 'home-view' && homeBtn) homeBtn.classList.add('active');
    if (viewId === 'chat-view' && courseBtn) courseBtn.classList.add('active');
    if (viewId === 'syllabus-lock-view' && lockBtn) lockBtn.classList.add('active');
}

// Mock Test Handler
function handleFullTest() {
    alert('Mock Test Feature Coming Soon!');
}

// Toast Notification
window.showToast = function (message) {
    const toast = document.getElementById('toast-container');
    if (toast) {
        toast.textContent = message;
        toast.style.opacity = '1';
        setTimeout(() => {
            toast.style.opacity = '0';
        }, 3000);
    }
};
