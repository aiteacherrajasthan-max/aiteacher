function loadDashboard() {
    if (typeof DB !== 'undefined') {
        const users = DB.getUsers();
        const totalEl = document.getElementById('stat-total-students');
        const activeEl = document.getElementById('stat-active-now');

        if (totalEl) totalEl.textContent = users.length;
        if (activeEl) activeEl.textContent = Math.floor(users.length * 0.15) || 0;

        const tbody = document.getElementById('dashboard-registrations-body');
        if (tbody && users.length > 0) {
            tbody.innerHTML = users.slice(0, 5).map(user => `
                <tr>
                    <td>
                        <div style="display: flex; gap: 10px; align-items: center;">
                            <div style="width: 32px; height: 32px; background: rgba(67, 97, 238, 0.2); border-radius: 50%; color: var(--primary); display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.8rem;">
                                ${user.name.charAt(0)}
                            </div>
                            <div>
                                <div style="font-weight: 500; color: white;">${user.name}</div>
                                <div style="font-size: 0.75rem; color: var(--text-muted);">${user.email}</div>
                            </div>
                        </div>
                    </td>
                    <td>${user.mobile || '-'}</td>
                    <td>${user.district || 'Unknown'}</td>
                    <td>${user.course || '-'}</td>
                    <td style="color: var(--accent);">Premium (1 Year)</td>
                    <td>${user.date || '-'}</td>
                    <td><span class="status-badge status-active">Active</span></td>
                    <td>
                        <button style="background: transparent; border: 1px solid rgba(255,255,255,0.2); border-radius: 4px; color: var(--text-muted); cursor: pointer; padding: 4px 8px;">View</button>
                    </td>
                </tr>
            `).join('');
        } else if (tbody) {
            tbody.innerHTML = '<tr><td colspan="8" style="text-align: center; padding: 40px; color: var(--text-muted);">No registrations yet</td></tr>';
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    loadDashboard();
});
