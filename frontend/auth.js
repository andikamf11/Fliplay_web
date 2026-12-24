function getToken() {
    return localStorage.getItem('token');
}

function getRole() {
    return localStorage.getItem('userRole');
}

function getUserName() {
    return localStorage.getItem('userName') || 'Pengguna';
}

function setSession(token, user) {
    localStorage.setItem('token', token);
    localStorage.setItem('userRole', user?.role || 'user');
    localStorage.setItem('userName', user?.name || 'Pengguna');
}

function clearSession() {
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userName');
}

function isAuthenticated() {
    return Boolean(getToken());
}

function isCreator() {
    return isAuthenticated() && getRole() === 'creator';
}

function escapeHtml(value) {
    if (value === null || value === undefined) return '';
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function consumeFlashMessage(alertEl) {
    if (!alertEl) return;
    const errorMsg = sessionStorage.getItem('flash_error');
    const successMsg = sessionStorage.getItem('flash_success');
    sessionStorage.removeItem('flash_error');
    sessionStorage.removeItem('flash_success');

    if (errorMsg) {
        showAlert(alertEl, errorMsg, 'error');
    } else if (successMsg) {
        showAlert(alertEl, successMsg, 'success');
    }
}

function showAlert(el, message, type = 'error') {
    if (!el) return;
    el.textContent = message;
    el.className = `alert alert-${type}`;
    el.classList.remove('hidden');
}

function hideAlert(el) {
    if (!el) return;
    el.textContent = '';
    el.classList.add('hidden');
}

function showFieldErrors(form, errors) {
    if (!errors || typeof errors !== 'object') return;
    Object.entries(errors).forEach(([field, messages]) => {
        const errorEl = form.querySelector(`#error-${field}`);
        if (errorEl) {
            errorEl.textContent = Array.isArray(messages) ? messages[0] : String(messages);
        }
    });
}

function clearFieldErrors(form) {
    form.querySelectorAll('.field-error').forEach((el) => {
        el.textContent = '';
    });
}

async function logout() {
    const logoutBtn = document.querySelector('#logout-btn');
    if (logoutBtn) {
        logoutBtn.disabled = true;
        logoutBtn.textContent = 'Keluar...';
    }

    try {
        await apiFetch('/auth/logout', { method: 'POST', skipAuthRedirect: true });
    } catch (_) {
    } finally {
        clearSession();
        sessionStorage.setItem('flash_success', 'Kamu berhasil logout.');
        window.location.href = 'login.html';
    }
}

function renderNavigation() {
    const creatorLink = document.querySelector('#creator-studio-menu');
    const authGuestEl = document.querySelector('#nav-guest');
    const authUserEl = document.querySelector('#nav-user');
    const navUserName = document.querySelector('#nav-user-name');
    const navUserRole = document.querySelector('#nav-user-role');
    const logoutBtn = document.querySelector('#logout-btn');

    if (creatorLink) {
        if (isCreator()) {
            creatorLink.classList.remove('hidden');
        } else {
            creatorLink.classList.add('hidden');
        }
    }

    if (isAuthenticated()) {
        if (authGuestEl) authGuestEl.classList.add('hidden');
        if (authUserEl) authUserEl.classList.remove('hidden');
        if (navUserName) navUserName.textContent = getUserName();
        if (navUserRole) navUserRole.textContent = getRole();
    } else {
        if (authGuestEl) authGuestEl.classList.remove('hidden');
        if (authUserEl) authUserEl.classList.add('hidden');
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', logout);
    }
}

function guardCreatorPage() {
    if (!isAuthenticated()) {
        sessionStorage.setItem('flash_error', 'Silakan login terlebih dahulu untuk mengakses Creator Studio.');
        window.location.href = 'login.html';
        return false;
    }

    if (getRole() !== 'creator') {
        sessionStorage.setItem('flash_error', 'Akses ditolak (403): Halaman Creator Studio hanya untuk role creator.');
        window.location.href = 'login.html';
        return false;
    }

    return true;
}
