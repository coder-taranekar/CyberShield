/* ═══════════════════════════════════════════════════════════
   CYBERSHIELD — JavaScript
   Interactive tools, matrix rain, quote system
   ═══════════════════════════════════════════════════════════ */

// ── Quote System ──────────────────────────────────────────
const QUOTES = {
    general: [
        "Your password is 'password123'? Bold strategy. Let's see how that plays out. 💀",
        "Hackers don't break in. They log in. Usually with your 'qwerty' password.",
        "Free WiFi at the airport? More like free access to your bank account. ✈️",
        "If your password is your pet's name, congratulations — every hacker now follows you on Instagram.",
        "Two-factor authentication: because one layer of laziness isn't enough.",
        "That 'Nigerian prince' is still emailing. He's very patient. You gotta give him that.",
        "Your data is like your ex — once it's out there, it's never truly gone.",
        "Clicking 'I agree' without reading is the modern equivalent of signing a deal with the devil. 📜",
        "The 'S' in IoT stands for Security. Oh wait…",
        "Using the same password everywhere is like using the same key for your house, car, and diary.",
        "Incognito mode doesn't make you invisible. It makes you invisible to your mom. Maybe.",
        "A strong password is like deodorant — if you don't use it, things get ugly fast. 🧴",
        "Antivirus is not a suggestion. It's digital hygiene. Like brushing your teeth.",
        "Your webcam has seen things. Cover it. Seriously. 📸",
        "Software update available? That's not a suggestion — that's a security patch begging for your attention.",
        "The best firewall is common sense. Unfortunately, it's not installed on most humans.",
        "Phishing emails are like spam calls — except they actually work way too often.",
        "If it's free, you're the product. Your data is the currency. 💰",
        "Pro tip: 'trustno1' as a password trusts literally everyone with your account.",
        "Encryption: because your secrets deserve better than a Post-it note.",
    ],
    weakPassword: [
        "That password could be cracked faster than you can say 'oops.' 😂",
        "A hacker's dream password right there. Please, you're making it too easy.",
        "My grandma's cat could guess that password. And the cat's not even that smart.",
        "That password is so weak, it needs a gym membership. 🏋️",
        "You call that a password? I call that a warm welcome for hackers.",
        "I've seen stronger passwords on a cereal box. Level up! 🥣",
        "Plot twist: even your spam folder is disappointed with that password.",
    ],
    strongPassword: [
        "Now THAT'S a password. Hackers just closed their laptops. 💪",
        "Chef's kiss. Even brute force would need a vacation to crack that. 👨‍🍳",
        "Fort Knox called. They want password tips from you.",
        "That password just made a hacker question their career choices. 🎯",
        "Certified uncrackable energy. You're doing great, sweetie. ✨",
        "If passwords had LinkedIn, yours would be 'CEO of Security.' 👔",
    ],
    breachFound: [
        "Welp. Looks like your data went on an unsanctioned field trip. 😬",
        "Your email's been in a breach? Time to change everything. Yesterday.",
        "Bad news: your data partied without you. Good news: you can lock the door now. 🚪",
        "Your email's résumé now includes 'data breach survivor.' Not great. 📋",
        "Houston, we have a breach. Time for damage control. 🚀",
    ],
    breachSafe: [
        "Clean record! You're either very careful or very lucky. Either way, nice. ✅",
        "No breaches found. You're rarer than a unicorn on the internet. 🦄",
        "Your email is squeaky clean. Keep that energy going! 🧼",
    ],
};

let currentQuoteInterval;
let quoteProgressInterval;
const QUOTE_DURATION = 6000; // 6 seconds

function getRandomQuote(category = 'general') {
    const quotes = QUOTES[category] || QUOTES.general;
    return quotes[Math.floor(Math.random() * quotes.length)];
}

function setQuote(category = 'general') {
    const widget = document.getElementById('quoteWidget');
    const textEl = document.getElementById('quoteText');
    const progressBar = document.getElementById('quoteProgressBar');

    // Fade out
    widget.classList.add('fade-out');

    setTimeout(() => {
        // Update icon based on category
        const iconEl = widget.querySelector('.quote-icon');
        const iconMap = {
            general: '🛡️',
            weakPassword: '😬',
            strongPassword: '💪',
            breachFound: '🚨',
            breachSafe: '✅',
        };
        iconEl.textContent = iconMap[category] || '🛡️';

        textEl.textContent = getRandomQuote(category);

        // Reset and start progress bar
        progressBar.style.transition = 'none';
        progressBar.style.width = '0%';

        widget.classList.remove('fade-out');

        // Animate progress bar
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                progressBar.style.transition = `width ${QUOTE_DURATION}ms linear`;
                progressBar.style.width = '100%';
            });
        });
    }, 300);
}

function startQuoteRotation() {
    setQuote('general');
    clearInterval(currentQuoteInterval);
    currentQuoteInterval = setInterval(() => setQuote('general'), QUOTE_DURATION);
}

function showContextQuote(category) {
    // Show a context-aware quote, then resume rotation after delay
    clearInterval(currentQuoteInterval);
    setQuote(category);
    currentQuoteInterval = setTimeout(() => {
        startQuoteRotation();
    }, QUOTE_DURATION + 500);
}


// ── Matrix Rain ───────────────────────────────────────────
function initMatrixRain() {
    const canvas = document.getElementById('matrixCanvas');
    const ctx = canvas.getContext('2d');

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const chars = 'アカサタナハマヤラワ0123456789ABCDEF<>/{}[]!@#$%^&*';
    const fontSize = 14;
    let columns = Math.floor(canvas.width / fontSize);
    let drops = Array(columns).fill(1);

    window.addEventListener('resize', () => {
        columns = Math.floor(canvas.width / fontSize);
        drops = Array(columns).fill(1);
    });

    function draw() {
        ctx.fillStyle = 'rgba(10, 10, 15, 0.08)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = '#00f0ff';
        ctx.font = `${fontSize}px monospace`;

        for (let i = 0; i < drops.length; i++) {
            const text = chars[Math.floor(Math.random() * chars.length)];
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);

            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }

        requestAnimationFrame(draw);
    }

    draw();
}


// ── Navigation ────────────────────────────────────────────
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-link');

    // Scroll effect
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    });

    // Mobile menu
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('open');
        mobileMenuBtn.classList.toggle('active');
    });

    // Active link on scroll
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                links.forEach(link => link.classList.remove('active'));
                const activeLink = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
                if (activeLink) activeLink.classList.add('active');
            }
        });
    }, { threshold: 0.3 });

    sections.forEach(section => observer.observe(section));

    // Close mobile menu on link click
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            mobileMenuBtn.classList.remove('active');
        });
    });
}


// ── Stat Counter Animation ────────────────────────────────
function initStatCounters() {
    const statNumbers = document.querySelectorAll('.stat-number[data-count]');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-count'));
                animateCount(el, 0, target, 2000);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(el => observer.observe(el));
}

function animateCount(el, start, end, duration) {
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
        const current = Math.round(start + (end - start) * eased);

        el.textContent = current.toLocaleString();

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}


// ── Tool Tabs ─────────────────────────────────────────────
function initToolTabs() {
    const tabs = document.querySelectorAll('.tool-tab');
    const panels = document.querySelectorAll('.tool-panel');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const tool = tab.getAttribute('data-tool');

            tabs.forEach(t => t.classList.remove('active'));
            panels.forEach(p => p.classList.remove('active'));

            tab.classList.add('active');
            document.getElementById(`panel-${tool}`).classList.add('active');
        });
    });
}


// ── Password Generator ───────────────────────────────────
function initPasswordGenerator() {
    const lengthSlider = document.getElementById('passwordLength');
    const lengthValue = document.getElementById('lengthValue');
    const generateBtn = document.getElementById('generateBtn');
    const passwordOutput = document.getElementById('generatedPassword');
    const copyBtn = document.getElementById('copyPasswordBtn');
    const strengthFill = document.querySelector('#panel-generator .strength-fill');

    const charsets = {
        uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
        lowercase: 'abcdefghijklmnopqrstuvwxyz',
        numbers: '0123456789',
        symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?',
    };

    // Update length display
    lengthSlider.addEventListener('input', () => {
        lengthValue.textContent = lengthSlider.value;
        updateSliderBackground();
    });

    function updateSliderBackground() {
        const percent = ((lengthSlider.value - lengthSlider.min) / (lengthSlider.max - lengthSlider.min)) * 100;
        lengthSlider.style.background = `linear-gradient(to right, #00f0ff ${percent}%, rgba(255,255,255,0.08) ${percent}%)`;
    }
    updateSliderBackground();

    // Generate password
    generateBtn.addEventListener('click', () => {
        const length = parseInt(lengthSlider.value);
        const includeUpper = document.getElementById('includeUppercase').checked;
        const includeLower = document.getElementById('includeLowercase').checked;
        const includeNumbers = document.getElementById('includeNumbers').checked;
        const includeSymbols = document.getElementById('includeSymbols').checked;

        let pool = '';
        let required = [];

        if (includeUpper) { pool += charsets.uppercase; required.push(charsets.uppercase); }
        if (includeLower) { pool += charsets.lowercase; required.push(charsets.lowercase); }
        if (includeNumbers) { pool += charsets.numbers; required.push(charsets.numbers); }
        if (includeSymbols) { pool += charsets.symbols; required.push(charsets.symbols); }

        if (pool.length === 0) {
            passwordOutput.value = 'Select at least one option!';
            return;
        }

        let password = '';

        // Ensure at least one char from each selected charset
        required.forEach(charset => {
            password += charset[Math.floor(Math.random() * charset.length)];
        });

        // Fill remaining length
        for (let i = password.length; i < length; i++) {
            password += pool[Math.floor(Math.random() * pool.length)];
        }

        // Shuffle
        password = password.split('').sort(() => Math.random() - 0.5).join('');

        passwordOutput.value = password;

        // Update mini strength bar
        const strength = calculatePasswordStrength(password);
        strengthFill.style.width = `${strength.score}%`;
        strengthFill.style.background = strength.color;

        // Animate button
        generateBtn.style.transform = 'scale(0.96)';
        setTimeout(() => generateBtn.style.transform = '', 150);

        // Context-aware quote
        if (strength.score < 40) {
            showContextQuote('weakPassword');
        } else if (strength.score >= 80) {
            showContextQuote('strongPassword');
        }
    });

    // Copy to clipboard
    copyBtn.addEventListener('click', () => {
        const pw = passwordOutput.value;
        if (!pw || pw === 'Click Generate ↓' || pw === 'Select at least one option!') return;

        navigator.clipboard.writeText(pw).then(() => {
            const tooltip = copyBtn.querySelector('.copy-tooltip');
            tooltip.classList.add('show');
            setTimeout(() => tooltip.classList.remove('show'), 1500);
        });
    });
}


// ── Password Strength Calculator ──────────────────────────
function calculatePasswordStrength(password) {
    let score = 0;
    const length = password.length;

    // Length scoring
    if (length >= 4) score += 10;
    if (length >= 8) score += 15;
    if (length >= 12) score += 15;
    if (length >= 16) score += 10;
    if (length >= 20) score += 5;
    if (length >= 28) score += 5;

    // Complexity
    if (/[a-z]/.test(password)) score += 10;
    if (/[A-Z]/.test(password)) score += 10;
    if (/[0-9]/.test(password)) score += 10;
    if (/[^a-zA-Z0-9]/.test(password)) score += 15;

    // Bonus for mixing
    const types = [/[a-z]/, /[A-Z]/, /[0-9]/, /[^a-zA-Z0-9]/].filter(r => r.test(password)).length;
    if (types >= 3) score += 5;
    if (types === 4) score += 5;

    // Penalty for common patterns
    const commonPatterns = [
        /^[a-z]+$/i, /^[0-9]+$/, /(.)\1{2,}/, /^(012|123|234|345|456|567|678|789|abc|bcd|cde)/i
    ];
    commonPatterns.forEach(pattern => {
        if (pattern.test(password)) score -= 10;
    });

    score = Math.max(0, Math.min(100, score));

    let label, color, level;
    if (score < 25) { label = 'Very Weak'; color = '#ef4444'; level = 'very-weak'; }
    else if (score < 50) { label = 'Weak'; color = '#f97316'; level = 'weak'; }
    else if (score < 70) { label = 'Medium'; color = '#eab308'; level = 'medium'; }
    else if (score < 85) { label = 'Strong'; color = '#22c55e'; level = 'strong'; }
    else { label = 'Very Strong'; color = '#00f0ff'; level = 'very-strong'; }

    // Estimate crack time
    let crackTime;
    const poolSize =
        (/[a-z]/.test(password) ? 26 : 0) +
        (/[A-Z]/.test(password) ? 26 : 0) +
        (/[0-9]/.test(password) ? 10 : 0) +
        (/[^a-zA-Z0-9]/.test(password) ? 32 : 0);

    const combinations = Math.pow(poolSize || 1, length);
    const guessesPerSecond = 1e10; // 10 billion guesses/sec
    const seconds = combinations / guessesPerSecond;

    if (seconds < 1) crackTime = 'Instantly';
    else if (seconds < 60) crackTime = `${Math.round(seconds)} seconds`;
    else if (seconds < 3600) crackTime = `${Math.round(seconds / 60)} minutes`;
    else if (seconds < 86400) crackTime = `${Math.round(seconds / 3600)} hours`;
    else if (seconds < 31536000) crackTime = `${Math.round(seconds / 86400)} days`;
    else if (seconds < 31536000 * 1000) crackTime = `${Math.round(seconds / 31536000)} years`;
    else if (seconds < 31536000 * 1e6) crackTime = `${Math.round(seconds / (31536000 * 1000))}K years`;
    else if (seconds < 31536000 * 1e9) crackTime = `${Math.round(seconds / (31536000 * 1e6))}M years`;
    else crackTime = 'Centuries+';

    return { score, label, color, level, crackTime };
}


// ── Password Strength Checker UI ──────────────────────────
function initPasswordChecker() {
    const input = document.getElementById('passwordToCheck');
    const toggleBtn = document.getElementById('togglePasswordVisibility');
    const resultDiv = document.getElementById('strengthResult');
    const strengthLabel = document.getElementById('strengthLabel');
    const meterFill = document.getElementById('strengthMeterFill');
    const scoreCircle = document.getElementById('scoreCircle');
    const scoreValue = document.getElementById('scoreValue');
    const crackTimeEl = document.getElementById('crackTime');

    let isVisible = false;

    // Toggle visibility
    toggleBtn.addEventListener('click', () => {
        isVisible = !isVisible;
        input.type = isVisible ? 'text' : 'password';
        toggleBtn.querySelector('svg').style.opacity = isVisible ? '0.5' : '1';
    });

    // Real-time checking
    input.addEventListener('input', () => {
        const password = input.value;

        if (!password) {
            resultDiv.classList.add('hidden');
            return;
        }

        resultDiv.classList.remove('hidden');

        const strength = calculatePasswordStrength(password);

        // Update meter
        strengthLabel.textContent = strength.label;
        strengthLabel.style.color = strength.color;
        meterFill.style.width = `${strength.score}%`;
        meterFill.style.background = strength.color;

        // Update circular score
        const circumference = 2 * Math.PI * 54; // 339.292
        const offset = circumference - (strength.score / 100) * circumference;
        scoreCircle.style.strokeDashoffset = offset;
        scoreCircle.style.stroke = strength.color;
        scoreValue.textContent = strength.score;
        scoreValue.style.color = strength.color;

        // Update crack time
        crackTimeEl.innerHTML = `Time to crack: <strong>${strength.crackTime}</strong>`;

        // Update checks
        updateCheck('check-length', password.length >= 8);
        updateCheck('check-upper', /[A-Z]/.test(password));
        updateCheck('check-lower', /[a-z]/.test(password));
        updateCheck('check-number', /[0-9]/.test(password));
        updateCheck('check-symbol', /[^a-zA-Z0-9]/.test(password));
        updateCheck('check-long', password.length >= 12);

        // Context-aware quotes (debounced)
        clearTimeout(input._quoteTimeout);
        input._quoteTimeout = setTimeout(() => {
            if (strength.score < 40) {
                showContextQuote('weakPassword');
            } else if (strength.score >= 80) {
                showContextQuote('strongPassword');
            }
        }, 800);
    });

    function updateCheck(id, passed) {
        const el = document.getElementById(id);
        el.classList.toggle('passed', passed);
        el.querySelector('.check-icon').textContent = passed ? '✓' : '○';
    }
}


// ── Breach Checker (XposedOrNot API) ──────────────────────
function initBreachChecker() {
    const emailInput = document.getElementById('emailToCheck');
    const checkBtn = document.getElementById('checkBreachBtn');
    const resultDiv = document.getElementById('breachResult');
    const statusDiv = document.getElementById('breachStatus');
    const listDiv = document.getElementById('breachList');

    checkBtn.addEventListener('click', async () => {
        const email = emailInput.value.trim();

        if (!email || !isValidEmail(email)) {
            emailInput.style.borderColor = '#ef4444';
            setTimeout(() => emailInput.style.borderColor = '', 2000);
            return;
        }

        // Show loading
        resultDiv.classList.remove('hidden');
        statusDiv.className = 'breach-status';
        statusDiv.innerHTML = `
            <div class="breach-loading">
                <div class="spinner"></div>
                <span>Scanning XposedOrNot breach databases...</span>
            </div>
        `;
        listDiv.innerHTML = '';
        checkBtn.disabled = true;
        checkBtn.innerHTML = '<div class="spinner" style="width:18px;height:18px;border-width:2px"></div><span>Scanning...</span>';

        try {
            const response = await fetch(`https://api.xposedornot.com/v1/breach-analytics?email=${encodeURIComponent(email)}`);

            if (response.status === 404) {
                // No breaches found
                showSafeResult(email);
            } else if (response.ok) {
                const data = await response.json();

                // XposedOrNot returns BreachesSummary and ExposedBreaches
                if (data.BreachesSummary && data.BreachesSummary.site) {
                    const breachSites = data.BreachesSummary.site.split(';').filter(s => s.trim());

                    if (breachSites.length === 0) {
                        showSafeResult(email);
                    } else {
                        // Parse detailed breach data from ExposedBreaches if available
                        const detailedBreaches = [];

                        if (data.ExposedBreaches && data.ExposedBreaches.breaches_details) {
                            data.ExposedBreaches.breaches_details.forEach(b => {
                                detailedBreaches.push({
                                    name: b.breach || b.domain || 'Unknown',
                                    date: b.xposed_date || b.breachDate || 'Unknown',
                                    dataClasses: b.xposed_data ? b.xposed_data.split(';').filter(d => d.trim()) : [],
                                    records: parseInt(b.xposed_records) || 0,
                                    domain: b.domain || '',
                                    industry: b.industry || '',
                                    logo: b.logo || '',
                                    description: b.description || '',
                                });
                            });
                        } else {
                            // Fallback: build from site list
                            breachSites.forEach(site => {
                                detailedBreaches.push({
                                    name: site.trim(),
                                    date: 'Date unavailable',
                                    dataClasses: [],
                                    records: 0,
                                    domain: '',
                                    industry: '',
                                    logo: '',
                                    description: '',
                                });
                            });
                        }

                        // Get summary metrics
                        const metrics = {
                            totalBreaches: detailedBreaches.length,
                            firstBreach: data.BreachesSummary.first_breach || 'N/A',
                            lastBreach: data.BreachesSummary.last_breach || 'N/A',
                            passwordsExposed: data.BreachesSummary.passwords_exposed || 0,
                        };

                        showBreachResults(detailedBreaches, email, metrics);
                    }
                } else {
                    showSafeResult(email);
                }
            } else {
                showErrorResult('Unexpected response from XposedOrNot. Please try again.');
            }
        } catch (e) {
            showErrorResult('Could not reach XposedOrNot API. Check your internet connection and try again.');
        }

        checkBtn.disabled = false;
        checkBtn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg><span>Scan</span>';
    });

    // Allow Enter key
    emailInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') checkBtn.click();
    });

    function showBreachResults(breaches, email, metrics) {
        statusDiv.className = 'breach-status breached';

        let metricsHtml = '';
        if (metrics) {
            metricsHtml = `<p>Found in <strong>${metrics.totalBreaches}</strong> known data breach${metrics.totalBreaches > 1 ? 'es' : ''}. `;
            if (metrics.passwordsExposed > 0) {
                metricsHtml += `<strong>${metrics.passwordsExposed}</strong> password${metrics.passwordsExposed > 1 ? 's' : ''} exposed. `;
            }
            metricsHtml += `Change your passwords ASAP.</p>`;
            if (metrics.firstBreach !== 'N/A') {
                metricsHtml += `<p style="font-size:0.75rem;margin-top:4px;color:var(--text-muted)">First breach: ${metrics.firstBreach} · Latest: ${metrics.lastBreach}</p>`;
            }
        }

        statusDiv.innerHTML = `
            <span class="breach-status-icon">🚨</span>
            <div class="breach-status-text">
                <h3>Oh no — ${email} has been exposed!</h3>
                ${metricsHtml}
            </div>
        `;

        listDiv.innerHTML = breaches.map(b => {
            const dateDisplay = b.date && b.date !== 'Date unavailable' ? formatDate(b.date) : 'Date unavailable';
            const recordsDisplay = b.records > 0 ? ` · ${formatCount(b.records)} records` : '';
            const dataDisplay = b.dataClasses.length > 0 ? b.dataClasses.slice(0, 3).join(', ') : 'Data exposed';
            const industryBadge = b.industry ? `<span class="breach-item-industry">${b.industry}</span>` : '';

            return `
            <div class="breach-item">
                <div class="breach-item-info">
                    <span class="breach-item-name">${b.name}</span>
                    <span class="breach-item-date">${dateDisplay}${recordsDisplay}</span>
                </div>
                <span class="breach-item-type">${dataDisplay}</span>
            </div>
            `;
        }).join('');

        showContextQuote('breachFound');
    }

    function showSafeResult(email) {
        statusDiv.className = 'breach-status safe';
        statusDiv.innerHTML = `
            <span class="breach-status-icon">✅</span>
            <div class="breach-status-text">
                <h3>Good news — no breaches found!</h3>
                <p><strong>${email}</strong> wasn't found in any known data breaches on XposedOrNot. Keep it up!</p>
            </div>
        `;
        listDiv.innerHTML = '';

        showContextQuote('breachSafe');
    }

    function showErrorResult(message) {
        statusDiv.className = 'breach-status';
        statusDiv.style.background = 'var(--neon-yellow-dim)';
        statusDiv.style.border = '1px solid rgba(234, 179, 8, 0.3)';
        statusDiv.innerHTML = `
            <span class="breach-status-icon">⚠️</span>
            <div class="breach-status-text">
                <h3>Something went wrong</h3>
                <p>${message}</p>
            </div>
        `;
        listDiv.innerHTML = '';
    }

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function formatDate(dateStr) {
        const date = new Date(dateStr);
        if (isNaN(date.getTime())) return dateStr; // Return raw string if not parseable
        return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
    }

    function formatCount(num) {
        if (num >= 1e9) return `${(num / 1e9).toFixed(1)}B`;
        if (num >= 1e6) return `${(num / 1e6).toFixed(0)}M`;
        if (num >= 1e3) return `${(num / 1e3).toFixed(0)}K`;
        return num.toLocaleString();
    }
}


// ── Scroll Animations ─────────────────────────────────────
function initScrollAnimations() {
    const elements = document.querySelectorAll(
        '.tip-card, .info-card, .section-header, .about-content, .terminal-window'
    );

    elements.forEach(el => el.classList.add('fade-up'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = parseInt(getComputedStyle(entry.target).getPropertyValue('--delay') || 0);
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delay * 100);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    elements.forEach(el => observer.observe(el));
}


// ── Smooth Scroll ─────────────────────────────────────────
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}


// ── Terminal Typing Animation ─────────────────────────────
function initTerminalAnimation() {
    const lines = document.querySelectorAll('.terminal-line:not(.typing)');
    lines.forEach((line, i) => {
        line.style.opacity = '0';
        line.style.transform = 'translateX(-10px)';
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const terminal = entry.target;
                const lines = terminal.querySelectorAll('.terminal-line:not(.typing)');
                lines.forEach((line, i) => {
                    setTimeout(() => {
                        line.style.transition = 'all 0.3s ease';
                        line.style.opacity = '1';
                        line.style.transform = 'translateX(0)';
                    }, i * 200);
                });
                observer.unobserve(terminal);
            }
        });
    }, { threshold: 0.3 });

    const terminal = document.querySelector('.terminal-body');
    if (terminal) observer.observe(terminal);
}


// ── Initialize Everything ─────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    initMatrixRain();
    initNavigation();
    initStatCounters();
    initToolTabs();
    initPasswordGenerator();
    initPasswordChecker();
    initBreachChecker();
    initScrollAnimations();
    initSmoothScroll();
    initTerminalAnimation();
    startQuoteRotation();
});
