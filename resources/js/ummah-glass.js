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
    initCardScanners();
    initFeatureBulkControls();
    initAutomationControls();
}

function playScanTone(type = 'ok') {
    try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        const ctx = new Ctx();
        const beep = (freq, startOffset, duration) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = type === 'alarm' ? 'sawtooth' : 'sine';
            osc.frequency.setValueAtTime(freq, ctx.currentTime + startOffset);
            gain.gain.setValueAtTime(type === 'alarm' ? 0.14 : 0.08, ctx.currentTime + startOffset);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + startOffset + duration);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(ctx.currentTime + startOffset);
            osc.stop(ctx.currentTime + startOffset + duration);
        };
        if (type === 'alarm') {
            beep(920, 0, 0.16);
            beep(640, 0.2, 0.16);
            beep(920, 0.4, 0.24);
        } else if (type === 'warn') {
            beep(580, 0, 0.08);
            beep(580, 0.12, 0.08);
        } else {
            beep(880, 0, 0.1);
            beep(1180, 0.1, 0.12);
        }
    } catch {}
}

function initCardScanners() {
    const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content || '';

    document.querySelectorAll('[data-scanner-root]').forEach((root) => {
        const mode = root.dataset.scannerMode || 'enroll'; // 'enroll' | 'attendance'
        const decodeUrl = root.dataset.decodeUrl || '/cards/decode-qr';
        const attendanceUrl = root.dataset.attendanceUrl || '';
        const qrInput = root.querySelector('[data-qr-input]');
        const nfcInput = root.querySelector('[data-nfc-input]');
        const statusBox = root.querySelector('[data-scanner-status]');
        const videoWrap = root.querySelector('[data-video-wrap]');
        const video = root.querySelector('video');
        const logList = root.querySelector('[data-scan-log]');
        const directionSel = root.querySelector('[data-scan-direction]');
        const hidInput = root.querySelector('[data-hid-input]');
        const hidMethodSel = root.querySelector('[data-hid-method]');

        let stream = null;
        let scanTimer = null;
        let scanning = false;
        let lastCode = '';
        let lastCodeAt = 0;

        const setStatus = (msg, level = 'info') => {
            if (!statusBox) return;
            statusBox.hidden = false;
            statusBox.textContent = msg;
            statusBox.className = 'p-3 rounded-2xl text-xs font-bold border transition ' + (
                level === 'alarm'
                    ? 'bg-red-600 text-white border-red-700 animate-pulse'
                    : level === 'ok'
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                        : level === 'warn'
                            ? 'bg-amber-50 text-amber-800 border-amber-300'
                            : level === 'error'
                                ? 'bg-red-50 text-red-700 border-red-300'
                                : 'bg-white/70 text-[var(--ink)] border-black/10'
            );
        };

        const stopCamera = () => {
            scanning = false;
            if (scanTimer) {
                clearInterval(scanTimer);
                scanTimer = null;
            }
            if (stream) {
                stream.getTracks().forEach((t) => t.stop());
                stream = null;
            }
            if (videoWrap) videoWrap.hidden = true;
        };

        const handleCode = async (scanMethod, codeValue) => {
            const code = String(codeValue || '').trim();
            if (!code) return;

            const now = Date.now();
            if (code === lastCode && now - lastCodeAt < 2400) {
                return;
            }
            lastCode = code;
            lastCodeAt = now;

            if (mode === 'enroll') {
                if (scanMethod === 'qr' && qrInput) {
                    qrInput.value = code;
                    playScanTone('ok');
                    setStatus(`تم التقاط رمز QR بنجاح: ${code}`, 'ok');
                    stopCamera();
                } else if (scanMethod === 'nfc' && nfcInput) {
                    nfcInput.value = code.toUpperCase();
                    playScanTone('ok');
                    setStatus(`تمت قراءة شريحة NFC بنجاح: ${nfcInput.value}`, 'ok');
                }
                return;
            }

            if (mode === 'attendance' && attendanceUrl) {
                try {
                    const res = await fetch(attendanceUrl, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Accept': 'application/json',
                            'X-CSRF-TOKEN': csrfToken,
                        },
                        body: JSON.stringify({
                            method: scanMethod,
                            card_identifier: code,
                            direction: directionSel?.value || 'in',
                        }),
                    });

                    const data = await res.json();
                    const lvl = data.alert_level || (data.accepted ? 'ok' : 'error');
                    playScanTone(lvl === 'lost_alarm' ? 'alarm' : (lvl === 'warn' ? 'warn' : (data.accepted ? 'ok' : 'alarm')));
                    setStatus(data.message || 'تمت المعالجة', lvl === 'lost_alarm' ? 'alarm' : lvl);

                    if (logList) {
                        const row = document.createElement('div');
                        row.className = 'pcard flex justify-between items-center text-xs ' + (lvl === 'lost_alarm' ? 'border-red-500 bg-red-50 text-red-800 font-bold' : '');
                        row.innerHTML = `<span>${data.message}</span><small class="mono-id">${scanMethod.toUpperCase()} · ${new Date().toLocaleTimeString()}</small>`;
                        logList.prepend(row);
                    }

                    if (data.person_id && data.status_label) {
                        const badge = document.querySelector(`[data-member-status="${data.person_id}"]`);
                        if (badge) {
                            badge.textContent = data.status_label;
                            badge.className = 'status ' + (data.status === 'present_on_time' || data.status === 'absent_excused' || data.status === 'exempt' ? 'on' : (data.status === 'late' ? 'warn' : 'late'));
                        }
                    }
                } catch {
                    setStatus('تعذر الاتصال بالخادم لتسجيل القراءة.', 'error');
                }
            }
        };

        root.querySelector('[data-qr-scanner-btn]')?.addEventListener('click', async () => {
            if (scanning) {
                stopCamera();
                setStatus('تم إيقاف الكاميرا.', 'info');
                return;
            }

            if (!navigator.mediaDevices?.getUserMedia) {
                setStatus('الكاميرا تتطلب اتصالاً آمناً (HTTPS أو localhost) ومتصفحاً حديثاً.', 'error');
                return;
            }

            try {
                stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
                if (video) {
                    video.srcObject = stream;
                    await video.play();
                }
                if (videoWrap) videoWrap.hidden = false;
                scanning = true;
                setStatus('الكاميرا نشطة — وجّه رمز الـ QR أمام العدسة...', 'info');

                const hasBarcode = 'BarcodeDetector' in window;
                const detector = hasBarcode ? new window.BarcodeDetector({ formats: ['qr_code'] }) : null;
                const canvas = document.createElement('canvas');
                const ctx = canvas.getContext('2d');
                let busy = false;

                scanTimer = setInterval(async () => {
                    if (!scanning || busy || !video || video.readyState < 2) return;
                    busy = true;
                    try {
                        if (detector) {
                            const codes = await detector.detect(video);
                            if (codes.length && codes[0].rawValue) {
                                await handleCode('qr', codes[0].rawValue);
                                busy = false;
                                return;
                            }
                        }

                        canvas.width = Math.min(video.videoWidth || 480, 640);
                        canvas.height = Math.round(canvas.width * ((video.videoHeight || 360) / (video.videoWidth || 480)));
                        ctx?.drawImage(video, 0, 0, canvas.width, canvas.height);
                        const res = await fetch(decodeUrl, {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json',
                                'Accept': 'application/json',
                                'X-CSRF-TOKEN': csrfToken,
                            },
                            body: JSON.stringify({ image: canvas.toDataURL('image/png') }),
                        });
                        const data = await res.json();
                        if (data.found && data.code) {
                            await handleCode('qr', data.code);
                        }
                    } catch {}
                    busy = false;
                }, 420);
            } catch {
                setStatus('تعذر فتح الكاميرا — تأكد من منح إذن الكاميرا في المتصفح.', 'error');
            }
        });

        root.querySelector('[data-qr-stop-btn]')?.addEventListener('click', () => {
            stopCamera();
            setStatus('تم إيقاف ماسح الكاميرا.', 'info');
        });

        root.querySelector('[data-nfc-scanner-btn]')?.addEventListener('click', async () => {
            if (!('NDEFReader' in window)) {
                setStatus('متصفح هذا الجهاز لا يدعم Web NFC المباشر (يعمل عبر Google Chrome على أندرويد + HTTPS). استخدم قارئ NFC USB أو الإدخال اليدوي في الخانة.', 'warn');
                nfcInput?.focus();
                hidInput?.focus();
                return;
            }

            try {
                const ndef = new window.NDEFReader();
                await ndef.scan();
                setStatus('قارئ NFC بالهاتف نشط — قرّب بطاقة الـ NFC من ظهر الهاتف الآن...', 'info');
                ndef.onreading = (event) => {
                    let uid = event.serialNumber || '';
                    if (!uid && event.message?.records?.length) {
                        try {
                            uid = new TextDecoder().decode(event.message.records[0].data);
                        } catch {}
                    }
                    if (uid) {
                        handleCode('nfc', uid);
                    } else {
                        setStatus('تمت ملامسة بطاقة بدون معرّف قابل للقراءة.', 'warn');
                    }
                };
                ndef.onreadingerror = () => setStatus('تعذرت قراءة بطاقة NFC — أعد المحاولة مع التثبيت لحظة.', 'error');
            } catch {
                setStatus('تعذر تشغيل Web NFC — تأكد من تفعيل NFC في إعدادات الهاتف والسماح لـ Chrome.', 'error');
            }
        });

        hidInput?.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                const val = hidInput.value;
                hidInput.value = '';
                handleCode(hidMethodSel?.value || 'qr', val);
            }
        });

        root.querySelector('[data-hid-submit]')?.addEventListener('click', () => {
            if (!hidInput) return;
            const val = hidInput.value;
            hidInput.value = '';
            handleCode(hidMethodSel?.value || 'qr', val);
        });
    });
}

function initFeatureBulkControls() {
    document.querySelectorAll('[data-feature-bulk-root]').forEach((root) => {
        const tableSection = root.closest('.bento') || document;
        const checkboxes = Array.from(tableSection.querySelectorAll('[data-feature-checkbox]'));
        const countEl = root.querySelector('[data-selected-count]');
        const filterInput = root.querySelector('[data-feature-filter]');
        const rows = Array.from(tableSection.querySelectorAll('[data-feature-row]'));

        const refreshCount = () => {
            const count = checkboxes.filter((cb) => cb.checked).length;
            if (countEl) {
                countEl.textContent = String(count);
            }
        };

        checkboxes.forEach((cb) => cb.addEventListener('change', refreshCount));

        root.querySelectorAll('[data-feature-select]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const mode = btn.dataset.featureSelect;
                checkboxes.forEach((cb) => {
                    const row = cb.closest('[data-feature-row]');
                    if (mode === 'all') {
                        if (!row || !row.hidden) {
                            cb.checked = true;
                        }
                    } else if (mode === 'none') {
                        cb.checked = false;
                    } else if (mode === 'enabled') {
                        cb.checked = cb.dataset.isEnabled === '1';
                    }
                });
                refreshCount();
            });
        });

        filterInput?.addEventListener('input', () => {
            const query = filterInput.value.trim().toLowerCase();
            rows.forEach((row) => {
                const haystack = (row.dataset.search || '').toLowerCase();
                row.hidden = query !== '' && !haystack.includes(query);
            });
        });

        refreshCount();
    });
}

function initAutomationControls() {
    document.querySelectorAll('[data-automation-bulk-root]').forEach((root) => {
        const rows = Array.from(root.querySelectorAll('[data-auto-row]'));
        const checkboxes = Array.from(root.querySelectorAll('[data-auto-checkbox]'));
        const countEl = root.querySelector('[data-auto-selected-count]');
        const searchInput = root.querySelector('[data-auto-search]');
        let activeFilter = 'all';

        const refreshCount = () => {
            if (countEl) {
                countEl.textContent = String(checkboxes.filter((c) => c.checked).length);
            }
        };

        const applyFilter = () => {
            const q = (searchInput?.value || '').trim().toLowerCase();
            rows.forEach((row) => {
                const isEnabled = row.dataset.enabled === '1';
                const isMandatory = row.dataset.mandatory === '1';
                const hay = (row.dataset.search || '').toLowerCase();

                let matchFilter = true;
                if (activeFilter === 'enabled') matchFilter = isEnabled;
                else if (activeFilter === 'disabled') matchFilter = !isEnabled;
                else if (activeFilter === 'mandatory') matchFilter = isMandatory;

                const matchQuery = q === '' || hay.includes(q);
                row.hidden = !(matchFilter && matchQuery);
            });
        };

        checkboxes.forEach((cb) => cb.addEventListener('change', refreshCount));

        root.querySelectorAll('[data-auto-filter]').forEach((btn) => {
            btn.addEventListener('click', () => {
                activeFilter = btn.dataset.autoFilter || 'all';
                root.querySelectorAll('[data-auto-filter]').forEach((b) => {
                    b.classList.toggle('accent', b === btn);
                    b.classList.toggle('glass', b !== btn);
                });
                applyFilter();
            });
        });

        root.querySelectorAll('[data-auto-select]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const mode = btn.dataset.autoSelect;
                checkboxes.forEach((cb) => {
                    const row = cb.closest('[data-auto-row]');
                    if (mode === 'all') {
                        if (!row || !row.hidden) cb.checked = true;
                    } else if (mode === 'none') {
                        cb.checked = false;
                    }
                });
                refreshCount();
            });
        });

        searchInput?.addEventListener('input', applyFilter);
        refreshCount();
    });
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
