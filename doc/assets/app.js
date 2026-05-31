/* ── Theme ──────────────────────────────────────── */
(function () {
    const KEY = 'swoole_theme';
    const MODULES = 10;

    /* Apply saved theme immediately to avoid flash */
    const saved = localStorage.getItem(KEY) || 'dark';
    document.documentElement.setAttribute('data-theme', saved);

    /* Swap highlight.js theme stylesheet */
    function setHLTheme(theme) {
        const el = document.getElementById('hl-theme');
        if (!el) return;
        el.href = theme === 'light'
            ? 'https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/github.min.css'
            : 'https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/github-dark.min.css';
    }

    function toggleTheme() {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem(KEY, next);
        updateToggleLabel(next);
        setHLTheme(next);
    }

    function updateToggleLabel(theme) {
        const btn = document.getElementById('theme-toggle');
        if (!btn) return;
        btn.textContent = theme === 'dark' ? '☀ Light' : '⏾ Dark';
    }

    /* ── Progress ──────────────────────────────────── */
    function getCompleted() {
        try { return JSON.parse(localStorage.getItem('swoole_done') || '[]'); }
        catch { return []; }
    }

    function markDone(moduleId) {
        const done = getCompleted();
        if (!done.includes(moduleId)) {
            done.push(moduleId);
            localStorage.setItem('swoole_done', JSON.stringify(done));
        }
    }

    function isModuleDone(moduleId) {
        return getCompleted().includes(moduleId);
    }

    /* ── DOM ready ──────────────────────────────────── */
    document.addEventListener('DOMContentLoaded', function () {
        /* Apply theme to hl.js */
        setHLTheme(saved);
        updateToggleLabel(saved);

        /* Wire theme toggle button */
        const toggleBtn = document.getElementById('theme-toggle');
        if (toggleBtn) toggleBtn.addEventListener('click', toggleTheme);

        /* Complete button */
        const completeBtn = document.getElementById('btn-complete');
        if (completeBtn) {
            const moduleId = completeBtn.dataset.module;
            if (isModuleDone(moduleId)) {
                completeBtn.textContent = '✓ Completed';
                completeBtn.classList.add('done');
            }

            completeBtn.addEventListener('click', function () {
                if (completeBtn.classList.contains('done')) return;
                markDone(moduleId);
                completeBtn.textContent = '✓ Completed';
                completeBtn.classList.add('done');
            });
        }

        /* Index page: mark completed items and render progress bar */
        const items = document.querySelectorAll('.checklist-item[data-module]');
        if (items.length) {
            const done = getCompleted();
            items.forEach(function (item) {
                const mid = item.dataset.module;
                if (done.includes(mid)) {
                    item.classList.add('done');
                    let check = item.querySelector('.done-check');
                    if (!check) {
                        check = document.createElement('span');
                        check.className = 'done-check';
                        check.textContent = '✓';
                        item.appendChild(check);
                    }
                }
            });

            /* Progress bar */
            const count = done.filter(function (d) {
                return ['01','02','03','04','05','06','07','08','09','10'].includes(d);
            }).length;

            const barFill = document.getElementById('progress-fill');
            const barCount = document.getElementById('progress-count');
            if (barFill) barFill.style.width = Math.round((count / MODULES) * 100) + '%';
            if (barCount) barCount.textContent = count + ' / ' + MODULES + ' completed';
        }
    });
})();
