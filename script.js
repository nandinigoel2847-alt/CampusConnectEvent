/* ============================================================
   CampusConnect — Student Dashboard
   Interactive functionality: AI Matchmaker, Smart QR Pass,
   Event registration, AI Chatbot, dynamic stats
   ============================================================ */

/* ============================================================
   1. MOCK DATA
   ============================================================ */

const STUDENT = {
    name: 'Nandini Goel',
    studentId: '22CSE1234',
    email: 'nandini.goel@campus.edu',
    dept: 'CSE',
    year: '2nd Year',
    interests: ['AI/ML', 'Web Development', 'Hackathons'],
    xp: 640,
    xpToNext: 160,
    level: 5,
    levelName: 'Campus Achiever',
    registeredCount: 16,
    attendedCount: 12,
    certificates: 9
};

// Interest keywords for AI matching (natural language parsing)
const INTEREST_KEYWORDS = {
    'AI/ML': ['ai', 'machine learning', 'ml', 'artificial intelligence', 'deep learning', 'neural', 'python', 'data science', 'model', 'tensorflow', 'pytorch'],
    'Web Development': ['web', 'frontend', 'backend', 'react', 'javascript', 'html', 'css', 'full stack', 'fullstack', 'node', 'website'],
    'Coding': ['coding', 'programming', 'code', 'competitive', 'algorithm', 'dsa', 'c++', 'java'],
    'Cybersecurity': ['cyber', 'security', 'hacking', 'ethical', 'network security', 'penetration', 'vulnerability'],
    'UI/UX': ['ui', 'ux', 'design', 'figma', 'prototype', 'user experience', 'interface', 'wireframe'],
    'Cloud': ['cloud', 'aws', 'azure', 'gcp', 'devops', 'kubernetes', 'docker', 'infrastructure'],
    'Hackathons': ['hackathon', 'hack', 'buildathon', 'innovation challenge', '24-hour'],
    'Robotics': ['robot', 'robotics', 'arduino', 'iot', 'embedded'],
    'Blockchain': ['blockchain', 'web3', 'crypto', 'smart contract'],
    'Communication': ['communication', 'speaking', 'debate', 'public speaking', 'soft skills']
};

const EVENTS = [
    {
        id: 1,
        name: 'AI Innovation Workshop',
        category: 'AI/ML',
        emoji: '🤖',
        match: 95,
        date: '18 Aug 2026',
        time: '10:00 AM',
        venue: 'CSE Block',
        seats: { filled: 82, total: 100 },
        deadlineDays: 2,
        level: 'Intermediate',
        tags: ['ai', 'machine learning', 'python', 'workshop', 'model'],
        description: 'Hands-on workshop on building intelligent models with Python & TensorFlow.'
    },
    {
        id: 2,
        name: 'Web Development Hackathon',
        category: 'Hackathons',
        emoji: '🌐',
        match: 91,
        date: '21 Aug 2026',
        time: '9:00 AM',
        venue: 'Innovation Hub',
        seats: { filled: 45, total: 60 },
        deadlineDays: 0,
        level: 'All Levels',
        tags: ['hackathon', 'web', 'frontend', 'backend', 'react', 'javascript'],
        description: '24-hour buildathon — craft a full-stack web app from scratch with your team.'
    },
    {
        id: 3,
        name: 'Cyber Security Challenge',
        category: 'Cybersecurity',
        emoji: '🛡️',
        match: 87,
        date: '25 Aug 2026',
        time: '11:00 AM',
        venue: 'CS Lab 4',
        seats: { filled: 30, total: 40 },
        deadlineDays: 4,
        level: 'Intermediate',
        tags: ['cyber', 'security', 'ctf', 'ethical hacking', 'network'],
        description: 'CTF-style challenge — solve real-world security puzzles & capture the flag.'
    },
    {
        id: 4,
        name: 'Cloud & DevOps Bootcamp',
        category: 'Cloud',
        emoji: '☁️',
        match: 84,
        date: '28 Aug 2026',
        time: '2:00 PM',
        venue: 'Seminar Hall A',
        seats: { filled: 68, total: 90 },
        deadlineDays: 6,
        level: 'Beginner',
        tags: ['cloud', 'aws', 'devops', 'docker', 'kubernetes'],
        description: 'Learn to deploy and scale applications on the cloud with hands-on labs.'
    },
    {
        id: 5,
        name: 'UI/UX Design Sprint',
        category: 'UI/UX',
        emoji: '🎨',
        match: 82,
        date: '2 Sep 2026',
        time: '10:30 AM',
        venue: 'Design Studio',
        seats: { filled: 25, total: 35 },
        deadlineDays: 9,
        level: 'Beginner',
        tags: ['ui', 'ux', 'design', 'figma', 'prototype'],
        description: 'Design sprint: go from wireframe to high-fidelity prototype in one day.'
    },
    {
        id: 6,
        name: 'Coding Competition: DSA Arena',
        category: 'Coding',
        emoji: '💻',
        match: 89,
        date: '5 Sep 2026',
        time: '9:30 AM',
        venue: 'CS Computer Labs',
        seats: { filled: 120, total: 150 },
        deadlineDays: 12,
        level: 'All Levels',
        tags: ['coding', 'competitive', 'algorithm', 'dsa', 'programming'],
        description: 'Compete against the best coders on campus in a 3-hour DSA battle.'
    },
    {
        id: 7,
        name: 'AI Hackathon 2026',
        category: 'AI/ML',
        emoji: '🧠',
        match: 98,
        date: '14 Aug 2026',
        time: '9:00 AM',
        venue: 'Innovation Hub, Block B',
        seats: { filled: 58, total: 70 },
        deadlineDays: 1,
        level: 'Advanced',
        tags: ['ai', 'hackathon', 'machine learning', 'python', 'deep learning'],
        description: '48-hour AI Hackathon — build intelligent solutions to real campus problems.'
    },
    {
        id: 8,
        name: 'Robotics & IoT Expo',
        category: 'Robotics',
        emoji: '🤖',
        match: 76,
        date: '10 Sep 2026',
        time: '12:00 PM',
        venue: 'Main Auditorium',
        seats: { filled: 200, total: 300 },
        deadlineDays: 15,
        level: 'All Levels',
        tags: ['robot', 'robotics', 'iot', 'arduino', 'embedded'],
        description: 'Showcase of student-built robots & IoT projects. Build and demo your own!'
    },
    {
        id: 9,
        name: 'Blockchain & Web3 Summit',
        category: 'Blockchain',
        emoji: '⛓️',
        match: 71,
        date: '14 Sep 2026',
        time: '11:00 AM',
        venue: 'Conference Center',
        seats: { filled: 90, total: 150 },
        deadlineDays: 18,
        level: 'Beginner',
        tags: ['blockchain', 'web3', 'crypto', 'smart contract'],
        description: 'Understand decentralized tech — from blockchain basics to smart contracts.'
    },
    {
        id: 10,
        name: 'Campus Pitch Fest',
        category: 'Hackathons',
        emoji: '🚀',
        match: 78,
        date: '18 Sep 2026',
        time: '10:00 AM',
        venue: 'Startup Cell',
        seats: { filled: 40, total: 50 },
        deadlineDays: 20,
        level: 'All Levels',
        tags: ['startup', 'pitch', 'entrepreneur', 'idea', 'innovation'],
        description: 'Pitch your startup idea to a panel of investors & win seed funding.'
    },
    {
        id: 11,
        name: 'Public Speaking Masterclass',
        category: 'Communication',
        emoji: '🎤',
        match: 64,
        date: '22 Sep 2026',
        time: '4:00 PM',
        venue: 'Media Center',
        seats: { filled: 55, total: 80 },
        deadlineDays: 24,
        level: 'Beginner',
        tags: ['communication', 'speaking', 'public speaking', 'soft skills'],
        description: 'Be a confident speaker — workshops on pitch, body language & storytelling.'
    }
];

// Registered events (id -> registration record)
const REGISTRATIONS = {
    7: { token: 'EVT-AI-1048', regId: 'REG-7F3K9Q2A', date: '14 Aug 2026', checkedIn: false, checkedInAt: null, qrSeed: 1048 }
};

// Default next-event pass (AI Hackathon)
let currentPass = {
    eventId: 7,
    event: EVENTS[6],
    token: 'EVT-AI-1048',
    regId: 'REG-7F3K9Q2A',
    grade: 'Grade A',
    issuedAt: '12 Aug 2026',
    organizer: 'CSE Student Council',
    verified: true,
    checkedIn: false
};

// Store for UI state
const state = {
    selectedInterests: new Set(['AI/ML', 'Web Development', 'Hackathons']),
    activeFilter: 'all',
    registeredIds: new Set(Object.keys(REGISTRATIONS).map(Number)),
    chatOpen: false,
    scanTried: false,
    scanSucceeded: false
};

/* ============================================================
   2. DOM REFERENCES
   ============================================================ */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const dom = {
    // Sidebar / nav
    sidebarToggle: $('#sidebarToggle'),
    sidebar: $('#sidebar'),
    backdrop: $('#sidebarBackdrop'),
    logoutBtn: $('#logoutBtn'),

    // Stats
    statRegistered: $('#statRegistered'),
    statAttended: $('#statAttended'),
    statCertificates: $('#statCertificates'),
    statXp: $('#statXp'),
    attRegistered: $('#attRegistered'),
    attAttended: $('#attAttended'),
    attRate: $('#attRate'),
    attendancePercent: $('#attendancePercent'),
    attendanceRing: $('#attendanceRing'),

    // Matchmaker
    interestChips: $('#interestChips'),
    mmInput: $('#mmInput'),
    findEventsBtn: $('#findEventsBtn'),
    mmResult: $('#mmResult'),
    mmResultTitle: $('#mmResultTitle'),
    mmResultList: $('#mmResultList'),
    ctaMatchmaker: $('#ctaMatchmaker'),

    // Events
    eventsGrid: $('#eventsGrid'),
    filterTabs: $$('.filter-tab'),

    // Reminders & upcoming
    reminderList: $('#reminderList'),
    reminderCount: $('#reminderCount'),
    upcomingList: $('#upcomingList'),
    navNotifBadge: $('#navNotifBadge'),

    // QR Pass
    ticketQr: $('#ticketQr'),
    ticketToken: $('#ticketToken'),
    ticketRegId: $('#ticketRegId'),
    ticketEventName: $('#ticketEventName'),
    ticketDateTime: $('#ticketDateTime'),
    ticketVenue: $('#ticketVenue'),
    viewFullPassBtn: $('#viewFullPassBtn'),

    // Modal
    qrModal: $('#qrModal'),
    qrModalClose: $('#qrModalClose'),
    fullTicket: $('#fullTicket'),
    simulateScan: $('#simulateScan'),
    scanResult: $('#scanResult'),
    scanIcon: $('#scanIcon'),
    scanTitle: $('#scanTitle'),
    scanMsg: $('#scanMsg'),

    // XP / achievements / activity
    xpValue: $('#xpValue'),
    xpBar: $('#xpBar'),
    xpHint: $('#xpHint'),
    levelName: $('#levelName'),
    achievementList: $('#achievementList'),
    activityList: $('#activityList'),

    // Chat
    chatFab: $('#chatFab'),
    chatWindow: $('#chatWindow'),
    chatClose: $('#chatClose'),
    chatMessages: $('#chatMessages'),
    chatInput: $('#chatInput'),
    chatSend: $('#chatSend'),
    chatQuick: $('#chatQuick'),

    // Toast
    toastContainer: $('#toastContainer')
};

/* ============================================================
   3. UTILITIES
   ============================================================ */

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function showToast(type, title, message) {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    const icons = { success: '✅', warning: '⚠️', info: '🔔' };
    toast.innerHTML = `
        <span class="toast-icon">${icons[type] || 'ℹ️'}</span>
        <div class="toast-body">
            <strong>${escapeHtml(title)}</strong>
            <p>${escapeHtml(message)}</p>
        </div>
        <button class="toast-close" aria-label="Dismiss notification">✕</button>
    `;

    toast.querySelector('.toast-close').addEventListener('click', () => {
        removeToast(toast);
    });

    dom.toastContainer.appendChild(toast);
    setTimeout(() => removeToast(toast), 5000);
}

function removeToast(toast) {
    if (!toast.parentNode) return;
    toast.classList.add('out');
    setTimeout(() => toast.remove(), 320);
}

/* ============================================================
   4. SIDEBAR + NAVIGATION
   ============================================================ */

function setupSidebar() {
    // Desktop collapse toggle
    dom.sidebarToggle.addEventListener('click', () => {
        if (window.innerWidth <= 900) {
            document.body.classList.toggle('sidebar-open');
            dom.sidebarToggle.setAttribute('aria-expanded',
                document.body.classList.contains('sidebar-open'));
        } else {
            document.body.classList.toggle('sidebar-collapsed');
        }
    });

    dom.backdrop.addEventListener('click', () => {
        document.body.classList.remove('sidebar-open');
        dom.sidebarToggle.setAttribute('aria-expanded', 'false');
    });

    // Logout
    dom.logoutBtn.addEventListener('click', () => {
        showToast('info', 'Logged out', 'You have been securely signed out of CampusConnect.');
    });

    // Nav links + sidebar links -> toast placeholder for non-dashboard views
    document.addEventListener('click', (e) => {
        const viewLink = e.target.closest('[data-view]');
        if (viewLink) {
            e.preventDefault();
            showToast('info', viewLink.dataset.view,
                `The "${viewLink.dataset.view}" page is coming soon in this demo.`);
        }
    });
}

/* ============================================================
   5. INTEREST CHIPS
   ============================================================ */

function setupInterestChips() {
    // Pre-select stored interests
    dom.interestChips.querySelectorAll('.chip').forEach(chip => {
        if (STUDENT.interests.includes(chip.dataset.interest)) {
            chip.classList.add('active');
            chip.setAttribute('aria-pressed', 'true');
            state.selectedInterests.add(chip.dataset.interest);
        }
    });

    dom.interestChips.addEventListener('click', (e) => {
        const chip = e.target.closest('.chip');
        if (!chip) return;

        const interest = chip.dataset.interest;
        const isActive = chip.classList.toggle('active');
        chip.setAttribute('aria-pressed', String(isActive));

        if (isActive) {
            state.selectedInterests.add(interest);
        } else {
            state.selectedInterests.delete(interest);
        }

        // Save to profile (mock)
        STUDENT.interests = [...state.selectedInterests];

        // Trigger auto-refresh of recommendations if any selected
        if (state.selectedInterests.size > 0) {
            renderEvents();
        }
    });
}

/* ============================================================
   6. AI MATCHMAKER
   ============================================================ */

// Parse natural language input into matching categories
function parseNaturalLanguage(input) {
    const text = input.toLowerCase();
    const matched = new Set();

    for (const [category, keywords] of Object.entries(INTEREST_KEYWORDS)) {
        for (const keyword of keywords) {
            if (text.includes(keyword)) {
                matched.add(category);
                break;
            }
        }
    }

    // Also parse "I am interested in X and Y" patterns
    if (/(interested in|love|like|want|looking for)\s*(.+)/i.test(input)) {
        const after = input.replace(/.*?(interested in|love|like|want|looking for)\s*/i, '')
            .toLowerCase();
        for (const [category, keywords] of Object.entries(INTEREST_KEYWORDS)) {
            for (const keyword of keywords) {
                if (after.includes(keyword)) {
                    matched.add(category);
                    break;
                }
            }
        }
    }

    return [...matched];
}

function calculateMatchScore(event, interests) {
    let score = 0;
    const catLower = event.category.toLowerCase();

    for (const interest of interests) {
        const interestLower = interest.toLowerCase();
        if (catLower === interestLower) score += 6;
        // Tag matching
        for (const tag of event.tags) {
            if (tag === interestLower) score += 5;
            else if (tag.includes(interestLower) || interestLower.includes(tag)) score += 3;
        }
    }
    return score;
}

function runMatchmaking(useSelected = true) {
    const interests = useSelected ? [...state.selectedInterests] : [];

    // If we have natural-language input, parse it too
    const input = dom.mmInput.value.trim();
    if (input) {
        const parsed = parseNaturalLanguage(input);
        parsed.forEach(cat => interests.push(cat));
    }

    if (interests.length === 0) {
        showToast('warning', 'No interests selected',
            'Pick an interest chip or describe what you love to find your matches.');
        return;
    }

    // Score every event
    const scored = EVENTS.map(event => ({
        ...event,
        score: calculateMatchScore(event, interests)
    }));

    const matched = scored
        .filter(e => e.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 4);

    // Normalize scores to a 60-98 match percentage for display
    const maxScore = Math.max(...matched.map(e => e.score), 1);
    matched.forEach((e, idx) => {
        e.match = Math.max(65, Math.round((e.score / maxScore) * 98) - idx * 3);
    });

    renderMatchmakerResult(interests, matched);
}

function renderMatchmakerResult(interests, matched) {
    dom.mmResult.hidden = false;
    dom.mmResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    const interestNames = interests
        .map(i => `<span class="result-interest">${escapeHtml(i)}</span>`)
        .join(', ');

    dom.mmResultTitle.innerHTML = `✨ Top matches based on ${interestNames}`;

    if (matched.length === 0) {
        dom.mmResultList.innerHTML = `
            <div class="mini-event" style="grid-column: 1 / -1; justify-content: center;">
                <p style="color: var(--text-3); font-size: 0.85rem;">
                    No direct matches found. Try broadening your interests! 🤔
                </p>
            </div>`;
        return;
    }

    dom.mmResultList.innerHTML = matched.map(event => {
        const isRegistered = state.registeredIds.has(event.id);
        const matchClass = event.match >= 95 ? 'match-95' : event.match >= 91 ? 'match-91' : 'match-87';
        return `
            <div class="mini-event">
                <div class="mini-event-icon">${event.emoji}</div>
                <div class="mini-event-body">
                    <strong>${escapeHtml(event.name)}</strong>
                    <small>${escapeHtml(event.date)} · ${escapeHtml(event.level)}</small>
                </div>
                <span class="match ${matchClass}">${isRegistered ? '✅' : `${event.match}%`}</span>
                ${
                    isRegistered
                        ? `<button class="btn btn-registered btn-sm" disabled>Registered</button>`
                        : `<button class="btn btn-primary btn-sm mm-register" data-event-id="${event.id}">🎟️ Register</button>`
                }
            </div>
        `;
    }).join('');

    // Bind register buttons in matchmaker results
    dom.mmResultList.querySelectorAll('.mm-register').forEach(btn => {
        btn.addEventListener('click', () => {
            const eventId = parseInt(btn.dataset.eventId, 10);
            const event = EVENTS.find(ev => ev.id === eventId);
            if (event) openRegistration(event);
        });
    });
}

function setupMatchmaker() {
    dom.findEventsBtn.addEventListener('click', () => runMatchmaking(true));

    dom.mmInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') runMatchmaking(true);
    });

    dom.ctaMatchmaker.addEventListener('click', (e) => {
        e.preventDefault();
        $('#matchmakerSection').scrollIntoView({ behavior: 'smooth' });
        dom.mmInput.focus();
    });
}

/* ============================================================
   7. EVENT CARDS + RECOMMENDATIONS
   ============================================================ */

function getSeatPercent(event) {
    return Math.round((event.seats.filled / event.seats.total) * 100);
}

function getDeadlineLabel(event) {
    if (event.deadlineDays === 0) {
        return `<span class="deadline deadline-urgent">⚠️ Last Day! Registration closes today</span>`;
    }
    if (event.deadlineDays <= 3) {
        return `<span class="deadline deadline-urgent">⏰ Registration closes in ${event.deadlineDays} day${event.deadlineDays > 1 ? 's' : ''}</span>`;
    }
    return `<span class="deadline deadline-normal">📋 Registration closes in ${event.deadlineDays} days</span>`;
}

function renderEvents() {
    const selected = state.selectedInterests;

    // Score events for "Recommended For You" ordering
    const scored = EVENTS.map(event => ({
        ...event,
        score: calculateMatchScore(event, [...selected])
    }));

    const filtered = scored.filter(event => {
        if (state.activeFilter !== 'all') {
            return event.category === state.activeFilter;
        }
        return true;
    });

    const sorted = filtered.sort((a, b) => b.score - a.score);

    // Normalize match % for display based on score
    const maxScore = Math.max(...sorted.map(e => e.score), 1);
    sorted.forEach((e, idx) => {
        if (state.activeFilter === 'all') {
            e.displayMatch = Math.max(60, Math.round((e.score / maxScore) * 97) - idx * 2);
        } else {
            e.displayMatch = e.match;
        }
    });

    // Merge with original match values when filtering by a category
    const cards = sorted.map(event => {
        const original = EVENTS.find(e => e.id === event.id);
        const matchValue = state.activeFilter === 'all' ? event.displayMatch : original.match;
        const isRegistered = state.registeredIds.has(event.id);
        const seatPct = getSeatPercent(event);
        const matchClass = matchValue >= 95 ? 'match-95' : matchValue >= 91 ? 'match-91' : 'match-87';

        return `
            <article class="event-card" data-event-id="${event.id}">
                <div class="event-banner">
                    <span class="event-emoji">${event.emoji}</span>
                    <span class="match-badge ${matchClass}">${matchValue}% Match</span>
                </div>
                <div class="event-body">
                    <span class="event-cat">${event.category} · ${event.level}</span>
                    <h3>${escapeHtml(event.name)}</h3>
                    <div class="event-info">
                        <p><span class="info-icon">📅</span> ${event.date}</p>
                        <p><span class="info-icon">🕐</span> ${event.time}</p>
                        <p><span class="info-icon">📍</span> ${escapeHtml(event.venue)}</p>
                    </div>
                    <div class="event-seats">
                        ${event.seats.filled}/${event.seats.total} seats filled
                        <span class="seat-bar"><span style="width:${seatPct}%"></span></span>
                    </div>
                    ${getDeadlineLabel(event)}
                    <div class="event-actions">
                        ${
                            isRegistered
                                ? `<button class="btn btn-registered" disabled>✅ Registered</button>`
                                : `<button class="btn btn-primary event-register" data-event-id="${event.id}">🎟️ Register Now</button>`
                        }
                        <button class="btn btn-outline event-details" data-event-id="${event.id}">Details</button>
                    </div>
                </div>
            </article>
        `;
    }).join('');

    dom.eventsGrid.innerHTML = cards || `
        <div class="card-panel" style="grid-column: 1 / -1; text-align: center; color: var(--text-3);">
            No events in this category yet. 🎯
        </div>`;

    // Rebind action buttons via event delegation (registered below)
}

function setupEvents() {
    renderEvents();

    // Filter tabs
    dom.filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            dom.filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            state.activeFilter = tab.dataset.filter;
            renderEvents();
        });
    });

    // Event actions (delegated)
    document.addEventListener('click', (e) => {
        const registerBtn = e.target.closest('.event-register');
        if (registerBtn) {
            const eventId = parseInt(registerBtn.dataset.eventId, 10);
            const event = EVENTS.find(ev => ev.id === eventId);
            if (event) openRegistration(event);
            return;
        }

        const detailsBtn = e.target.closest('.event-details');
        if (detailsBtn) {
            const eventId = parseInt(detailsBtn.dataset.eventId, 10);
            const event = EVENTS.find(ev => ev.id === eventId);
            if (event) {
                showToast('info', event.name,
                    `${event.date} · ${event.time} · ${event.venue}. ${event.description}`);
            }
        }
    });
}

/* ============================================================
   8. REGISTRATION FLOW → QR PASS GENERATION
   ============================================================ */

// Generate a real, scannable QR code for a given token using the qrcode library
function drawQrCode(canvas, seedToken) {
    // Build a scannable payload with registration details
    const payload = JSON.stringify({
        type: 'CAMPUS_EVENT_PASS',
        token: seedToken,
        student: STUDENT.studentId,
        name: STUDENT.name,
        issued: new Date().toISOString().slice(0, 10)
    });

    // Use the qrcode library to render a real QR code
    if (typeof QRCode !== 'undefined') {
        QRCode.toCanvas(canvas, payload, {
            width: canvas.width,
            height: canvas.height,
            margin: 1,
            errorCorrectionLevel: 'M',
            color: {
                dark: '#1e1b4b',
                light: '#ffffff'
            }
        }, (err) => {
            if (err) {
                console.error('QR generation failed:', err);
                // Fallback: draw a simple placeholder
                const ctx = canvas.getContext('2d');
                ctx.fillStyle = '#ffffff';
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                ctx.fillStyle = '#1e1b4b';
                ctx.font = '10px monospace';
                ctx.textAlign = 'center';
                ctx.fillText(seedToken, canvas.width / 2, canvas.height / 2);
            }
        });
    } else {
        // Fallback if library not loaded
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#1e1b4b';
        ctx.font = '10px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(seedToken, canvas.width / 2, canvas.height / 2);
    }
}

function generateRegistrationToken(eventId, studentId) {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let suffix = '';
    for (let i = 0; i < 4; i++) {
        suffix += chars[Math.floor(Math.random() * chars.length)];
    }
    const eventCode = EVENTS.find(e => e.id === eventId)?.name
        .split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 4) || 'EVT';
    return `EVT-${eventCode}-${suffix}`;
}

function generateRegId(eventId) {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let id = '';
    for (let i = 0; i < 8; i++) {
        id += chars[Math.floor(Math.random() * chars.length)];
    }
    return `REG-${id}`;
}

function openRegistration(event) {
    // Generate unique registration token + reg ID
    const token = generateRegistrationToken(event.id, STUDENT.studentId);
    const regId = generateRegId(event.id);

    const registration = {
        eventId: event.id,
        event,
        token,
        regId,
        date: event.date,
        checkedIn: false,
        checkedInAt: null,
        qrSeed: Math.floor(Math.random() * 9000) + 1000
    };

    // Save registration
    REGISTRATIONS[event.id] = registration;
    state.registeredIds.add(event.id);

    // Update the pass to this newly registered event (most recent)
    currentPass = {
        eventId: event.id,
        event,
        token,
        regId,
        issuedAt: 'Today',
        organizer: 'CSE Student Council',
        verified: true,
        checkedIn: false
    };

    // Update ticket UI
    updatePassUI();

    // Update stats + upcoming + reminders + activity
    STUDENT.registeredCount++;
    updateStats();
    renderUpcoming();
    renderReminders();
    renderActivity();
    renderEvents();

    // Show success toast
    showToast('success', 'Registration Confirmed! 🎉',
        `You're registered for ${event.name}. Your Smart QR Pass is ready.`);

    // Auto-open the full QR pass modal
    setTimeout(() => openQrModal(), 600);
}

function updatePassUI() {
    dom.ticketEventName.textContent = currentPass.event.name;
    dom.ticketRegId.innerHTML = `🔖 ${currentPass.token}`;
    dom.ticketDateTime.textContent = `📅 ${currentPass.event.date} · ${currentPass.event.time}`;
    dom.ticketVenue.textContent = `📍 ${currentPass.event.venue}`;
    dom.ticketToken.textContent = currentPass.token;

    // Draw unique QR representing the token
    drawQrCode(dom.ticketQr, currentPass.token);

    // Reset verification badge based on check-in state
    const badge = document.querySelector('#eventTicket .verified-badge');
    if (currentPass.checkedIn) {
        badge.textContent = '✅ ALREADY CHECKED IN';
        badge.style.color = 'var(--amber)';
        badge.style.background = 'var(--amber-soft)';
        badge.style.borderColor = 'rgba(245, 158, 11, 0.3)';
    } else {
        badge.textContent = '✅ REGISTRATION VERIFIED';
        badge.style.color = 'var(--green)';
        badge.style.background = 'var(--green-soft)';
        badge.style.borderColor = 'rgba(34, 197, 94, 0.3)';
    }
}

/* ============================================================
   9. FULL QR MODAL + ORGANIZER SCANNER
   ============================================================ */

function openQrModal() {
    const t = currentPass;

    // Build full ticket HTML
    dom.fullTicket.innerHTML = `
        <div class="full-ticket-head">
            <div>
                <span class="ft-kicker">${t.event.name} 2026</span>
                <h3>${escapeHtml(t.event.name)}</h3>
            </div>
            <span class="verified-badge">✅ REGISTRATION VERIFIED</span>
        </div>
        <div class="full-ticket-body">
            <div class="full-ticket-info">
                <div class="ft-row"><span>Student</span><span>Nandini Goel</span></div>
                <div class="ft-row"><span>Student ID</span><span>22CSE1234</span></div>
                <div class="ft-row"><span>Department</span><span>CSE · 2nd Year</span></div>
                <div class="ft-row"><span>Registration ID</span><span>${t.regId}</span></div>
                <div class="ft-row"><span>Token</span><span>${t.token}</span></div>
                <div class="ft-row"><span>Date</span><span>${t.event.date}</span></div>
                <div class="ft-row"><span>Time</span><span>${t.event.time}</span></div>
                <div class="ft-row"><span>Venue</span><span>${escapeHtml(t.event.venue)}</span></div>
                <div class="ft-row"><span>Organizer</span><span>${t.organizer}</span></div>
                <div class="ft-row"><span>Issued</span><span>${t.issuedAt}</span></div>
            </div>
            <div class="full-ticket-qr">
                <canvas id="fullQr" width="180" height="180"></canvas>
            </div>
        </div>
        <div class="full-ticket-foot">
            <span>EVENT PASS · ${t.token}</span>
            <span>${t.event.name.toUpperCase()}</span>
            <span>${t.regId}</span>
        </div>
    `;

    drawQrCode($('#fullQr'), t.token);

    // Reset scan result (duplicate check-in = false initially in modal view)
    dom.scanResult.hidden = true;
    dom.scanResult.classList.remove('error');
    dom.scanResult.classList.remove('scan-already');
    state.scanTried = false;

    // Reset scan button state — re-enable if it was disabled from a previous check-in
    const reg = Object.entries(REGISTRATIONS).find(([, r]) => r.token === t.token);
    if (reg && reg[1].checkedIn) {
        dom.simulateScan.disabled = true;
        dom.simulateScan.textContent = '✅ Already Checked In';
    } else {
        dom.simulateScan.disabled = false;
        dom.simulateScan.textContent = '🔍 Simulate Scan';
    }

    // Show modal
    dom.qrModal.classList.remove('hidden');
    requestAnimationFrame(() => dom.qrModal.classList.add('show'));
    document.body.style.overflow = 'hidden';
}

function closeQrModal() {
    dom.qrModal.classList.remove('show');
    setTimeout(() => dom.qrModal.classList.add('hidden'), 250);
    document.body.style.overflow = '';
}

function setupQrModal() {
    dom.viewFullPassBtn.addEventListener('click', openQrModal);
    dom.qrModalClose.addEventListener('click', closeQrModal);

    dom.qrModal.addEventListener('click', (e) => {
        if (e.target === dom.qrModal) closeQrModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !dom.qrModal.classList.contains('hidden')) {
            closeQrModal();
        }
    });

    // Organizer scanner simulation
    dom.simulateScan.addEventListener('click', () => {
        simulateOrganizerScan();
    });
}

function simulateOrganizerScan() {
    const scanResult = dom.scanResult;
    const icon = dom.scanIcon;
    const title = dom.scanTitle;
    const msg = dom.scanMsg;

    // 1) Verify token exists in registrations
    const token = currentPass.token;
    const reg = Object.entries(REGISTRATIONS).find(
        ([, r]) => r.token === token
    );

    if (!reg) {
        scanResult.hidden = false;
        scanResult.classList.add('error');
        icon.textContent = '❌';
        icon.classList.add('error');
        title.textContent = 'Invalid QR Token';
        msg.textContent = `Token ${token} not found in the registration database.`;
        return;
    }

    const [eventIdStr, registration] = reg;
    const eventId = Number(eventIdStr);

    // 2) Verify token matches the event on the pass
    if (registration.eventId !== currentPass.eventId || registration.event.name !== currentPass.event.name) {
        scanResult.hidden = false;
        scanResult.classList.add('error');
        icon.textContent = '❌';
        icon.classList.add('error');
        title.textContent = 'Token-Event Mismatch';
        msg.textContent = `Token ${token} does not correspond to ${currentPass.event.name}.`;
        return;
    }

    // 3) Prevent duplicate check-in
    if (registration.checkedIn) {
        scanResult.hidden = false;
        scanResult.classList.add('error');
        scanResult.classList.add('scan-already');
        icon.textContent = '⚠️';
        icon.classList.add('error');
        title.textContent = 'Duplicate Check-in Blocked';
        msg.textContent = `Token ${token} was already checked in at ${registration.checkedInAt}. Entry denied.`;
        return;
    }

    // 4) Success — mark attendance
    registration.checkedIn = true;
    registration.checkedInAt = new Date().toLocaleString('en-IN', {
        day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
    });
    currentPass.checkedIn = true;

    // Update participant stats
    STUDENT.attendedCount++;
    STUDENT.xp += 25;
    updateStats();
    updatePassUI();

    scanResult.hidden = false;
    scanResult.classList.remove('error');
    scanResult.classList.remove('scan-already');
    icon.textContent = '✅';
    icon.classList.remove('error');
    title.textContent = 'Registration Verified ✓';
    msg.textContent = `Token ${token} is valid for ${currentPass.event.name}. Attendance marked. Welcome in!`;

    // Add activity entry
    addActivity(`🎟️ Checked in to ${escapeHtml(currentPass.event.name)}`, 'Just now');
    renderActivity();

    showToast('success', 'Attendance Marked!',
        `Welcome to ${currentPass.event.name}. Check-in successful.`);

    // Disable further scans (already checked in)
    dom.simulateScan.disabled = true;
    dom.simulateScan.textContent = '✅ Already Checked In';
}

/* ============================================================
   10. STATS + XP + ATTENDANCE RING
   ============================================================ */

function updateStats() {
    const rate = Math.round((STUDENT.attendedCount / STUDENT.registeredCount) * 100);

    dom.statRegistered.textContent = STUDENT.registeredCount;
    dom.statAttended.textContent = STUDENT.attendedCount;
    dom.statCertificates.textContent = STUDENT.certificates;
    dom.statXp.textContent = STUDENT.xp;

    dom.attRegistered.textContent = STUDENT.registeredCount;
    dom.attAttended.textContent = STUDENT.attendedCount;
    dom.attRate.textContent = `${rate}%`;
    dom.attendancePercent.textContent = `${rate}%`;

    // Update circular progress ring
    const circumference = 2 * Math.PI * 68;
    const offset = circumference * (1 - rate / 100);
    dom.attendanceRing.style.strokeDasharray = circumference;
    dom.attendanceRing.style.strokeDashoffset = offset;

    // Color ring by rate
    if (rate >= 75) dom.attendanceRing.style.stroke = 'var(--green)';
    else if (rate >= 50) dom.attendanceRing.style.stroke = 'var(--cyan)';
    else dom.attendanceRing.style.stroke = 'var(--amber)';

    // XP progress
    const xpTotal = STUDENT.xp + STUDENT.xpToNext;
    const pct = Math.round((STUDENT.xp / xpTotal) * 100);
    dom.xpValue.textContent = STUDENT.xp;
    dom.xpBar.style.width = `${pct}%`;
    dom.xpHint.textContent = `${STUDENT.xpToNext} XP needed for next level`;
    dom.levelName.textContent = `Level ${STUDENT.level} — ${STUDENT.levelName}`;
    document.querySelector('.mini-xp-head strong').textContent = STUDENT.xp;

    // Nav badge count = pending reminders (not yet registered urgent)
    const pendingCount = EVENTS.filter(e => e.deadlineDays <= 3).length;
    dom.navNotifBadge.textContent = pendingCount;
    dom.reminderCount.textContent = pendingCount;
}

function setupAttendanceRing() {
    // Initial draw
    updateStats();
}

/* ============================================================
   11. REMINDERS
   ============================================================ */

function renderReminders() {
    const urgentEvents = EVENTS
        .filter(e => e.deadlineDays <= 3 && !state.registeredIds.has(e.id))
        .sort((a, b) => a.deadlineDays - b.deadlineDays);

    const registeredNotices = Object.values(REGISTRATIONS)
        .slice(0, 1)
        .map(r => r.event);

    let html = '';

    // Urgent deadline reminders (amber)
    urgentEvents.slice(0, 2).forEach(event => {
        if (event.deadlineDays === 0) {
            html += `
                <div class="reminder-item reminder-amber">
                    <span class="reminder-icon">⚠️</span>
                    <p><strong>Last Day!</strong> ${escapeHtml(event.name)} registration closes today.</p>
                    <button class="reminder-action" data-register="${event.id}">Register Now</button>
                </div>`;
        } else {
            html += `
                <div class="reminder-item reminder-amber">
                    <span class="reminder-icon">⏰</span>
                    <p><strong>${escapeHtml(event.name)}</strong> registration closes in ${event.deadlineDays} day${event.deadlineDays > 1 ? 's' : ''}.</p>
                    <button class="reminder-action" data-register="${event.id}">Register Now</button>
                </div>`;
        }
    });

    // Successful registration notice (green)
    registeredNotices.forEach(event => {
        html += `
            <div class="reminder-item reminder-green">
                <span class="reminder-icon">🎉</span>
                <p>You are registered for <strong>${escapeHtml(event.name)}</strong>. See you there!</p>
                <span class="reminder-action" style="cursor:default;">✓ Done</span>
            </div>`;
    });

    // Fallback if empty
    if (!html) {
        html = `
            <div class="reminder-item reminder-cyan">
                <span class="reminder-icon">🔔</span>
                <p>No urgent reminders. You're all caught up! 🎯</p>
            </div>`;
    }

    dom.reminderList.innerHTML = html;

    // Bind register actions
    dom.reminderList.querySelectorAll('.reminder-action[data-register]').forEach(btn => {
        btn.addEventListener('click', () => {
            const eventId = parseInt(btn.dataset.register, 10);
            const event = EVENTS.find(ev => ev.id === eventId);
            if (event) openRegistration(event);
        });
    });
}

/* ============================================================
   12. UPCOMING EVENTS
   ============================================================ */

function renderUpcoming() {
    // Events the student is registered for, sorted by date proximity
    const upcoming = Object.values(REGISTRATIONS)
        .map(r => r.event)
        .sort((a, b) => {
            const dateA = new Date(a.date);
            const dateB = new Date(b.date);
            return dateA - dateB;
        });

    if (upcoming.length === 0) {
        dom.upcomingList.innerHTML = `
            <div class="card-panel" style="text-align:center; padding: 20px; color: var(--text-3);">
                <p>No upcoming registrations yet.</p>
                <p style="font-size:0.8rem; margin-top:6px;">Register for an event to see it here! 🎟️</p>
            </div>`;
        return;
    }

    dom.upcomingList.innerHTML = upcoming.map(event => {
        const dateParts = event.date.split(' ');
        const day = dateParts[0];
        const month = dateParts[1];

        return `
            <div class="upcoming-item">
                <div class="upcoming-date">
                    <strong>${day}</strong>
                    <small>${month}</small>
                </div>
                <div class="upcoming-body">
                    <strong>${escapeHtml(event.name)}</strong>
                    <small>${event.time} · ${escapeHtml(event.venue)}</small>
                </div>
                <span class="reg-status registered">✓ REGISTERED</span>
            </div>
        `;
    }).join('');
}

/* ============================================================
   13. ACHIEVEMENTS + ACTIVITY
   ============================================================ */

const ACHIEVEMENTS = [
    { icon: '🤖', name: 'AI Explorer', desc: 'Completed AI workshop series', earned: true },
    { icon: '💻', name: 'Coding Participant', desc: 'Participated in DSA Arena', earned: true },
    { icon: '🏆', name: 'Hackathon Participant', desc: 'Joined 2 hackathons', earned: true },
    { icon: '🌐', name: 'Web Developer', desc: 'Built full-stack project', earned: true },
    { icon: '🎯', name: 'Event Explorer', desc: 'Attended 10+ campus events', earned: true }
];

function renderAchievements() {
    dom.achievementList.innerHTML = ACHIEVEMENTS.map(a => `
        <div class="achievement-item">
            <span class="achievement-icon">${a.icon}</span>
            <div class="achievement-body">
                <strong>${escapeHtml(a.name)}</strong>
                <small>${escapeHtml(a.desc)}</small>
            </div>
            <span class="achievement-earned">✓ Earned</span>
        </div>
    `).join('');
}

const ACTIVITY = [
    { icon: '✅', text: 'Registered for AI Hackathon', time: 'Today' },
    { icon: '🎟️', text: 'Attended Web Development Workshop', time: 'Yesterday' },
    { icon: '🏆', text: 'Earned "AI Explorer" badge', time: '3 days ago' },
    { icon: '📜', text: 'Certificate generated', time: '5 days ago' }
];

function addActivity(text, time) {
    ACTIVITY.unshift({ icon: '✅', text, time });
    if (ACTIVITY.length > 6) ACTIVITY.pop();
}

function renderActivity() {
    dom.activityList.innerHTML = ACTIVITY.map(a => `
        <div class="activity-item">
            <span class="activity-dot">${a.icon}</span>
            <div class="activity-body">
                <p>${textWithBold(a.text)}</p>
                <time>${escapeHtml(a.time)}</time>
            </div>
        </div>
    `).join('');
}

function textWithBold(text) {
    return text.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}

/* ============================================================
   14. AI CHATBOT
   ============================================================ */

function setupChat() {
    dom.chatFab.addEventListener('click', toggleChat);
    dom.chatClose.addEventListener('click', toggleChat);

    dom.chatSend.addEventListener('click', () => sendChatMessage());
    dom.chatInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') sendChatMessage();
    });

    // Quick prompt chips
    dom.chatQuick.addEventListener('click', (e) => {
        const chip = e.target.closest('.quick-chip');
        if (chip) {
            dom.chatInput.value = chip.dataset.prompt;
            sendChatMessage();
        }
    });

    // Initial greeting
    addChatMessage('bot',
        `Hi Nandini! 👋 I'm <strong>CampusMate</strong>, your AI event assistant.\n` +
        `I can recommend events based on your interests — AI/ML, Web Development & Hackathons — and remind you about registration deadlines.`
    );
}

function toggleChat() {
    state.chatOpen = !state.chatOpen;
    dom.chatWindow.classList.toggle('open', state.chatOpen);
    dom.chatWindow.setAttribute('aria-hidden', String(!state.chatOpen));
    dom.chatFab.setAttribute('aria-expanded', String(state.chatOpen));

    if (state.chatOpen) {
        dom.chatInput.focus();
    }
}

function addChatMessage(sender, html) {
    const msg = document.createElement('div');
    msg.className = `msg ${sender}`;
    msg.innerHTML = `
        ${sender === 'bot' ? '<div class="msg-avatar">🤖</div>' : ''}
        <div class="msg-bubble">${html}</div>
    `;
    dom.chatMessages.appendChild(msg);
    dom.chatMessages.scrollTop = dom.chatMessages.scrollHeight;
    return msg;
}

function showTyping() {
    const msg = document.createElement('div');
    msg.className = 'msg bot';
    msg.innerHTML = `
        <div class="msg-avatar">🤖</div>
        <div class="msg-bubble">
            <span class="typing-indicator"><span></span><span></span><span></span></span>
        </div>
    `;
    dom.chatMessages.appendChild(msg);
    dom.chatMessages.scrollTop = dom.chatMessages.scrollHeight;
    return msg;
}

function sendChatMessage() {
    const text = dom.chatInput.value.trim();
    if (!text) return;

    addChatMessage('user', escapeHtml(text));
    dom.chatInput.value = '';

    const typing = showTyping();

    setTimeout(() => {
        typing.remove();
        const reply = getChatReply(text);
        addChatMessage('bot', reply);
    }, 900 + Math.random() * 500);
}

function getChatReply(input) {
    const text = input.toLowerCase();
    if (/find.*ai|ai.*event|ai event|recommend.*ai/.test(text)) {
        const aiEvents = EVENTS
            .filter(e => e.category === 'AI/ML')
            .slice(0, 2)
            .map(e => {
                const reg = state.registeredIds.has(e.id) ? '✅ Registered' : `${e.match}% match`;
                return `<span class="chat-event">🤖 <strong>${e.name}</strong> — ${reg}<br><small>${e.date} · ${e.time} · ${e.venue}</small></span>`;
            }).join('');
        return `Based on your interest in <strong>AI/ML</strong>, here are top picks:<br>${aiEvents}<br><br>Want me to register you for one? 🎟️`;
    }
    if (/events this week|this week|this week/.test(text)) {
        const thisWeek = EVENTS.slice(0, 3)
            .filter(e => !state.registeredIds.has(e.id))
            .map(e =>
                `<span class="chat-event">📅 <strong>${e.name}</strong><br><small>${e.date} · ${e.time} · ${e.venue}</small></span>`
            ).join('');
        return `Here's what's happening this week on campus:<br>${thisWeek}<br><br>${dom.mmInput ? 'Tap a quick chip or type an interest to refine! 🎯' : ''}`;
    }
    if (/my registrations|my register|registered|registrations/.test(text)) {
        const regs = Object.values(REGISTRATIONS).length;
        if (regs === 0) {
            return `You don't have any registrations yet. Let me help you find something you'll love! 🎯`;
        }
        const list = Object.values(REGISTRATIONS).map(r => {
            const status = r.checkedIn ? '✅ Checked in' : '📌 Upcoming';
            return `<span class="chat-event">🎟️ <strong>${r.event.name}</strong> — ${status}<br><small>${r.event.date} · ${r.event.time} · ${r.event.venue}</small><br><small>🔖 Token: ${r.token}</small></span>`;
        }).join('');
        return `You have <strong>${regs} registration${regs > 1 ? 's' : ''}</strong>:<br>${list}`;
    }
    if (/deadline|clos|last day|remind/.test(text)) {
        const urgent = EVENTS
            .filter(e => e.deadlineDays <= 3 && !state.registeredIds.has(e.id))
            .sort((a, b) => a.deadlineDays - b.deadlineDays);

        if (urgent.length === 0) {
            const all = EVENTS.slice(0, 3).map(e =>
                `<span class="chat-event">📋 <strong>${e.name}</strong> — closes in ${e.deadlineDays} days</span>`
            ).join('');
            return `No urgent deadlines today. Here are the nearest upcoming ones:<br>${all}`;
        }

        const list = urgent.map(e => {
            const label = e.deadlineDays === 0 ? '<strong>⚠️ LAST DAY!</strong>' : `⏰ ${e.deadlineDays} day${e.deadlineDays > 1 ? 's' : ''} left`;
            return `<span class="chat-event">${label} <strong>${e.name}</strong><br><small>Closes: ${e.date} · ${e.venue}</small></span>`;
        }).join('');

        return `Here are your urgent registration deadlines:<br>${list}<br><br>Want me to register you for one? 🎟️`;
    }

    // Where is my next event
    if (/where|next event|location|venue/.test(text)) {
        const next = Object.values(REGISTRATIONS)[0];
        if (!next) {
            return `Your next event isn't registered yet. Tell me your interests and I'll find one! 🤖`;
        }
        return `<strong>${next.event.name}</strong> is at:<br>📍 <strong>${next.event.venue}</strong><br>📅 ${next.event.date} · 🕐 ${next.event.time}<br><br>Show your Smart QR Pass at the entrance to check in! 🎟️`;
    }

    // Greeting
    if (/^(hi|hello|hey|yo|hii|hiii)\b/.test(text)) {
        return `Hi Nandini! 👋 What would you like to discover today?<br><br>Try <em>"Find AI events"</em> or ask about <em>registration deadlines</em>!`;
    }

    // Interests-based fallback — do natural-language matching
    const parsed = parseNaturalLanguage(input);
    const combined = new Set([...state.selectedInterests, ...parsed]);

    if (parsed.length > 0) {
        const scored = EVENTS.map(e => ({
            ...e,
            score: calculateMatchScore(e, [...combined])
        }))
        .filter(e => e.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 3);

        const list = scored.map(e =>
            `<span class="chat-event">✨ <strong>${e.name}</strong> — ${e.match}% match<br><small>${e.date} · ${e.time} · ${e.venue}</small></span>`
        ).join('');

        return `Great choice! Based on "<strong>${escapeHtml(input)}</strong>", I recommend:<br>${list}<br><br>Want more options? 🎯`;
    }

    // Generic fallback
    return `I understood your interests — <strong>${[...state.selectedInterests].join(', ')}</strong>. ✨<br><br>` +
        `Try asking:<br>` +
        `• "Find AI events"<br>` +
        `• "Registration deadlines"<br>` +
        `• "My registrations"<br>` +
        `• "Where is my next event?"`;
}

/* ============================================================
   15. INITIALIZATION
   ============================================================ */

function init() {
    setupSidebar();
    setupInterestChips();
    setupMatchmaker();
    setupEvents();
    setupQrModal();
    setupChat();

    renderReminders();
    renderUpcoming();
    renderAchievements();
    renderActivity();
    setupAttendanceRing();
    updateStats();
    updatePassUI();

    // Welcome toast after slight delay
    setTimeout(() => {
        showToast('info', 'Welcome back, Nandini! 👋',
            'You have 3 urgent registration reminders. Check them out!');
    }, 800);
}

document.addEventListener('DOMContentLoaded', init);