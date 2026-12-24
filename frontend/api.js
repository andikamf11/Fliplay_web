const API_BASE_URL = window.APP_CONFIG.API_BASE_URL;

function handleExpiredSession(message = 'Sesi kamu telah berakhir, silakan login kembali.') {
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userName');
    sessionStorage.setItem('flash_error', message);
    window.location.href = 'login.html';
}

async function apiFetch(endpoint, options = {}) {
    const token = localStorage.getItem('token');

    const headers = {
        Accept: 'application/json',
        ...(options.headers || {}),
    };

    if (!(options.body instanceof FormData) && options.body && !headers['Content-Type']) {
        headers['Content-Type'] = 'application/json';
    }

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers,
    });

    if (response.status === 401 && !options.skipAuthRedirect) {
        handleExpiredSession('Sesi berakhir atau token tidak valid. Silakan login kembali.');
        const err = new Error('Sesi berakhir, silakan login ulang.');
        err.status = 401;
        throw err;
    }

    if (response.status === 204) {
        return null;
    }

    const body = await response.json().catch(() => null);

    if (!response.ok) {
        const error = new Error(body?.message || `Terjadi kesalahan pada server (${response.status}).`);
        error.status = response.status;
        error.body = body;
        throw error;
    }

    return body;
}
