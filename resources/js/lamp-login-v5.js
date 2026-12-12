// Lamp Login V5 exact geometry, Verlet cord physics, audio click, dust & fireflies
const CX = 150;
const TOP_ELLIPSE = { y: 94, rx: 66, ry: 15 };
const BOT_ELLIPSE = { y: 200, rx: 88, ry: 20 };
const STEP_DEG = 5.625;
const VALLEY_SCALE = 0.972;

function ellipseArcPoints(e, startDeg, endDeg) {
    const count = Math.round(Math.abs(endDeg - startDeg) / STEP_DEG);
    const dir = Math.sign(endDeg - startDeg);
    return Array.from({ length: count + 1 }, (_, idx) => {
        const rad = ((startDeg + dir * idx * STEP_DEG) * Math.PI) / 180;
        const scale = idx % 2 ? VALLEY_SCALE : 1;
        return [CX + e.rx * scale * Math.sin(rad), e.y - e.ry * scale * Math.cos(rad)];
    });
}

const ptStr = ([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`;
const linePath = (pts) => `M${pts.map(ptStr).join(' L')}`;

function buildLampSvgPaths(svg) {
    const topFront = ellipseArcPoints(TOP_ELLIPSE, -90, 90);
    const botFront = ellipseArcPoints(BOT_ELLIPSE, -90, 90);
    const topBack = ellipseArcPoints(TOP_ELLIPSE, 90, 270);
    const botBack = ellipseArcPoints(BOT_ELLIPSE, 90, 270);

    const shadeD = `${linePath(topFront)} L${[...botFront].reverse().map(ptStr).join(' L')} Z`;
    const mouthD = `${linePath(botFront)} L${botBack.slice(1, -1).map(ptStr).join(' L')} Z`;

    let pleatShadows = '';
    let pleatRidges = '';
    let pleatValleys = '';
    for (let i = 0; i < topFront.length - 1; i += 1) {
        if (i % 2 === 0) {
            pleatShadows += `M${ptStr(topFront[i])} L${ptStr(topFront[i + 1])} L${ptStr(botFront[i + 1])} L${ptStr(botFront[i])} Z`;
        }
        if (i === 0) continue;
        const seam = `M${ptStr(topFront[i])} L${ptStr(botFront[i])}`;
        if (i % 2) pleatValleys += seam;
        else pleatRidges += seam;
    }

    let innerFolds = '';
    for (let i = 2; i < botBack.length - 2; i += 2) {
        innerFolds += `M${ptStr(botBack[i])} L${ptStr(topBack[i])}`;
    }

    const setD = (sel, d) => svg.querySelectorAll(sel).forEach((el) => el.setAttribute('d', d));
    setD('.shade, .shade-bloom', shadeD);
    setD('.mouth-fill', mouthD);
    setD('.pleat-shadows', pleatShadows);
    setD('.pleat-ridges', pleatRidges);
    setD('.pleat-valleys', pleatValleys);
    setD('.inner-folds', innerFolds);
    setD('.shade-binding-top, .shade-rim', linePath(topFront));
    setD('.shade-binding-bot, .shade-lip', linePath(botFront));
    setD('.mouth-rim', linePath(botBack));
    setD('.moon-edge', `M${ptStr(topFront[0])} L${ptStr(botFront[0])}`);
    const clipMouth = svg.querySelector('#mouthClipPath');
    if (clipMouth) clipMouth.setAttribute('d', mouthD);
}

let audioCtx = null;
let noiseBuf = null;

function ensureAudio() {
    if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        try {
            audioCtx = new Ctx();
        } catch {
            return;
        }
    }
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
}

function playSwitchAudio(on) {
    if (!audioCtx || audioCtx.state === 'closed') return;
    if (!noiseBuf) {
        const len = Math.floor(audioCtx.sampleRate * 0.05);
        noiseBuf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
        const data = noiseBuf.getChannelData(0);
        for (let i = 0; i < len; i += 1) data[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 3;
    }
    const burst = (t, freq, gainAmt) => {
        const src = audioCtx.createBufferSource();
        src.buffer = noiseBuf;
        const flt = audioCtx.createBiquadFilter();
        flt.type = 'bandpass';
        flt.frequency.value = freq;
        flt.Q.value = 3.2;
        const g = audioCtx.createGain();
        g.gain.setValueAtTime(gainAmt, t);
        g.gain.exponentialRampToValueAtTime(1e-4, t + 0.045);
        src.connect(flt).connect(g).connect(audioCtx.destination);
        src.start(t);
        src.stop(t + 0.06);
    };
    const now = audioCtx.currentTime + 0.005;
    burst(now, on ? 3400 : 2700, 0.42);
    burst(now + 0.058, on ? 1900 : 1550, 0.18);
    const osc = audioCtx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(190, now);
    osc.frequency.exponentialRampToValueAtTime(70, now + 0.08);
    const og = audioCtx.createGain();
    og.gain.setValueAtTime(0.1, now);
    og.gain.exponentialRampToValueAtTime(1e-4, now + 0.1);
    osc.connect(og).connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.12);
}

const ROPE_ORIGIN = { x: 168, y: 199 };
const LINK_LEN = 9.2;

function initVerletCord(svg, onToggle) {
    const linkEl = svg.querySelector('.chain-link');
    const beadEl = svg.querySelector('.chain-bead');
    const glintEl = svg.querySelector('.chain-glint');
    const hitEl = svg.querySelector('.cord-hit');
    const knobEl = svg.querySelector('.cord-knob');
    const gripEl = svg.querySelector('.cord-grip');
    if (!linkEl || !hitEl || !knobEl) return { kick() {} };

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const points = Array.from({ length: 14 }, (_, i) => ({
        x: ROPE_ORIGIN.x,
        y: ROPE_ORIGIN.y + i * LINK_LEN,
        px: ROPE_ORIGIN.x,
        py: ROPE_ORIGIN.y + i * LINK_LEN,
    }));
    const state = { points, grab: -1, target: { ...ROPE_ORIGIN }, clicked: false, tap: null, still: 0, running: false, raf: 0 };

    const draw = () => {
        let d = `M${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
        for (let i = 1; i < points.length - 1; i += 1) {
            const mx = (points[i].x + points[i + 1].x) / 2;
            const my = (points[i].y + points[i + 1].y) / 2;
            d += ` Q${points[i].x.toFixed(2)} ${points[i].y.toFixed(2)} ${mx.toFixed(2)} ${my.toFixed(2)}`;
        }
        const last = points[points.length - 1];
        const prev = points[points.length - 2];
        d += ` L${last.x.toFixed(2)} ${last.y.toFixed(2)}`;
        [linkEl, beadEl, glintEl, hitEl].forEach((el) => el?.setAttribute('d', d));
        const angle = (Math.atan2(last.y - prev.y, last.x - prev.x) * 180) / Math.PI - 90;
        knobEl.setAttribute('transform', `translate(${last.x.toFixed(2)} ${last.y.toFixed(2)}) rotate(${angle.toFixed(2)})`);
    };

    const stepPhysics = () => {
        let energy = 0;
        for (let i = 1; i < points.length; i += 1) {
            if (i === state.grab) continue;
            const p = points[i];
            const vx = (p.x - p.px) * 0.985;
            const vy = (p.y - p.py) * 0.985;
            p.px = p.x;
            p.py = p.y;
            p.x += vx;
            p.y += vy + 0.42;
            energy += Math.abs(vx) + Math.abs(vy);
        }
        for (let it = 0; it < 12; it += 1) {
            points[0].x = ROPE_ORIGIN.x;
            points[0].y = ROPE_ORIGIN.y;
            if (state.grab > 0) {
                points[state.grab].x = state.target.x;
                points[state.grab].y = state.target.y;
            }
            for (let i = 0; i < points.length - 1; i += 1) {
                const a = points[i];
                const b = points[i + 1];
                const dx = b.x - a.x;
                const dy = b.y - a.y;
                const dist = Math.hypot(dx, dy) || 1e-4;
                const diff = ((dist - LINK_LEN) / dist) * 0.5 * 0.78;
                if (i !== 0 && i !== state.grab) {
                    a.x += dx * diff;
                    a.y += dy * diff;
                }
                if (i + 1 !== state.grab) {
                    b.x -= dx * diff;
                    b.y -= dy * diff;
                }
            }
        }
        return energy;
    };

    const tick = () => {
        const energy = stepPhysics();
        if (state.grab >= 0 && !state.clicked) {
            const last = points[points.length - 1];
            const grabbed = points[state.grab];
            const pull = Math.hypot(last.x - ROPE_ORIGIN.x, last.y - ROPE_ORIGIN.y);
            const stretch = Math.hypot(grabbed.x - ROPE_ORIGIN.x, grabbed.y - ROPE_ORIGIN.y) / (state.grab * LINK_LEN);
            if (pull - 119.6 >= 30 || stretch >= 1.25) {
                state.clicked = true;
                onToggle();
            }
        }
        draw();
        if (state.grab < 0 && energy < 0.08) state.still += 1;
        else state.still = 0;

        if (state.still > 40) state.running = false;
        else state.raf = requestAnimationFrame(tick);
    };

    const wake = () => {
        state.still = 0;
        if (state.running || reduced) return;
        state.running = true;
        cancelAnimationFrame(state.raf);
        state.raf = requestAnimationFrame(tick);
    };

    const kick = () => {
        const last = points[points.length - 1];
        last.py = last.y - 22;
        wake();
    };

    const toSvg = (ev) => {
        const pt = svg.createSVGPoint();
        pt.x = ev.clientX;
        pt.y = ev.clientY;
        const ctm = svg.getScreenCTM();
        return ctm ? pt.matrixTransform(ctm.inverse()) : { ...ROPE_ORIGIN };
    };

    const endDrag = () => {
        if (state.grab < 0) return;
        const tap = state.tap;
        const isTap = tap !== null && !state.clicked && performance.now() - tap.t < 280 && tap.far < 7;
        state.tap = null;
        const grabbed = points[state.grab];
        grabbed.py = grabbed.y + 3.5;
        grabbed.px = grabbed.x;
        state.grab = -1;
        state.clicked = false;
        hitEl.classList.remove('held');
        if (isTap) {
            kick();
            onToggle();
        }
        wake();
    };

    const startDrag = (ev) => {
        if (reduced) {
            onToggle();
            return;
        }
        ev.preventDefault();
        ev.currentTarget.setPointerCapture?.(ev.pointerId);
        const pos = toSvg(ev);
        let bestIdx = 1;
        let bestDist = Infinity;
        for (let i = 1; i < points.length; i += 1) {
            const d = Math.hypot(points[i].x - pos.x, points[i].y - pos.y);
            if (d < bestDist) {
                bestDist = d;
                bestIdx = i;
            }
        }
        state.grab = bestIdx;
        state.clicked = false;
        state.target = { x: pos.x, y: pos.y };
        state.tap = { t: performance.now(), x: pos.x, y: pos.y, far: 0 };
        hitEl.classList.add('held');
        wake();
    };

    const moveDrag = (ev) => {
        if (state.grab < 0) return;
        if (ev.buttons === 0) {
            endDrag();
            return;
        }
        const pos = toSvg(ev);
        if (state.tap) state.tap.far = Math.max(state.tap.far, Math.hypot(pos.x - state.tap.x, pos.y - state.tap.y));
        const dx = pos.x - ROPE_ORIGIN.x;
        const dy = pos.y - ROPE_ORIGIN.y;
        const maxR = state.grab * LINK_LEN * 1.55;
        const dist = Math.hypot(dx, dy);
        state.target = dist <= maxR ? { x: pos.x, y: pos.y } : { x: ROPE_ORIGIN.x + (dx / dist) * maxR, y: ROPE_ORIGIN.y + (dy / dist) * maxR };
    };

    [hitEl, gripEl].forEach((el) => {
        el?.addEventListener('pointerdown', startDrag);
        el?.addEventListener('pointermove', moveDrag);
        el?.addEventListener('pointerup', endDrag);
        el?.addEventListener('pointercancel', endDrag);
    });
    hitEl.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') {
            ev.preventDefault();
            kick();
            onToggle();
        }
    });

    draw();
    wake();
    return { kick };
}

function initDustAndFireflies(stage) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const dustCanvas = stage.querySelector('canvas.dust');
    const flyCanvas = stage.querySelector('canvas.fireflies');

    const tones = {
        tungsten: { fly: '255, 222, 128', dust: '#ffd9a0' },
        ember: { fly: '255, 168, 140', dust: '#ffc4b2' },
        frost: { fly: '182, 214, 255', dust: '#d8e8ff' },
    };

    if (dustCanvas) {
        const ctx = dustCanvas.getContext('2d');
        const particles = Array.from({ length: 70 }, () => ({
            x: Math.random(),
            y: Math.random(),
            r: 0.5 + Math.random() * 1.5,
            vy: -(0.012 + Math.random() * 0.03),
            vx: (Math.random() - 0.5) * 0.02,
            phase: Math.random() * Math.PI * 2,
            bright: 0.25 + Math.random() * 0.55,
        }));
        let alpha = 0;
        const resize = () => {
            const rect = dustCanvas.getBoundingClientRect();
            dustCanvas.width = rect.width;
            dustCanvas.height = rect.height;
        };
        resize();
        window.addEventListener('resize', resize);
        const loop = () => {
            const lit = stage.classList.contains('lit') ? 1 : 0;
            alpha += (lit - alpha) * 0.06;
            ctx.clearRect(0, 0, dustCanvas.width, dustCanvas.height);
            if (alpha > 0.01 && dustCanvas.width > 0) {
                const tKey = stage.dataset.tone || 'tungsten';
                ctx.fillStyle = (tones[tKey] || tones.tungsten).dust;
                for (const p of particles) {
                    p.y += p.vy * 0.01;
                    p.x += p.vx * 0.01;
                    p.phase += 0.012;
                    if (p.y < -0.05) p.y = 1.05;
                    const spread = 0.18 + p.y * 0.82;
                    const px = (0.5 + (p.x - 0.5) * spread + Math.sin(p.phase) * 0.012 * spread) * dustCanvas.width;
                    const py = p.y * dustCanvas.height;
                    ctx.globalAlpha = alpha * p.bright * 0.75 * (1 - Math.min(1, Math.abs(p.x - 0.5) * 1.9));
                    ctx.beginPath();
                    ctx.arc(px, py, p.r, 0, Math.PI * 2);
                    ctx.fill();
                }
                ctx.globalAlpha = 1;
            }
            requestAnimationFrame(loop);
        };
        requestAnimationFrame(loop);
    }

    if (flyCanvas) {
        const fctx = flyCanvas.getContext('2d');
        const flies = Array.from({ length: 20 }, () => ({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            vx: (Math.random() - 0.5) * 0.4,
            vy: (Math.random() - 0.5) * 0.35,
            phase: Math.random() * Math.PI * 2,
            size: 1.4 + Math.random() * 1.4,
        }));
        const fResize = () => {
            flyCanvas.width = window.innerWidth;
            flyCanvas.height = window.innerHeight;
        };
        fResize();
        window.addEventListener('resize', fResize);
        const fLoop = () => {
            fctx.clearRect(0, 0, flyCanvas.width, flyCanvas.height);
            const tKey = stage.dataset.tone || 'tungsten';
            const rgb = (tones[tKey] || tones.tungsten).fly;
            const dimFactor = stage.classList.contains('lit') ? 0.25 : 0.85;
            for (const f of flies) {
                f.x += f.vx;
                f.y += f.vy;
                f.phase += 0.025;
                if (f.x < 0) f.x = flyCanvas.width;
                if (f.x > flyCanvas.width) f.x = 0;
                if (f.y < 0) f.y = flyCanvas.height;
                if (f.y > flyCanvas.height) f.y = 0;
                const glow = (0.3 + 0.7 * Math.max(0, Math.sin(f.phase))) * dimFactor;
                const g = fctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.size * 7);
                g.addColorStop(0, `rgba(255,255,245,${glow.toFixed(2)})`);
                g.addColorStop(0.25, `rgba(${rgb},${(glow * 0.55).toFixed(2)})`);
                g.addColorStop(1, `rgba(${rgb},0)`);
                fctx.fillStyle = g;
                fctx.beginPath();
                fctx.arc(f.x, f.y, f.size * 7, 0, Math.PI * 2);
                fctx.fill();
            }
            requestAnimationFrame(fLoop);
        };
        requestAnimationFrame(fLoop);
    }
}

export function initLampLoginV5() {
    const stage = document.getElementById('lamp-login-stage');
    if (!stage) return;

    const svg = stage.querySelector('.lamp-svg');
    const fixture = stage.querySelector('.fixture');
    const panelSlot = stage.querySelector('.panel-slot');
    const glassCard = stage.querySelector('.glass');
    const hintEl = stage.querySelector('.hint-text');
    const soundBtn = stage.querySelector('[data-lamp-sound]');
    const quickBtns = stage.querySelectorAll('[data-lamp-toggle]');
    const toneRadios = stage.querySelectorAll('input[name="tone"]');
    const peekBtn = stage.querySelector('[data-password-peek]');
    const pwdInput = stage.querySelector('#lamp-password');
    const capsHint = stage.querySelector('[data-caps-hint]');

    if (svg) buildLampSvgPaths(svg);

    let soundOn = true;
    try {
        soundOn = localStorage.getItem('lamp-login:sound') !== 'off';
        const savedTone = localStorage.getItem('lamp-login:tone');
        if (savedTone && ['tungsten', 'ember', 'frost'].includes(savedTone)) {
            stage.dataset.tone = savedTone;
            toneRadios.forEach((r) => { r.checked = r.value === savedTone; });
        }
    } catch {}

    const syncSoundBtn = () => {
        if (!soundBtn) return;
        soundBtn.setAttribute('aria-pressed', soundOn ? 'true' : 'false');
        soundBtn.querySelector('[data-sound-on]')?.toggleAttribute('hidden', !soundOn);
        soundBtn.querySelector('[data-sound-off]')?.toggleAttribute('hidden', soundOn);
    };
    syncSoundBtn();

    const setLit = (lit) => {
        stage.classList.toggle('lit', lit);
        stage.classList.toggle('dark', !lit);
        panelSlot?.classList.toggle('lit', lit);
        if (lit) {
            stage.classList.add('igniting');
            setTimeout(() => stage.classList.remove('igniting'), 1000);
        }
        fixture?.classList.remove('nudging');
        void fixture?.offsetWidth;
        fixture?.classList.add('nudging');
        if (hintEl) hintEl.textContent = lit ? 'اسحب للإطفاء' : 'اسحب السلسلة للإضاءة';
        svg?.querySelector('.cord-hit')?.setAttribute('aria-pressed', lit ? 'true' : 'false');
    };

    const toggleLight = () => {
        if (soundOn) ensureAudio();
        const nextLit = !stage.classList.contains('lit');
        setLit(nextLit);
        if (soundOn) playSwitchAudio(nextLit);
    };

    const rope = svg ? initVerletCord(svg, toggleLight) : { kick() {} };
    quickBtns.forEach((btn) => btn.addEventListener('click', () => {
        rope.kick();
        toggleLight();
    }));

    toneRadios.forEach((radio) => {
        radio.addEventListener('change', () => {
            if (!radio.checked) return;
            stage.dataset.tone = radio.value;
            try { localStorage.setItem('lamp-login:tone', radio.value); } catch {}
        });
    });

    soundBtn?.addEventListener('click', () => {
        soundOn = !soundOn;
        try { localStorage.setItem('lamp-login:sound', soundOn ? 'on' : 'off'); } catch {}
        syncSoundBtn();
    });

    glassCard?.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        const rect = glassCard.getBoundingClientRect();
        const rx = (e.clientX - rect.left) / rect.width;
        const ry = (e.clientY - rect.top) / rect.height;
        glassCard.style.setProperty('--mx', `${(rx * 100).toFixed(1)}%`);
        glassCard.style.setProperty('--my', `${(ry * 100).toFixed(1)}%`);
        glassCard.style.setProperty('--ry', `${((rx - 0.5) * 5).toFixed(2)}deg`);
        glassCard.style.setProperty('--rx', `${((0.5 - ry) * 5).toFixed(2)}deg`);
        glassCard.dataset.hover = 'true';
    });
    glassCard?.addEventListener('pointerleave', () => {
        glassCard.style.setProperty('--rx', '0deg');
        glassCard.style.setProperty('--ry', '0deg');
        glassCard.dataset.hover = 'false';
    });

    peekBtn?.addEventListener('click', () => {
        if (!pwdInput) return;
        const isPwd = pwdInput.type === 'password';
        pwdInput.type = isPwd ? 'text' : 'password';
        peekBtn.querySelector('[data-eye-show]')?.toggleAttribute('hidden', isPwd);
        peekBtn.querySelector('[data-eye-hide]')?.toggleAttribute('hidden', !isPwd);
    });

    pwdInput?.addEventListener('keydown', (e) => {
        if (capsHint) capsHint.hidden = !e.getModifierState?.('CapsLock');
    });
    pwdInput?.addEventListener('keyup', (e) => {
        if (capsHint) capsHint.hidden = !e.getModifierState?.('CapsLock');
    });

    initDustAndFireflies(stage);
}
