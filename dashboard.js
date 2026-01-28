// Dashboard JavaScript - Original Design Match

document.addEventListener('DOMContentLoaded', function() {
    console.log('AI Teacher Dashboard Loaded');
    
    // Render courses list
    renderAllowedCourses();
    
    // Mobile menu toggle
    setupMobileMenu();
    
    // View switching
    setupViewSwitching();
});

// Render Allowed Courses (Simplified version matching original structure)
function renderAllowedCourses() {
    const container = document.getElementById('dynamic-course-list');
    const loadingMsg = document.getElementById('courses-loading-msg');
    
    if (!container) return;
    
    // Hide loading message
    if (loadingMsg) loadingMsg.style.display = 'none';
    
    // Sample courses data (matching original structure)
    const coursesData = [
        {
            name: "RBSE Classes 6th To 10th",
            desc: "राजस्थान बोर्ड (All Subjects)",
            subCourses: ["Class 6th", "Class 7th", "Class 8th", "Class 9th", "Class 10th"]
        },
        {
            name: "English",
            desc: "Complete English Course",
            subCourses: ["Grammar", "Vocabulary", "Spoken English", "Competitive Exams"]
        },
        {
            name: "Common Eligibility Test (CET)",
            desc: "समान पात्रता परीक्षा",
            subCourses: ["Graduate Level", "Senior Secondary (12th) Level"]
        },
        {
            name: "Police Department",
            desc: "कानून-व्यवस्था, सुरक्षा",
            subCourses: ["Constable", "SI / ASI", "RAS (DSP)", "RAC", "Radio Operator", "Driver", "Cyber Crime", "Police Band", "Wireless", "Ministerial"]
        },
        {
            name: "Education Department",
            desc: "स्कूल शिक्षा",
            subCourses: ["REET", "3rd Grade Teacher", "2nd Grade Teacher", "1st Grade Teacher (Lecturer)", "School Lecturer", "PTI", "Librarian", "Lab Assistant", "Sanskrit Teacher", "Education Clerk"]
        }
    ];
    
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
    event.target.closest('.sub-course-item')?.classList.add('selected');
    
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
window.showToast = function(message) {
    const toast = document.getElementById('toast-container');
    if (toast) {
        toast.textContent = message;
        toast.style.opacity = '1';
        setTimeout(() => {
            toast.style.opacity = '0';
        }, 3000);
    }
};
