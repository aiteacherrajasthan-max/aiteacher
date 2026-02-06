/**
 * Database Service
 * Handles persistence and course data
 */

const DB = {
    // Initial State
    state: {
        lockedCourse: null,
        user: {
            name: 'Future Officer',
            mobile: '+91 98765 43210'
        },
        fullTests: {} // date -> count or course -> lastDate
    },

    init() {
        console.log("DB Service Initialized");
        this.load();
    },

    save() {
        localStorage.setItem('raj_ai_db', JSON.stringify(this.state));
    },

    load() {
        const stored = localStorage.getItem('raj_ai_db');
        if (stored) {
            this.state = JSON.parse(stored);
        }
    },

    // --- Course Data Methods ---

    // Get a cached course or return null
    getCourse(deptId, courseId) {
        // In a real app, this might fetch from a larger cache or server
        // For now, we return null to force AI generation or return a mock if saved
        const key = `course_${deptId}_${courseId}`;
        const stored = localStorage.getItem(key);
        return stored ? JSON.parse(stored) : null;
    },

    saveCourse(deptId, courseId, data) {
        const key = `course_${deptId}_${courseId}`;
        localStorage.setItem(key, JSON.stringify(data));
    },

    // --- Locked Syllabus Methods ---

    saveLockedCourse(data) {
        this.state.lockedCourse = data;
        this.save();
    },

    getLockedCourse() {
        return this.state.lockedCourse;
    },

    // --- Test Logic ---

    canTakeFullTest(courseName) {
        // Limit to 1 per day
        const today = new Date().toISOString().split('T')[0];
        const lastTest = this.state.fullTests[courseName];
        return lastTest !== today;
    },

    recordFullTest(courseName) {
        const today = new Date().toISOString().split('T')[0];
        this.state.fullTests[courseName] = today;
        this.save();
    }
};

DB.init();
