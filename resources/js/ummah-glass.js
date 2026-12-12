export function playSwitchClick(turnOn = true) {
    try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        const ctx = new Ctx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(turnOn ? 520 : 340, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(turnOn ? 880 : 210, ctx.currentTime + 0.06);
        gain.gain.setValueAtTime(0.07, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.07);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.08);
    } catch {}
}

function initRail() {
    const shell = document.getElementById('glass-shell');
    const rail = document.getElementById('glass-rail');
    const toggle = document.getElementById('rail-toggle-btn');
    if (!shell || !rail || !toggle) return;

    const applyState = (open) => {
        shell.classList.toggle('rail-open', open);
        rail.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    };

    try {
        const saved = localStorage.getItem('ummah-rail-open');
        if (saved === '1') applyState(true);
    } catch {}

    const toggleFn = () => {
        const next = !shell.classList.contains('rail-open');
        applyState(next);
        try {
            localStorage.setItem('ummah-rail-open', next ? '1' : '0');
        } catch {}
    };

    toggle.addEventListener('click', toggleFn);
    window.addEventListener('ummah:toggle-rail', toggleFn);
}

function initPalette() {
    const wrap = document.getElementById('command-palette');
    const input = document.getElementById('palette-search-input');
    const openBtns = document.querySelectorAll('[data-open-palette]');
    if (!wrap || !input) return;

    const open = () => {
        wrap.hidden = false;
        input.value = '';
        filterItems('');
        requestAnimationFrame(() => input.focus());
    };
    const close = () => {
        wrap.hidden = true;
    };

    const filterItems = (q) => {
        const query = q.trim().toLowerCase();
        wrap.querySelectorAll('[data-palette-item]').forEach((item) => {
            const text = (item.dataset.keywords || item.textContent || '').toLowerCase();
            item.hidden = query !== '' && !text.includes(query);
        });
    };

    openBtns.forEach((btn) => btn.addEventListener('click', open));
    wrap.addEventListener('click', (e) => {
        if (e.target === wrap || e.target.closest('[data-close-palette]')) close();
    });
    input.addEventListener('input', (e) => filterItems(e.target.value));
    window.addEventListener('ummah:toggle-palette', () => (wrap.hidden ? open() : close()));
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !wrap.hidden) close();
    });
}

function initModalsAndTabs() {
    document.addEventListener('click', (e) => {
        const openTrigger = e.target.closest('[data-modal-open]');
        if (openTrigger) {
            const target = document.getElementById(openTrigger.dataset.modalOpen);
            if (target) target.hidden = false;
        }
        const closeTrigger = e.target.closest('[data-modal-close]');
        if (closeTrigger) {
            const modal = closeTrigger.closest('.layer');
            if (modal) modal.hidden = true;
        }
        if (e.target.classList?.contains('layer')) {
            e.target.hidden = true;
        }

        const tabBtn = e.target.closest('[data-tab-target]');
        if (tabBtn) {
            const group = tabBtn.closest('[data-tab-group]');
            if (!group) return;
            group.querySelectorAll('[data-tab-target]').forEach((btn) => {
                btn.classList.remove('on');
                btn.setAttribute('aria-pressed', 'false');
            });
            tabBtn.classList.add('on');
            tabBtn.setAttribute('aria-pressed', 'true');
            const targetId = tabBtn.dataset.tabTarget;
            group.querySelectorAll('[data-tab-panel]').forEach((panel) => {
                panel.hidden = panel.dataset.tabPanel !== targetId;
            });
        }
    });

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            document.querySelectorAll('.layer:not([hidden])').forEach((layer) => {
                layer.hidden = true;
            });
        }
    });
}

function initLampLogin() {
    const stage = document.getElementById('lamp-login-stage');
    if (!stage) return;

    const cord = stage.querySelector('[data-lamp-cord]');
    const lightBtn = stage.querySelector('[data-lamp-toggle]');
    const toneBtns = stage.querySelectorAll('[data-lamp-tone]');
    let soundOn = true;
    const soundBtn = stage.querySelector('[data-lamp-sound]');

    const toggleLight = () => {
        const lit = !stage.classList.contains('lit');
        stage.classList.toggle('lit', lit);
        if (soundOn) playSwitchClick(lit);
    };

    cord?.addEventListener('click', toggleLight);
    lightBtn?.addEventListener('click', toggleLight);
    toneBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            stage.dataset.tone = btn.dataset.lampTone;
            toneBtns.forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
        });
    });
    soundBtn?.addEventListener('click', () => {
        soundOn = !soundOn;
        soundBtn.setAttribute('aria-pressed', soundOn ? 'true' : 'false');
    });
}

function initHangingCards() {
    document.querySelectorAll('[data-hanging-card]').forEach((wrap) => {
        const inner = wrap.querySelector('.scout-card-inner');
        const flipBtn = wrap.querySelector('[data-flip-card]');
        const skinBtns = wrap.querySelectorAll('[data-card-skin]');
        const faces = wrap.querySelectorAll('.scout-card-face');

        const doFlip = () => inner?.classList.toggle('flipped');
        wrap.querySelector('.scout-card-3d')?.addEventListener('click', doFlip);
        flipBtn?.addEventListener('click', (e) => {
            e.stopPropagation();
            doFlip();
        });

        skinBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                const skin = btn.dataset.cardSkin;
                faces.forEach((f) => {
                    f.classList.remove('theme-obsidian', 'theme-holo', 'theme-cyber', 'theme-titanium');
                    f.classList.add(`theme-${skin}`);
                });
            });
        });
    });
}

function initGlassyCheckout() {
    document.querySelectorAll('[data-checkout-root]').forEach((root) => {
        const card = root.querySelector('.pc-tilt');
        card?.addEventListener('pointermove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
            const y = ((e.clientY - rect.top) / rect.height - 0.5) * -14;
            card.style.transform = `rotateX(${y.toFixed(1)}deg) rotateY(${x.toFixed(1)}deg)`;
        });
        card?.addEventListener('pointerleave', () => {
            card.style.transform = '';
        });

        const holdBtn = root.querySelector('[data-hold-pay]');
        const fill = root.querySelector('.co-hold-fill');
        const form = root.querySelector('form');
        let timer = null;
        let pct = 0;

        const stopHold = () => {
            clearInterval(timer);
            timer = null;
            if (pct < 100 && fill) fill.style.width = '0%';
            pct = 0;
        };

        holdBtn?.addEventListener('pointerdown', () => {
            clearInterval(timer);
            pct = 0;
            timer = setInterval(() => {
                pct += 8;
                if (fill) fill.style.width = `${Math.min(pct, 100)}%`;
                if (pct >= 100) {
                    clearInterval(timer);
                    playSwitchClick(true);
                    form?.requestSubmit();
                }
            }, 60);
        });
        holdBtn?.addEventListener('pointerup', stopHold);
        holdBtn?.addEventListener('pointerleave', stopHold);
    });
}

function initHoopUploader() {
    document.querySelectorAll('[data-hoop-upload]').forEach((box) => {
        const input = box.querySelector('input[type="file"]');
        const label = box.querySelector('[data-hoop-filename]');
        const progress = box.querySelector('.progress-fill');

        const showSelected = (file) => {
            if (!file) return;
            if (label) label.textContent = `${file.name} (${Math.max(1, Math.round(file.size / 1024))} KB)`;
            if (progress) progress.style.width = '100%';
        };

        input?.addEventListener('change', () => showSelected(input.files?.[0]));
        box.addEventListener('dragover', (e) => {
            e.preventDefault();
            box.classList.add('dragover');
        });
        box.addEventListener('dragleave', () => box.classList.remove('dragover'));
        box.addEventListener('drop', (e) => {
            e.preventDefault();
            box.classList.remove('dragover');
            if (e.dataTransfer?.files?.length && input) {
                input.files = e.dataTransfer.files;
                showSelected(e.dataTransfer.files[0]);
            }
        });
    });
}

export function initUmmahGlass() {
    try {
        const doc = document.documentElement;
        if (!doc.dataset.accent) {
            doc.dataset.accent = localStorage.getItem('ummah-accent') || 'burgundy';
        }
        const savedMotion = localStorage.getItem('ummah-motion');
        if (savedMotion) doc.dataset.motion = savedMotion;
    } catch {}

    document.addEventListener('pointermove', (e) => {
        const panel = e.target.closest?.('.g-panel');
        if (!panel) return;
        const rect = panel.getBoundingClientRect();
        panel.style.setProperty('--mx', `${Math.round(((e.clientX - rect.left) / rect.width) * 100)}%`);
        panel.style.setProperty('--my', `${Math.round(((e.clientY - rect.top) / rect.height) * 100)}%`);
    });

    window.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            window.dispatchEvent(new CustomEvent('ummah:toggle-palette'));
        }
        if (e.key === '[' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) {
            window.dispatchEvent(new CustomEvent('ummah:toggle-rail'));
        }
    });

    document.querySelectorAll('[data-dismiss-toast]').forEach((btn) => {
        btn.addEventListener('click', () => btn.closest('.toast')?.remove());
    });

    initRail();
    initPalette();
    initModalsAndTabs();
    initHangingCards();
    initGlassyCheckout();
    initHoopUploader();
}

window.ummahGlass = {
    setAccent(accent) {
        document.documentElement.dataset.accent = accent;
        try {
            localStorage.setItem('ummah-accent', accent);
        } catch {}
    },
    toggleMotion() {
        const next = document.documentElement.dataset.motion === 'reduced' ? 'full' : 'reduced';
        document.documentElement.dataset.motion = next;
        try {
            localStorage.setItem('ummah-motion', next);
        } catch {}
        return next;
    },
    playSwitchClick,
};
