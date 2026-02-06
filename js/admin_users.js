function loadUsers() {
    if (typeof DB !== 'undefined') {
        const users = DB.getUsers();
        // Updated selector to match the new standalone page structure if simplified
        // But we will keep the ID 'view-users' wrapper or just target the tbody directly if unique in the new page
        // Let's assume the new page has <tbody id="users-table-body"> or we target likely selector
        let tbody = document.querySelector('#users-table-body');
        if (!tbody) tbody = document.querySelector('tbody'); // Fallback for simple page

        if (tbody && users.length > 0) {
            tbody.innerHTML = users.map(user => `
                <tr>
                    <td style="color: var(--text-muted);">#${user.id}</td>
                    <td>
                        <div style="font-weight: 500; color: white;">${user.name}</div>
                        <div style="font-size: 0.75rem; color: var(--text-muted);">${user.email}</div>
                    </td>
                    <td>${user.mobile || '-'}</td>
                    <td>${user.district || '-'}</td>
                    <td>${user.course || '-'}</td>
                    <td style="color: var(--accent);">Premium (1 Year)</td>
                    <td>${user.date || '-'}</td>
                    <td>-</td>
                    <td><span class="status-badge status-active">Active</span></td>
                    <td>
                        <button style="background: transparent; border: 1px solid rgba(255,255,255,0.2); border-radius: 4px; color: var(--text-muted); cursor: pointer; padding: 4px 8px;">Edit</button>
                    </td>
                </tr>
            `).join('');
        } else if (tbody) {
            tbody.innerHTML = '<tr><td colspan="10" style="text-align: center; padding: 40px; color: var(--text-muted);">No users found</td></tr>';
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    loadUsers();
});
