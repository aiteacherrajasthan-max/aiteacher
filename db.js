/**
 * Mock Database Service
 * Handles data persistence for the application
 */

const DB = {
    // Initial data
    data: {
        users: [
            { id: 1, name: 'Admin User', role: 'admin', email: 'admin@example.com' },
            { id: 2, name: 'Teacher 1', role: 'teacher', email: 'teacher1@example.com' }
        ],
        settings: {
            theme: 'glass',
            notifications: true
        }
    },

    // Initialize database
    init() {
        console.log('Database Service Initialized');
        this.load();
    },

    // Save to local storage
    save() {
        localStorage.setItem('app_db', JSON.stringify(this.data));
        console.log('Data saved to storage');
    },

    // Load from local storage
    load() {
        const stored = localStorage.getItem('app_db');
        if (stored) {
            this.data = JSON.parse(stored);
            console.log('Data loaded from storage');
        }
    },

    // Get all users
    getUsers() {
        return this.data.users;
    },

    // Add a user
    addUser(user) {
        user.id = Date.now();
        this.data.users.push(user);
        this.save();
        return user;
    }
};

// Auto-init
DB.init();
