// ============================================================================
// KINETIC BROADCAST ENGINE — Michael Robinson Portfolio
// Floating Constellation Web + Theme-Matched Morphing Shapes (Hero + Bottom)
// (Texas Longhorn · Citadel Crest · Louisville Cardinal · Rowan Owl + AI · Laptop · </>)
// Blazor InteractiveServer-Safe · 3D Trading Card Foil · Scroll Choreography
// ============================================================================

const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const finePointerQuery = window.matchMedia("(pointer: fine) and (hover: hover)");

const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeOutExpo = t => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

let isInitialized = false;
let scrollVelocity = 0;
let scheduleChoreography = () => {};

function getActiveAccentRgb() {
    const shell = document.querySelector(".site-shell");
    if (!shell) return "228, 99, 28";
    const val = getComputedStyle(shell).getPropertyValue("--accent-rgb").trim();
    return val || "228, 99, 28";
}

function getActiveProgram() {
    const shell = document.querySelector(".site-shell");
    return shell?.getAttribute("data-program") || "texas";
}

function initKineticPortfolio() {
    if (isInitialized) return;
    isInitialized = true;

    const reduced = reducedMotionQuery.matches;
    document.documentElement.classList.add("js-anim-ready");

    setupIntroSequence(reduced);
    setupScrollChoreography(reduced);
    setupTicker(reduced);

    if (!reduced) {
        const sharedFormations = buildSchoolAndTechFormations();
        setupInteractiveMorphCanvas("hero-field", ".hero", sharedFormations, {
            webCountDesktop: 74,
            webCountMobile: 42,
            scaleDesktop: 0.16,
            scaleMobile: 0.2
        });
        setupInteractiveMorphCanvas("contact-field", ".contact-section", sharedFormations, {
            webCountDesktop: 64,
            webCountMobile: 34,
            scaleDesktop: 0.19,
            scaleMobile: 0.22
        });
        setupCardTiltAndSpotlight();

        if (finePointerQuery.matches) {
            setupCustomCursor();
            setupMagneticControls();
        }
    }

    // Re-sync choreography immediately whenever Blazor hydrates or updates DOM
    const domObserver = new MutationObserver(() => {
        scheduleChoreography();
    });
    domObserver.observe(document.body, { childList: true, subtree: true });
}

// ----------------------------------------------------------------------------
// 1. EA BROADCAST STINGER OPENING WIPE + STAT COUNT-UP
// ----------------------------------------------------------------------------
function setupIntroSequence(reduced) {
    const finishEntry = () => {
        document.documentElement.classList.add("is-entered");
        if (!reduced) animateProofCounters();
        scheduleChoreography();
    };

    const completeVeil = () => {
        document.documentElement.classList.add("intro-done");
        const liveVeil = document.getElementById("intro-veil");
        if (liveVeil) liveVeil.classList.add("is-done");
    };

    if (reduced || !document.getElementById("intro-veil")) {
        completeVeil();
        finishEntry();
        return;
    }

    const alreadyPlayed = sessionStorage.getItem("mr_cfb_intro") === "1";
    const duration = alreadyPlayed ? 220 : 820;
    const start = performance.now();

    function tick(now) {
        const raw = clamp((now - start) / duration);
        const eased = easeOutExpo(raw);
        const pct = Math.round(eased * 100);

        const beam = document.getElementById("intro-beam");
        const counter = document.getElementById("intro-counter");
        if (beam) beam.style.width = `${pct}%`;
        if (counter) counter.textContent = String(pct).padStart(3, "0");

        if (raw < 1) {
            requestAnimationFrame(tick);
        } else {
            const liveVeil = document.getElementById("intro-veil");
            if (liveVeil) liveVeil.classList.add("is-releasing");
            sessionStorage.setItem("mr_cfb_intro", "1");
            setTimeout(finishEntry, 140);
            setTimeout(completeVeil, 880);
        }
    }

    requestAnimationFrame(tick);
}

function animateProofCounters() {
    const nodes = document.querySelectorAll("[data-count-to]");
    for (const el of nodes) {
        const target = Number(el.dataset.countTo || 0);
        const suffix = el.dataset.countSuffix || "";
        if (!target) continue;

        const duration = 860;
        const start = performance.now() + 200;

        function step(now) {
            if (!el.isConnected) return;
            if (now < start) {
                requestAnimationFrame(step);
                return;
            }
            const t = clamp((now - start) / duration);
            const val = Math.max(1, Math.round(easeOutExpo(t) * target));
            el.textContent = `${val}${suffix}`;
            if (t < 1) requestAnimationFrame(step);
            else el.textContent = `${target}${suffix}`;
        }

        requestAnimationFrame(step);
    }
}

// ----------------------------------------------------------------------------
// 2. FLOATING CONSTELLATION WEB + THEME-MATCHED MORPHING SILHOUETTES
//    Used by BOTH the Hero (#hero-field) and Bottom Finale (#contact-field)
// ----------------------------------------------------------------------------
function sampleCubic(p0, p1, p2, p3, steps) {
    const out = [];
    for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const u = 1 - t;
        const x = u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0];
        const y = u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1];
        out.push([x, y]);
    }
    return out;
}

function samplePolylines(polylines, targetCount) {
    let totalLen = 0;
    for (const line of polylines) {
        for (let i = 0; i < line.length - 1; i++) {
            totalLen += Math.hypot(line[i + 1][0] - line[i][0], line[i + 1][1] - line[i][1]);
        }
    }

    const pts = [];
    const edges = [];
    let ptIdx = 0;

    for (const line of polylines) {
        let lineLen = 0;
        for (let i = 0; i < line.length - 1; i++) {
            lineLen += Math.hypot(line[i + 1][0] - line[i][0], line[i + 1][1] - line[i][1]);
        }
        const countForLine = Math.max(2, Math.round((lineLen / Math.max(0.001, totalLen)) * targetCount));
        let prevIdx = -1;

        for (let s = 0; s < countForLine; s++) {
            const distTarget = (s / Math.max(1, countForLine - 1)) * lineLen;
            let acc = 0;
            let px = line[0][0];
            let py = line[0][1];

            for (let i = 0; i < line.length - 1; i++) {
                const segLen = Math.hypot(line[i + 1][0] - line[i][0], line[i + 1][1] - line[i][1]);
                if (acc + segLen >= distTarget || i === line.length - 2) {
                    const localT = segLen > 0 ? clamp((distTarget - acc) / segLen) : 0;
                    px = lerp(line[i][0], line[i + 1][0], localT);
                    py = lerp(line[i][1], line[i + 1][1], localT);
                    break;
                }
                acc += segLen;
            }

            pts.push({ x: px, y: py });
            if (prevIdx !== -1) edges.push([prevIdx, ptIdx]);
            prevIdx = ptIdx;
            ptIdx++;
        }
    }

    return { pts, edges };
}

function buildSchoolAndTechFormations() {
    // --- SCHOOL 1: TEXAS LONGHORN (Texas theme only) ---
    const longhornLines = [
        [[-1.08, -0.34], [-0.84, -0.30], [-0.62, -0.14], [-0.42, -0.02], [-0.22, -0.08], [0, -0.11], [0.22, -0.08], [0.42, -0.02], [0.62, -0.14], [0.84, -0.30], [1.08, -0.34]],
        [[-1.08, -0.34], [-0.80, -0.18], [-0.52, 0.06], [-0.28, 0.08], [-0.36, 0.18], [-0.22, 0.24], [-0.15, 0.56], [-0.06, 0.66], [0.06, 0.66], [0.15, 0.56], [0.22, 0.24], [0.36, 0.18], [0.28, 0.08], [0.52, 0.06], [0.80, -0.18], [1.08, -0.34]]
    ];

    // --- SCHOOL 2: THE CITADEL (Bold Collegiate Block "C" + Cadet Star) ---
    const citadelOuterC = [];
    const citadelInnerC = [];
    for (let i = 0; i <= 14; i++) {
        const a = -0.22 * Math.PI - (i / 14) * (1.56 * Math.PI);
        citadelOuterC.push([Math.cos(a) * 0.72, Math.sin(a) * 0.72]);
        citadelInnerC.push([Math.cos(a) * 0.44, Math.sin(a) * 0.44]);
    }
    const citadelLines = [
        citadelOuterC,
        citadelInnerC,
        [citadelOuterC[0], citadelInnerC[0]],
        [citadelOuterC[citadelOuterC.length - 1], citadelInnerC[citadelInnerC.length - 1]],
        [[0.06, -0.24], [0.14, -0.05], [0.34, -0.05], [0.18, 0.07], [0.24, 0.26], [0.06, 0.14], [-0.12, 0.26], [-0.06, 0.07], [-0.22, -0.05], [-0.02, -0.05], [0.06, -0.24]]
    ];

    // --- SCHOOL 3: SLEEK LOUISVILLE CARDINAL (Smooth Swept Crest, Hooked Beak & Fierce Eye) ---
    const cardCrown = sampleCubic([-0.34, -0.76], [0.02, -0.56], [0.36, -0.34], [0.46, -0.04], 10);
    const cardUpperBeak = sampleCubic([0.46, -0.04], [0.76, -0.04], [0.94, 0.10], [0.86, 0.28], 8);
    const cardLowerBeak = sampleCubic([0.86, 0.28], [0.68, 0.44], [0.44, 0.46], [0.26, 0.36], 6);
    const cardNeckBack = sampleCubic([-0.34, -0.76], [-0.46, -0.44], [-0.62, -0.18], [-0.76, 0.04], 8);
    const cardChin = sampleCubic([-0.76, 0.04], [-0.46, 0.36], [-0.06, 0.56], [0.26, 0.36], 8);
    const cardinalLines = [
        cardCrown,
        cardUpperBeak,
        cardLowerBeak,
        cardNeckBack,
        cardChin,
        // Beak smile/split line + fierce brow & eye diamond
        [[0.36, 0.18], [0.84, 0.22]],
        [[0.02, -0.16], [0.44, -0.04]],
        [[0.10, -0.10], [0.28, -0.02], [0.18, 0.10], [0.06, 0.02], [0.10, -0.10]],
        // Back crest feather notch accents
        [[-0.56, -0.24], [-0.36, -0.16]],
        [[-0.64, 0.0], [-0.44, 0.08]]
    ];

    // --- SCHOOL 4: ROWAN PROFS OWL (Sharp Ear Tufts, Fierce Brows & Beak) ---
    const rowanOwlLines = [
        [[-0.68, -0.58], [-0.24, -0.36], [0, -0.42], [0.24, -0.36], [0.68, -0.58], [0.54, -0.18], [0.62, 0.16], [0.38, 0.52], [0, 0.66], [-0.38, 0.52], [-0.62, 0.16], [-0.54, -0.18], [-0.68, -0.58]],
        [[-0.46, -0.12], [-0.08, 0.06], [0, -0.02], [0.08, 0.06], [0.46, -0.12]],
        [[-0.42, -0.02], [-0.28, 0.12], [-0.14, 0.04]],
        [[0.42, -0.02], [0.28, 0.12], [0.14, 0.04]],
        [[0, 0.06], [0.14, 0.22], [0, 0.44], [-0.14, 0.22], [0, 0.06]]
    ];

    // --- SHARED ENGINEERING FORMATIONS ---
    // 1. BOLD "AI"
    const aiLines = [
        [[-0.78, 0.56], [-0.40, -0.58], [-0.02, 0.56]],
        [[-0.63, 0.16], [-0.17, 0.16]],
        [[0.22, -0.56], [0.78, -0.56]],
        [[0.50, -0.56], [0.50, 0.56]],
        [[0.22, 0.56], [0.78, 0.56]]
    ];

    // 2. SLEEK DEVELOPER LAPTOP / COMPUTER (Perspective Base + Screen + >_ Terminal)
    const computerLines = [
        // Outer display lid
        [[-0.68, -0.58], [0.68, -0.58], [0.68, 0.14], [-0.68, 0.14], [-0.68, -0.58]],
        // Inner top title bar divider
        [[-0.68, -0.44], [0.68, -0.44]],
        // Terminal prompt ">_" and clean code lines inside screen
        [[-0.48, -0.28], [-0.36, -0.20], [-0.48, -0.12]],
        [[-0.28, -0.12], [-0.10, -0.12]],
        [[-0.48, 0.02], [0.16, 0.02]],
        [[0.26, 0.02], [0.48, 0.02]],
        // Perspective angled laptop keyboard deck
        [[-0.68, 0.14], [-0.94, 0.56], [0.94, 0.56], [0.68, 0.14]],
        // Keyboard deck row & centered trackpad
        [[-0.64, 0.28], [0.64, 0.28]],
        [[-0.22, 0.40], [0.22, 0.40], [0.26, 0.51], [-0.26, 0.51], [-0.22, 0.40]]
    ];

    // 3. CODING SYMBOL </>
    const codeLines = [
        [[-0.38, -0.46], [-0.88, 0.0], [-0.38, 0.46]],
        [[0.16, -0.56], [-0.16, 0.56]],
        [[0.38, -0.46], [0.88, 0.0], [0.38, 0.46]]
    ];

    const schoolShapes = {
        texas: { label: "LONGHORN", ...samplePolylines(longhornLines, 86) },
        citadel: { label: "THE CITADEL", ...samplePolylines(citadelLines, 88) },
        louisville: { label: "CARDINAL", ...samplePolylines(cardinalLines, 92) },
        rowan: { label: "PROFS OWL", ...samplePolylines(rowanOwlLines, 86) }
    };

    const techShapes = [
        { label: "AI", ...samplePolylines(aiLines, 78) },
        { label: "COMPUTER", ...samplePolylines(computerLines, 96) },
        { label: "CODE </>", ...samplePolylines(codeLines, 74) }
    ];

    return { schoolShapes, techShapes };
}

function setupInteractiveMorphCanvas(canvasId, sectionSelector, formations, opts) {
    const { schoolShapes, techShapes } = formations;
    const maxFormPts = 104;

    let boundCanvas = null;
    let ctx = null;
    let width = 0;
    let height = 0;
    let formParticles = [];
    let webParticles = [];
    let activeSlotIdx = 0; // 0 = Active School Mascot, 1 = AI, 2 = COMPUTER, 3 = CODE </>
    let manualOverrideUntil = 0;
    let morphStrength = 0;

    const pointer = { x: 0, y: 0, tx: 0, ty: 0, active: false };

    document.addEventListener("pointermove", e => {
        if (!boundCanvas || !boundCanvas.isConnected) return;
        const rect = boundCanvas.getBoundingClientRect();
        const inside = e.clientY >= rect.top && e.clientY <= rect.bottom &&
                       e.clientX >= rect.left && e.clientX <= rect.right;

        if (inside) {
            const lx = e.clientX - rect.left;
            const ly = e.clientY - rect.top;
            if (!pointer.active) {
                pointer.x = lx;
                pointer.y = ly;
            }
            pointer.tx = lx;
            pointer.ty = ly;
            pointer.active = true;

            if (performance.now() > manualOverrideUntil && width > 0) {
                activeSlotIdx = Math.min(3, Math.floor((lx / width) * 4));
            }
        } else {
            pointer.active = false;
        }
    }, { passive: true });

    document.addEventListener("click", e => {
        if (!boundCanvas || !boundCanvas.isConnected) return;
        const target = e.target instanceof Element ? e.target : null;
        if (!target || !target.closest(sectionSelector)) return;
        if (target.closest("a, button, input, .trading-card, .orbital-seal")) return;

        activeSlotIdx = (activeSlotIdx + 1) % 4;
        manualOverrideUntil = performance.now() + 2600;
    });

    function createParticles() {
        const webCount = width < 740 ? opts.webCountMobile : opts.webCountDesktop;
        webParticles = Array.from({ length: webCount }, (_, i) => ({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.55 + 0.14,
            vy: (Math.random() - 0.5) * 0.45,
            phase: Math.random() * Math.PI * 2 + i * 0.4,
            size: 1.3 + Math.random() * 1.35
        }));

        formParticles = Array.from({ length: maxFormPts }, (_, i) => ({
            x: Math.random() * width,
            y: Math.random() * height,
            streamX: Math.random() * width,
            streamY: 36 + Math.random() * Math.max(120, height * 0.72),
            speed: 0.45 + Math.random() * 0.7,
            phase: Math.random() * Math.PI * 2 + i * 0.25,
            size: 1.5 + Math.random() * 1.1
        }));
    }

    function bindCanvas(canvas) {
        boundCanvas = canvas;
        ctx = canvas.getContext("2d");
        resize();
    }

    function resize() {
        if (!boundCanvas || !ctx) return;
        const rect = boundCanvas.getBoundingClientRect();
        width = Math.max(1, rect.width);
        height = Math.max(1, rect.height);
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        boundCanvas.width = Math.round(width * dpr);
        boundCanvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        if (webParticles.length === 0) createParticles();
    }

    window.addEventListener("resize", resize, { passive: true });

    let time = Math.random() * 10;
    function render() {
        requestAnimationFrame(render);

        const liveCanvas = document.getElementById(canvasId);
        if (!liveCanvas) return;
        if (liveCanvas !== boundCanvas) bindCanvas(liveCanvas);
        if (!ctx) return;

        const rect = liveCanvas.getBoundingClientRect();
        if (rect.bottom < -40 || rect.top > window.innerHeight + 40) return;

        const accentRgb = getActiveAccentRgb();
        const activeProg = getActiveProgram();
        const activeSchoolShape = schoolShapes[activeProg] || schoolShapes.texas;
        const activeShapes = [activeSchoolShape, ...techShapes];
        const shape = activeShapes[activeSlotIdx % activeShapes.length];

        time += 0.014;
        ctx.clearRect(0, 0, width, height);

        // --- A. PERSISTENT FLOATING CONSTELLATION LINES ---
        for (let i = 0; i < webParticles.length; i++) {
            const p = webParticles[i];
            p.x += p.vx;
            p.y += p.vy + Math.sin(time * 0.7 + p.phase) * 0.12;
            if (p.x > width + 25) p.x = -25;
            if (p.x < -25) p.x = width + 25;
            if (p.y > height + 25) p.y = -25;
            if (p.y < -25) p.y = height + 25;
        }

        const linkDist = 148;
        ctx.lineWidth = 1.05;
        for (let i = 0; i < webParticles.length; i++) {
            const a = webParticles[i];
            for (let j = i + 1; j < webParticles.length; j++) {
                const b = webParticles[j];
                const d = Math.hypot(a.x - b.x, a.y - b.y);
                if (d > linkDist) continue;

                const closeness = 1 - d / linkDist;
                const nearCursor = pointer.active && Math.hypot((a.x + b.x) * 0.5 - pointer.x, (a.y + b.y) * 0.5 - pointer.y) < 260;
                const alpha = closeness * (nearCursor ? 0.38 : 0.24);

                ctx.strokeStyle = nearCursor
                    ? `rgba(${accentRgb}, ${alpha.toFixed(3)})`
                    : `rgba(168, 196, 228, ${alpha.toFixed(3)})`;

                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);
                ctx.stroke();
            }
        }

        for (let i = 0; i < webParticles.length; i++) {
            const p = webParticles[i];
            const alpha = 0.34 + Math.sin(time * 1.8 + p.phase) * 0.14;
            ctx.fillStyle = `rgba(218, 232, 248, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
        }

        // --- B. INTERACTIVE THEME-MATCHED MORPHING SHAPE ON MOUSEOVER ---
        morphStrength = lerp(morphStrength, pointer.active ? 1 : 0, pointer.active ? 0.11 : 0.05);

        const shapeScale = Math.min(width, height) * (width < 740 ? opts.scaleMobile : opts.scaleDesktop);
        const padX = shapeScale * 1.18 + 24;
        const padY = shapeScale * 0.8 + 70;
        const cx = pointer.active
            ? (pointer.x = lerp(pointer.x, clamp(pointer.tx, padX, Math.max(padX, width - padX)), 0.15))
            : width * 0.52;
        const cy = pointer.active
            ? (pointer.y = lerp(pointer.y, clamp(pointer.ty, padY, Math.max(padY, height - padY)), 0.15))
            : height * 0.36;

        if (morphStrength > 0.04) {
            const auraR = shapeScale * 1.48;
            const grad = ctx.createRadialGradient(cx, cy, 8, cx, cy, auraR);
            grad.addColorStop(0, `rgba(${accentRgb}, ${(0.17 * morphStrength).toFixed(3)})`);
            grad.addColorStop(0.55, `rgba(229, 184, 75, ${(0.05 * morphStrength).toFixed(3)})`);
            grad.addColorStop(1, `rgba(${accentRgb}, 0)`);
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(cx, cy, auraR, 0, Math.PI * 2);
            ctx.fill();
        }

        const activeCount = shape.pts.length;
        for (let i = 0; i < formParticles.length; i++) {
            const p = formParticles[i];
            p.streamX += p.speed;
            p.streamY += Math.sin(time * 0.9 + p.phase) * 0.25;
            if (p.streamX > width + 30) {
                p.streamX = -30;
                p.streamY = 48 + Math.random() * Math.max(120, height * 0.65);
            }

            const pt = shape.pts[i % activeCount];
            const targetX = cx + pt.x * shapeScale + Math.cos(time * 2.2 + p.phase) * 1.1;
            const targetY = cy + pt.y * shapeScale + Math.sin(time * 2.2 + p.phase) * 1.1;

            const destX = lerp(p.streamX, targetX, morphStrength);
            const destY = lerp(p.streamY, targetY, morphStrength);

            p.x = lerp(p.x, destX, pointer.active ? 0.17 : 0.06);
            p.y = lerp(p.y, destY, pointer.active ? 0.17 : 0.06);
        }

        if (morphStrength > 0.1) {
            ctx.lineWidth = 1.85;
            ctx.strokeStyle = `rgba(${accentRgb}, ${(0.82 * morphStrength).toFixed(3)})`;
            ctx.beginPath();
            for (let e = 0; e < shape.edges.length; e++) {
                const [ia, ib] = shape.edges[e];
                const pa = formParticles[ia];
                const pb = formParticles[ib];
                if (!pa || !pb) continue;
                ctx.moveTo(pa.x, pa.y);
                ctx.lineTo(pb.x, pb.y);
            }
            ctx.stroke();

            ctx.save();
            ctx.font = "700 11px 'JetBrains Mono', monospace";
            ctx.textAlign = "center";
            ctx.fillStyle = `rgba(229, 184, 75, ${(0.92 * morphStrength).toFixed(3)})`;
            ctx.fillText(shape.label, cx, cy + shapeScale * 0.88);
            ctx.restore();
        }

        for (let i = 0; i < activeCount; i++) {
            const p = formParticles[i];
            const isGold = i % 5 === 0;
            const radius = p.size + morphStrength * 0.65;

            if (morphStrength > 0.2) {
                ctx.fillStyle = isGold
                    ? `rgba(229, 184, 75, ${(0.5 + morphStrength * 0.5).toFixed(3)})`
                    : `rgba(${accentRgb}, ${(0.45 + morphStrength * 0.55).toFixed(3)})`;
            } else {
                ctx.fillStyle = `rgba(205, 222, 240, ${(0.22 + Math.sin(time * 2 + p.phase) * 0.08).toFixed(3)})`;
            }

            ctx.beginPath();
            ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    requestAnimationFrame(render);
}

// ----------------------------------------------------------------------------
// 3. CUSTOM DUAL-LAYER PHYSICS RETICLE CURSOR
// ----------------------------------------------------------------------------
function setupCustomCursor() {
    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let visible = false;

    window.addEventListener("pointermove", e => {
        mx = e.clientX;
        my = e.clientY;
        if (!visible) {
            rx = mx;
            ry = my;
            visible = true;
            document.documentElement.classList.add("has-custom-cursor");
        }

        const ring = document.getElementById("cursor-ring");
        const label = document.getElementById("cursor-label");
        if (!ring) return;

        const target = e.target instanceof Element ? e.target : null;
        const cursorEl = target?.closest("[data-cursor]");
        const mode = cursorEl?.getAttribute("data-cursor") || "";

        ring.classList.toggle("is-view", mode === "view");
        ring.classList.toggle("is-magnetic", mode === "magnetic");
        ring.classList.toggle("is-action", mode === "action");

        if (label) label.textContent = mode === "view" ? "WATCH ↗" : "";

        const lightZone = Boolean(target?.closest('[data-theme="light"], .modal-panel'));
        ring.classList.toggle("is-light-zone", lightZone);
    }, { passive: true });

    document.addEventListener("pointerleave", () => {
        visible = false;
        document.documentElement.classList.remove("has-custom-cursor");
    });

    function animate() {
        requestAnimationFrame(animate);
        const dot = document.getElementById("cursor-dot");
        const ring = document.getElementById("cursor-ring");
        if (!dot || !ring) return;

        rx = lerp(rx, mx, 0.16);
        ry = lerp(ry, my, 0.16);
        dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
        ring.style.transform = `translate3d(${rx.toFixed(2)}px, ${ry.toFixed(2)}px, 0)`;
    }

    requestAnimationFrame(animate);
}

// ----------------------------------------------------------------------------
// 4. MAGNETIC CONTROLS (Delegated)
// ----------------------------------------------------------------------------
function setupMagneticControls() {
    let activeEl = null;

    document.addEventListener("pointermove", e => {
        const target = e.target instanceof Element ? e.target.closest("[data-magnetic]") : null;

        if (activeEl && activeEl !== target) {
            activeEl.style.transform = "";
            activeEl = null;
        }

        if (!target) return;
        activeEl = target;
        const rect = target.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width - 0.5;
        const relY = (e.clientY - rect.top) / rect.height - 0.5;
        const strength = target.classList.contains("orbital-seal") ? 20 : 11;

        target.style.transform = `translate3d(${(relX * strength).toFixed(2)}px, ${(relY * strength).toFixed(2)}px, 0)`;
    }, { passive: true });

    document.addEventListener("pointerout", e => {
        if (activeEl && (!e.relatedTarget || !activeEl.contains(e.relatedTarget))) {
            activeEl.style.transform = "";
            activeEl = null;
        }
    });
}

// ----------------------------------------------------------------------------
// 5. 3D PERSPECTIVE TILT & TRADING CARD FOIL SPOTLIGHT (Delegated)
// ----------------------------------------------------------------------------
function setupCardTiltAndSpotlight() {
    let activeTilt = null;

    document.addEventListener("pointermove", e => {
        const card = e.target instanceof Element ? e.target.closest("[data-tilt]") : null;

        if (activeTilt && activeTilt !== card) {
            activeTilt.style.transform = "";
            activeTilt = null;
        }

        if (!card) return;
        activeTilt = card;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty("--mx", `${x.toFixed(1)}px`);
        card.style.setProperty("--my", `${y.toFixed(1)}px`);

        const mode = card.getAttribute("data-tilt");
        const isTradingCard = card.classList.contains("trading-card");
        const maxDeg = isTradingCard ? 6.5 : (mode === "card" ? 4.2 : 2);
        const rx = ((y / rect.height) - 0.5) * -maxDeg * 2;
        const ry = ((x / rect.width) - 0.5) * maxDeg * 2;

        card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
    }, { passive: true });

    document.addEventListener("pointerout", e => {
        if (activeTilt && (!e.relatedTarget || !activeTilt.contains(e.relatedTarget))) {
            activeTilt.style.transform = "";
            activeTilt = null;
        }
    });
}

// ----------------------------------------------------------------------------
// 6. LIVE SCROLL CHOREOGRAPHY (Blazor Hydration-Safe)
// ----------------------------------------------------------------------------
function setupScrollChoreography(reduced) {
    let lastY = window.scrollY;
    let rafPending = false;

    function update() {
        rafPending = false;

        const y = window.scrollY;
        const vh = window.innerHeight || 1;
        const docHeight = Math.max(1, document.documentElement.scrollHeight - vh);
        const totalProgress = clamp(y / docHeight);

        scrollVelocity = clamp(Math.abs(y - lastY) * 0.08, 0, 6);
        lastY = y;

        const hiddenReveals = document.querySelectorAll(".reveal-up:not(.is-visible), .reveal-curtain:not(.is-visible)");
        for (const el of hiddenReveals) {
            if (reduced) {
                el.classList.add("is-visible");
                continue;
            }
            const r = el.getBoundingClientRect();
            if (r.top <= vh * 0.94) el.classList.add("is-visible");
        }

        const railProgress = document.getElementById("rail-progress");
        if (railProgress) {
            railProgress.style.transform = `scaleY(${Math.max(0.04, totalProgress).toFixed(4)})`;
        }

        const themedSections = document.querySelectorAll("[data-theme]");

        const header = document.getElementById("site-header");
        if (header) {
            const hr = header.getBoundingClientRect();
            const sampleY = hr.top + hr.height * 0.5;
            let headerLight = false;
            for (const sec of themedSections) {
                const r = sec.getBoundingClientRect();
                if (r.top <= sampleY && r.bottom >= sampleY) {
                    headerLight = sec.getAttribute("data-theme") === "light";
                    break;
                }
            }
            header.classList.toggle("is-light", headerLight);
        }

        const rail = document.getElementById("chapter-rail");
        if (rail) {
            let railLight = false;
            for (const sec of themedSections) {
                const r = sec.getBoundingClientRect();
                if (r.top <= vh * 0.5 && r.bottom >= vh * 0.5) {
                    railLight = sec.getAttribute("data-theme") === "light";
                    break;
                }
            }
            rail.classList.toggle("is-light", railLight);
        }

        let activeScene = "01";
        for (const panel of document.querySelectorAll(".scene-panel[data-scene]")) {
            const r = panel.getBoundingClientRect();
            if (r.top <= vh * 0.48 && r.bottom >= vh * 0.2) {
                activeScene = panel.getAttribute("data-scene") || activeScene;
            }
        }
        for (const link of document.querySelectorAll("[data-chapter-link]")) {
            link.classList.toggle("is-active", link.getAttribute("data-chapter-link") === activeScene);
        }

        if (reduced) return;

        const portrait = document.querySelector('[data-parallax="portrait"]');
        if (portrait && y < vh * 1.4) {
            const shift = (y / vh) * 20;
            portrait.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
        }

        const manifesto = document.getElementById("manifesto-text");
        if (manifesto) {
            const words = manifesto.querySelectorAll(".scrub-word");
            if (words.length) {
                const rect = manifesto.getBoundingClientRect();
                const progress = clamp((vh * 0.84 - rect.top) / (vh * 0.58 + rect.height * 0.45));
                const total = words.length;

                for (let i = 0; i < total; i++) {
                    const start = (i / total) * 0.82;
                    const end = start + 0.18;
                    const wp = clamp((progress - start) / (end - start));
                    words[i].style.setProperty("--word-p", wp.toFixed(3));
                }
            }
        }

        const timeline = document.getElementById("experience-timeline");
        const timelineFill = document.getElementById("timeline-fill");
        if (timeline && timelineFill) {
            const rect = timeline.getBoundingClientRect();
            const spineProgress = clamp((vh * 0.68 - rect.top) / Math.max(1, rect.height * 0.85));
            timelineFill.style.transform = `scaleY(${Math.max(0.06, spineProgress).toFixed(4)})`;

            const fillBottomY = rect.top + rect.height * spineProgress;
            for (const card of timeline.querySelectorAll(".impact-card")) {
                const cr = card.getBoundingClientRect();
                card.classList.toggle("is-lit", fillBottomY >= cr.top + 36);
            }
        }
    }

    scheduleChoreography = () => {
        if (!rafPending) {
            rafPending = true;
            requestAnimationFrame(update);
        }
    };

    window.addEventListener("scroll", scheduleChoreography, { passive: true });
    window.addEventListener("resize", scheduleChoreography, { passive: true });
    window.addEventListener("hashchange", scheduleChoreography, { passive: true });
    scheduleChoreography();
}

// ----------------------------------------------------------------------------
// 7. VELOCITY-RESPONSIVE BROADCAST BOTTOM-LINE TICKER
// ----------------------------------------------------------------------------
function setupTicker(reduced) {
    if (reduced) return;

    let offset = 0;
    let lastTime = performance.now();

    function frame(now) {
        requestAnimationFrame(frame);
        const track = document.getElementById("ticker-track");
        if (!track) return;

        const dt = Math.min(48, now - lastTime) / 16.67;
        lastTime = now;

        const baseSpeed = 0.72;
        const speed = baseSpeed + scrollVelocity * 0.95;
        scrollVelocity *= 0.92;

        const loopWidth = track.scrollWidth / 3;
        if (loopWidth > 0) {
            offset = (offset + speed * dt) % loopWidth;
            track.style.transform = `translate3d(${-offset.toFixed(2)}px, 0, 0)`;
        }
    }

    requestAnimationFrame(frame);
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initKineticPortfolio, { once: true });
} else {
    initKineticPortfolio();
}
