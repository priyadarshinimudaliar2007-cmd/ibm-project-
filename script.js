/* =========================================================
   FITNESS AI – SCRIPT.JS
   Loading, Theme Toggle, Nav, Scroll Animations,
   Counters, Daily Challenge, Toast, Prompts
   ========================================================= */

'use strict';

// ── Loading Screen ──────────────────────────────────────────
window.addEventListener('load', () => {
  const screen = document.getElementById('loading-screen');
  setTimeout(() => screen.classList.add('hidden'), 1200);
});

// ── Theme Toggle ────────────────────────────────────────────
const themeToggle = document.getElementById('theme-toggle');
const html = document.documentElement;

function applyTheme(theme) {
  html.setAttribute('data-theme', theme);
  themeToggle.textContent = theme === 'dark' ? '🌙' : '☀️';
  localStorage.setItem('fa-theme', theme);
}

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
  showToast(current === 'dark' ? '☀️ Light mode enabled' : '🌙 Dark mode enabled');
});

// Load saved theme
const savedTheme = localStorage.getItem('fa-theme') || 'dark';
applyTheme(savedTheme);

// ── Hamburger / Mobile Nav ───────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  const open = navLinks.classList.toggle('mobile-open');
  hamburger.textContent = open ? '✕' : '☰';
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('mobile-open');
    hamburger.textContent = '☰';
  });
});

// ── Navbar Scroll Shadow ─────────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 10);
}, { passive: true });

// ── Active Nav Link on Scroll ────────────────────────────────
const sections  = document.querySelectorAll('section[id]');
const allLinks  = document.querySelectorAll('.nav-links a');

function updateActiveLink() {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY + 120 >= sec.offsetTop) current = sec.getAttribute('id');
  });
  allLinks.forEach(link => {
    link.style.color = link.getAttribute('href') === `#${current}` ? 'var(--blue-light)' : '';
  });
}
window.addEventListener('scroll', updateActiveLink, { passive: true });

// ── Scroll-Triggered Animations ─────────────────────────────
const animElems = document.querySelectorAll('.animate-fade-up, .animate-fade-left');

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        if (entry.target.classList.contains('dashboard-grid') || entry.target.closest('#progress')) {
          triggerCounters(entry.target);
        }
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

animElems.forEach(el => observer.observe(el));

// ── Hero Stat Counters ───────────────────────────────────────
const heroStats = document.querySelectorAll('.stat-num');

function animateCount(el) {
  const target = parseInt(el.getAttribute('data-target'), 10);
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current).toLocaleString();
    if (current >= target) clearInterval(timer);
  }, 16);
}

const heroObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      heroStats.forEach(el => animateCount(el));
      heroObserver.disconnect();
    }
  });
}, { threshold: 0.4 });

const heroSection = document.getElementById('hero');
if (heroSection) heroObserver.observe(heroSection);

// ── Dashboard Counters ───────────────────────────────────────
let dashCounted = false;

function triggerCounters(root) {
  if (dashCounted) return;
  const counters = (root || document).querySelectorAll('.counter[data-target]');
  if (!counters.length) return;
  dashCounted = true;
  counters.forEach(el => {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const duration = 1600;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = Math.floor(current).toLocaleString();
      if (current >= target) clearInterval(timer);
    }, 16);
  });
}

// Additional observer specifically for dashboard section
const dashboardSection = document.getElementById('progress');
if (dashboardSection) {
  const dashObserver = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      triggerCounters(dashboardSection);
      dashObserver.disconnect();
    }
  }, { threshold: 0.2 });
  dashObserver.observe(dashboardSection);
}

// ── Daily Challenge Data ─────────────────────────────────────
const challenges = [
  { day: 1,  title: '30-Second Plank Hold',         desc: 'Hold a plank for 30 seconds, 3 sets. Keep core tight, back flat.',                       time: '5 min',  muscle: 'Core',        level: 'Beginner'     },
  { day: 2,  title: '20 Push-Ups Challenge',         desc: 'Complete 20 push-ups with proper form. Rest 60 seconds between sets.',                    time: '8 min',  muscle: 'Chest/Arms',  level: 'Beginner'     },
  { day: 3,  title: '50 Squats',                     desc: 'Do 50 bodyweight squats. Keep your knees behind your toes and chest up.',                 time: '10 min', muscle: 'Legs',        level: 'Beginner'     },
  { day: 4,  title: '10-Minute HIIT Blast',          desc: '30s on / 30s off — Burpees, Mountain Climbers, Jump Squats. Repeat 3 rounds.',            time: '10 min', muscle: 'Full Body',   level: 'Intermediate' },
  { day: 5,  title: '5-Minute Yoga Flow',            desc: 'Sun salutation sequence, 5 rounds. Focus on breathing and flexibility.',                  time: '5 min',  muscle: 'Flexibility', level: 'All Levels'   },
  { day: 6,  title: '100 Jumping Jacks',             desc: 'Do 100 jumping jacks at a steady pace to elevate your heart rate.',                       time: '7 min',  muscle: 'Cardio',      level: 'Beginner'     },
  { day: 7,  title: 'Wall Sit: 60 Seconds',          desc: 'Hold a wall sit for 60 seconds, 3 sets. 30 seconds rest between sets.',                   time: '8 min',  muscle: 'Quads',       level: 'Intermediate' },
  { day: 8,  title: '15 Pull-Ups',                   desc: 'Complete 15 pull-ups. Use assisted variations if needed.',                                 time: '10 min', muscle: 'Back/Biceps', level: 'Advanced'     },
  { day: 9,  title: '200-Meter Sprint',              desc: 'Sprint 200m at 90% effort, rest 90s, repeat 4 times.',                                    time: '12 min', muscle: 'Cardio',      level: 'Intermediate' },
  { day: 10, title: 'Stretch & Recover',             desc: 'Full-body stretch: hamstrings, hip flexors, shoulders, chest. Hold each 30 seconds.',      time: '10 min', muscle: 'Mobility',    level: 'All Levels'   },
];

let currentChallengeIndex = 0;

function renderChallenge(idx) {
  const c = challenges[idx];
  document.getElementById('challenge-day').textContent   = c.day;
  document.getElementById('challenge-title').textContent = c.title;
  document.getElementById('challenge-desc').textContent  = c.desc;
  const meta = document.querySelector('.challenge-meta');
  if (meta) {
    const spans = meta.querySelectorAll('span');
    if (spans[0]) spans[0].textContent = `⏱ ${c.time}`;
    if (spans[1]) spans[1].textContent = `🎯 ${c.muscle}`;
    if (spans[2]) spans[2].textContent = `⚡ ${c.level}`;
  }
}

function nextChallenge() {
  currentChallengeIndex = (currentChallengeIndex + 1) % challenges.length;
  renderChallenge(currentChallengeIndex);
  showToast(`🔥 Challenge unlocked: ${challenges[currentChallengeIndex].title}`, 'success');
}

// Expose globally for inline onclick
window.nextChallenge = nextChallenge;

// ── Toast System ─────────────────────────────────────────────
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3300);
}

// Expose globally
window.showToast = showToast;

// ── Search ───────────────────────────────────────────────────
const searchInput = document.getElementById('search-input');

const searchTopics = [
  { keyword: 'strength',    section: 'workouts',      label: 'Strength Training' },
  { keyword: 'cardio',      section: 'workouts',      label: 'Cardio'            },
  { keyword: 'hiit',        section: 'workouts',      label: 'HIIT'              },
  { keyword: 'yoga',        section: 'workouts',      label: 'Yoga'              },
  { keyword: 'home',        section: 'workouts',      label: 'Home Workout'      },
  { keyword: 'weight',      section: 'goals',         label: 'Weight Loss'       },
  { keyword: 'muscle',      section: 'goals',         label: 'Muscle Gain'       },
  { keyword: 'endurance',   section: 'goals',         label: 'Endurance'         },
  { keyword: 'flexible',    section: 'goals',         label: 'Flexibility'       },
  { keyword: 'nutrition',   section: 'nutrition',     label: 'Nutrition Tips'    },
  { keyword: 'meal',        section: 'nutrition',     label: 'Nutrition Tips'    },
  { keyword: 'progress',    section: 'progress',      label: 'Progress Dashboard'},
  { keyword: 'chat',        section: 'chat',          label: 'AI Coach'          },
  { keyword: 'contact',     section: 'contact',       label: 'Contact'           },
  { keyword: 'challenge',   section: 'challenge',     label: 'Daily Challenge'   },
  { keyword: 'feature',     section: 'features',      label: 'Features'          },
  { keyword: 'about',       section: 'about',         label: 'About'             },
];

function handleSearch() {
  const query = searchInput.value.trim().toLowerCase();
  if (!query) { showToast('⚠️ Please enter a search topic.'); return; }

  const match = searchTopics.find(t => t.keyword.includes(query) || query.includes(t.keyword));
  if (match) {
    const target = document.getElementById(match.section);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      showToast(`✅ Showing: ${match.label}`, 'success');
    }
  } else {
    showToast(`❌ No results for "${query}". Try: workout, nutrition, goals…`);
  }
  searchInput.value = '';
}

// Expose globally
window.handleSearch = handleSearch;

searchInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') handleSearch();
});

// ── Quick Prompt Buttons ─────────────────────────────────────
// Watsonx Orchestrate mounts its chat UI on document.body (outside #root).
// We search the full document, set the value via the React internal fiber
// so the framework registers the change, then click the send button.

// ── Watsonx Widget Injection ─────────────────────────────────
// Strategy: find the widget input by EXCLUDING our own page elements.
// We explicitly skip the contact form textarea and any element
// that lives inside #contact or .contact-form.

function isInsideContactSection(el) {
  return el.closest('#contact') !== null || el.closest('.contact-form') !== null;
}

function setNativeInputValue(el, val) {
  const proto = el.tagName === 'TEXTAREA'
    ? window.HTMLTextAreaElement.prototype
    : window.HTMLInputElement.prototype;
  const setter = Object.getOwnPropertyDescriptor(proto, 'value');
  if (setter) setter.set.call(el, val); else el.value = val;
  el.dispatchEvent(new Event('input',  { bubbles: true }));
  el.dispatchEvent(new Event('change', { bubbles: true }));
}

function findWidgetInput() {
  // Only watsonx-specific selectors — nothing generic that can match page forms
  const wxoSelectors = [
    '[data-testid="chat-input"]',
    '[data-testid="chat-text-input"]',
    '[data-testid="message-input"]',
    '.wxo-chat__input textarea',
    '.wxo-chat__input input',
    '.bx--text-input:not(.contact-form *)',
    '.cds--text-input:not(.contact-form *)',
    // fallback: any input/textarea that is a descendant of a watsonx shadow-like container
    '[class*="wxo"] input',
    '[class*="wxo"] textarea',
    '[class*="watson"] input',
    '[class*="watson"] textarea',
    '[id*="watson"] input',
    '[id*="watson"] textarea',
  ];

  // Search #root first, then body — but always skip contact section elements
  const searchRoots = [document.getElementById('root'), document.body].filter(Boolean);
  for (const root of searchRoots) {
    for (const sel of wxoSelectors) {
      try {
        const el = root.querySelector(sel);
        if (el && el.offsetParent !== null && !isInsideContactSection(el)) return el;
      } catch (_) { /* skip invalid selectors */ }
    }
  }
  return null;
}

function findSendButton(inputEl) {
  // Only use watsonx-specific send button selectors — never type="submit"
  const sendSelectors = [
    'button[data-testid="send-button"]',
    'button[data-testid="send-message"]',
    'button[aria-label*="send" i]',
    'button[title*="send" i]',
    '[class*="send-btn"]',
    '[class*="sendBtn"]',
    '[class*="wxo-send"]',
  ];
  // Walk up max 5 levels from the input — never document.body
  let node = inputEl.parentElement;
  for (let i = 0; i < 5 && node; i++, node = node.parentElement) {
    for (const sel of sendSelectors) {
      try {
        const btn = node.querySelector(sel);
        if (btn && !isInsideContactSection(btn)) return btn;
      } catch (_) { /* skip */ }
    }
  }
  return null;
}

function tryInjectPrompt(text, attemptsLeft) {
  const inputEl = findWidgetInput();
  if (!inputEl) {
    if (attemptsLeft > 0) {
      setTimeout(() => tryInjectPrompt(text, attemptsLeft - 1), 500);
    } else {
      showToast('⚠️ Widget still loading — please type your question directly.', 'error');
    }
    return;
  }
  inputEl.focus();
  setNativeInputValue(inputEl, text);
  setTimeout(() => {
    // Fire Enter key to submit
    ['keydown','keypress','keyup'].forEach(type => {
      inputEl.dispatchEvent(new KeyboardEvent(type, { bubbles: true, cancelable: true, key: 'Enter', code: 'Enter', keyCode: 13 }));
    });
    // Also try clicking the send button
    const sendBtn = findSendButton(inputEl);
    if (sendBtn && !sendBtn.disabled) sendBtn.click();
    showToast(`✅ Sent to AI: "${text}"`, 'success');
  }, 150);
}

function sendPrompt(text) {
  // No scrolling at all — just inject the text into the widget
  tryInjectPrompt(text, 12);
}

// Expose globally
window.sendPrompt = sendPrompt;

// ── Info Modal Data ──────────────────────────────────────────
const cardInfo = {
  // ── Workout Categories ──
  'Strength Training': {
    icon: '🏋️',
    subtitle: 'Build muscle, increase strength, and boost your metabolism with resistance training.',
    rows: [
      { icon: '🎯', title: 'Goal',         text: 'Increase muscle mass, bone density, and raw strength through progressive overload.' },
      { icon: '📋', title: 'Sample Plan',  text: 'Day 1: Chest & Triceps · Day 2: Back & Biceps · Day 3: Legs · Day 4: Shoulders & Core · Day 5: Rest.' },
      { icon: '⚡', title: 'Key Moves',    text: 'Bench Press, Deadlift, Squat, Overhead Press, Pull-Ups, Barbell Row.' },
      { icon: '🍗', title: 'Nutrition Tip',text: 'Aim for 1.6–2.2 g of protein per kg of body weight daily to support muscle repair.' },
      { icon: '⏱️', title: 'Duration',     text: '45–75 min per session · 3–5 days per week recommended.' },
    ],
    prompt: 'Create a strength training workout plan for me'
  },
  'Cardio': {
    icon: '🏃',
    subtitle: 'Strengthen your heart, burn calories, and build lasting endurance with cardio training.',
    rows: [
      { icon: '🎯', title: 'Goal',         text: 'Improve cardiovascular health, burn fat, and increase aerobic endurance.' },
      { icon: '📋', title: 'Sample Plan',  text: '3× steady-state runs (30 min) + 1× long run (45–60 min) + 1× active recovery walk per week.' },
      { icon: '⚡', title: 'Key Activities',text: 'Running, Cycling, Swimming, Jump Rope, Rowing Machine, Brisk Walking.' },
      { icon: '💧', title: 'Hydration Tip',text: 'Drink 500 ml of water 30 minutes before cardio and sip every 15–20 min during exercise.' },
      { icon: '⏱️', title: 'Duration',     text: '20–60 min per session · 3–5 days per week recommended.' },
    ],
    prompt: 'Create a cardio workout plan for me'
  },
  'HIIT': {
    icon: '⚡',
    subtitle: 'Maximum calorie burn in minimum time — the most efficient fat-loss training method.',
    rows: [
      { icon: '🎯', title: 'Goal',         text: 'Burn fat rapidly, boost metabolism for hours after training (afterburn effect), and improve fitness fast.' },
      { icon: '📋', title: 'Sample Plan',  text: '30 sec ON / 30 sec OFF — Burpees → Mountain Climbers → Jump Squats → Push-Ups. Repeat 4 rounds.' },
      { icon: '⚡', title: 'Key Moves',    text: 'Burpees, Jump Squats, High Knees, Box Jumps, Sprint Intervals, Kettlebell Swings.' },
      { icon: '🧘', title: 'Recovery Tip', text: 'Always include 5–10 min warm-up and cool-down. Limit HIIT to 3× per week to prevent overtraining.' },
      { icon: '⏱️', title: 'Duration',     text: '15–30 min per session · 2–3 days per week maximum.' },
    ],
    prompt: 'Create a HIIT workout plan for me'
  },
  'Yoga': {
    icon: '🧘',
    subtitle: 'Unite mind, body, and breath — build flexibility, balance, and inner calm.',
    rows: [
      { icon: '🎯', title: 'Goal',         text: 'Improve flexibility, core strength, mental clarity, stress relief, and posture.' },
      { icon: '📋', title: 'Sample Plan',  text: 'Morning: Sun Salutation (10 min) · Evening: Yin Yoga holds (20 min) · Weekly: 1 full Vinyasa flow class.' },
      { icon: '⚡', title: 'Key Poses',    text: 'Downward Dog, Warrior I & II, Child\'s Pose, Tree Pose, Pigeon Pose, Cobra.' },
      { icon: '🌿', title: 'Mindfulness',  text: 'Focus on your breath throughout. Try box breathing: inhale 4s, hold 4s, exhale 4s, hold 4s.' },
      { icon: '⏱️', title: 'Duration',     text: '20–60 min per session · 3–7 days per week.' },
    ],
    prompt: 'Create a yoga workout plan for me'
  },
  'Stretching': {
    icon: '🤸',
    subtitle: 'Increase range of motion, prevent injuries, and accelerate muscle recovery.',
    rows: [
      { icon: '🎯', title: 'Goal',         text: 'Reduce muscle tightness, improve joint mobility, and prevent injuries from exercise.' },
      { icon: '📋', title: 'Sample Routine',text: 'Hold each stretch 30–60 sec: Hamstring, Hip Flexor, Quad, Shoulder Cross, Chest Opener, Spinal Twist.' },
      { icon: '⚡', title: 'Key Types',    text: 'Dynamic stretching (pre-workout) · Static stretching (post-workout) · PNF stretching (advanced).' },
      { icon: '💡', title: 'Pro Tip',      text: 'Never stretch cold muscles. Do 5 min of light cardio first to increase blood flow before static holds.' },
      { icon: '⏱️', title: 'Duration',     text: '10–20 min daily — especially after every workout session.' },
    ],
    prompt: 'Give me a stretching and mobility routine'
  },
  'Home Workout': {
    icon: '🏠',
    subtitle: 'No gym? No problem. Achieve real results with zero equipment from your living room.',
    rows: [
      { icon: '🎯', title: 'Goal',         text: 'Full-body strength and fitness using only your bodyweight — anywhere, anytime.' },
      { icon: '📋', title: 'Sample Plan',  text: 'Circuit: 20 Push-Ups → 30 Squats → 15 Dips (chair) → 40 Jumping Jacks → 30 sec Plank. Repeat 3×.' },
      { icon: '⚡', title: 'Key Exercises',text: 'Push-Ups, Squats, Lunges, Plank, Burpees, Mountain Climbers, Glute Bridges, Pike Push-Ups.' },
      { icon: '🛋️', title: 'Equipment',   text: 'Optional extras: resistance bands, a chair for dips, water bottles as light dumbbells.' },
      { icon: '⏱️', title: 'Duration',     text: '20–40 min per session · 4–5 days per week.' },
    ],
    prompt: 'Give me a home workout plan with no equipment'
  },

  // ── Fitness Goals ──
  'Weight Loss': {
    icon: '⚖️',
    subtitle: 'Science-backed fat loss through smart calorie management, cardio, and strength training.',
    rows: [
      { icon: '🔬', title: 'Science',      text: 'A calorie deficit of 300–500 kcal/day leads to ~0.5 kg fat loss per week — sustainable and healthy.' },
      { icon: '📋', title: 'Weekly Plan',  text: '3× Cardio (30–45 min) + 2× Strength Training + 1× HIIT + 1× Active Rest (walk, yoga).' },
      { icon: '🥗', title: 'Nutrition',    text: 'Focus on high-protein, high-fibre foods. Cut sugary drinks and processed snacks. Eat more vegetables.' },
      { icon: '📊', title: 'Track This',   text: 'Weigh yourself weekly (same time, same conditions). Progress photos every 2 weeks are more reliable.' },
      { icon: '💡', title: 'Key Tip',      text: 'Do NOT skip strength training — muscle mass raises your resting metabolic rate and accelerates fat loss.' },
    ],
    prompt: 'Create a weight loss fitness and nutrition plan for me'
  },
  'Muscle Gain': {
    icon: '💪',
    subtitle: 'Build lean muscle mass through progressive overload and strategic nutrition.',
    rows: [
      { icon: '🔬', title: 'Science',      text: 'Muscle growth (hypertrophy) requires progressive overload — consistently increasing weight or reps over time.' },
      { icon: '📋', title: 'Weekly Plan',  text: 'Push Day → Pull Day → Leg Day → Rest → Upper Body → Lower Body → Rest. Each muscle hit 2× per week.' },
      { icon: '🍗', title: 'Nutrition',    text: 'Eat at a slight calorie surplus (+200–300 kcal). Hit 2 g of protein per kg bodyweight daily.' },
      { icon: '😴', title: 'Recovery',     text: 'Muscles grow during rest — not during the workout. Aim for 7–9 hours of sleep every night.' },
      { icon: '💡', title: 'Key Tip',      text: 'Track your lifts in a notebook or app. If you lifted the same weight for 3 weeks, it\'s time to go heavier.' },
    ],
    prompt: 'Create a muscle gain training and nutrition plan for me'
  },
  'Endurance': {
    icon: '🏅',
    subtitle: 'Train your body to go longer, harder, and faster — built for athletes and everyday heroes.',
    rows: [
      { icon: '🔬', title: 'Science',      text: 'Endurance is built by training your aerobic system — improving VO2 max, lactate threshold, and mitochondrial density.' },
      { icon: '📋', title: 'Weekly Plan',  text: '2× Easy Runs + 1× Tempo Run + 1× Long Run + 1× Cross-Training (cycling/swimming) + 1× Rest.' },
      { icon: '💧', title: 'Nutrition',    text: 'Carbohydrates are your main fuel. Eat complex carbs (oats, rice, sweet potato) and stay well hydrated.' },
      { icon: '📈', title: 'Progression',  text: 'Follow the 10% rule — increase weekly mileage or duration by no more than 10% each week to avoid injury.' },
      { icon: '💡', title: 'Key Tip',      text: '80% of your training should feel easy. Most athletes overtrain at moderate intensity — go easier, go longer.' },
    ],
    prompt: 'Create an endurance and stamina building plan for me'
  },
  'Flexibility': {
    icon: '🤸',
    subtitle: 'Move better, feel better — unlock full range of motion and say goodbye to stiffness.',
    rows: [
      { icon: '🔬', title: 'Science',      text: 'Flexibility improves by holding stretches 30–60 sec and consistently repeating them over weeks.' },
      { icon: '📋', title: 'Weekly Plan',  text: 'Daily: 10 min morning mobility · Post-workout: 15 min static stretching · Weekly: 1× full yoga session.' },
      { icon: '🧘', title: 'Best Methods', text: 'Yoga, Pilates, static stretching, dynamic warm-up routines, foam rolling, and PNF techniques.' },
      { icon: '📊', title: 'Track This',   text: 'Test your touch-to-toe reach, hip mobility, and shoulder rotation monthly to see real improvement.' },
      { icon: '💡', title: 'Key Tip',      text: 'Consistency beats intensity. 10 minutes of daily stretching outperforms 1 hour once a week.' },
    ],
    prompt: 'Create a flexibility and mobility improvement plan for me'
  },
  'Healthy Lifestyle': {
    icon: '🌿',
    subtitle: 'A balanced approach to fitness, nutrition, sleep, and mental wellbeing for lifelong health.',
    rows: [
      { icon: '🏃', title: 'Movement',     text: 'Aim for 150 min of moderate exercise per week. Mix cardio, strength, and flexibility training.' },
      { icon: '🥗', title: 'Nutrition',    text: 'Eat whole foods, cook at home more often, fill half your plate with vegetables at every meal.' },
      { icon: '😴', title: 'Sleep',        text: '7–9 hours of quality sleep is non-negotiable. Poor sleep sabotages every other health effort.' },
      { icon: '🧘', title: 'Mental Health',text: 'Practise stress management: 5 min daily meditation, journalling, or even just a walk in nature.' },
      { icon: '💡', title: 'Key Tip',      text: 'Don\'t aim for perfection — aim for consistency. Small daily habits compound into dramatic results over time.' },
    ],
    prompt: 'Create a healthy lifestyle plan covering fitness, nutrition, and wellness for me'
  },
};

// ── Modal Logic ──────────────────────────────────────────────
const modal        = document.getElementById('info-modal');
const modalClose   = document.getElementById('modal-close');
const modalIcon    = document.getElementById('modal-icon');
const modalTitle   = document.getElementById('modal-title');
const modalSubtitle= document.getElementById('modal-subtitle');
const modalBody    = document.getElementById('modal-body');
const modalAskBtn  = document.getElementById('modal-ask-btn');

function openModal(key) {
  const data = cardInfo[key];
  if (!data) return;

  modalIcon.textContent    = data.icon;
  modalTitle.textContent   = key;
  modalSubtitle.textContent= data.subtitle;
  modalBody.innerHTML = data.rows.map(r => `
    <div class="modal-row">
      <div class="modal-row-icon">${r.icon}</div>
      <div class="modal-row-text">
        <strong>${r.title}</strong>
        <span>${r.text}</span>
      </div>
    </div>`).join('');

  // Wire Ask AI button — inject the prompt without any scrolling
  modalAskBtn.onclick = () => {
    closeModal();
    tryInjectPrompt(data.prompt, 10);
    showToast(`💬 Asking AI: "${data.prompt}"`, 'success');
  };

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ── Workout Card Click — open modal only, NO scrolling/sendPrompt ──
document.querySelectorAll('.workout-card').forEach(card => {
  card.addEventListener('click', () => openModal(card.getAttribute('data-category')));
});

// ── Goal Card Click — open modal only, NO scrolling/sendPrompt ──
document.querySelectorAll('.goal-card').forEach(card => {
  card.addEventListener('click', () => openModal(card.getAttribute('data-goal')));
});

// ── Contact Form ─────────────────────────────────────────────
function handleContactForm(e) {
  e.preventDefault();
  showToast('✅ Message sent! We\'ll get back to you soon.', 'success');
  e.target.reset();
}

// Expose globally
window.handleContactForm = handleContactForm;

// ── Smooth scroll for nav/hero anchor links only ─────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 72;
      const top = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ── Welcome Toast ─────────────────────────────────────────────
setTimeout(() => {
  showToast('👋 Welcome to Fitness AI! Chat with your AI coach now.', 'success');
}, 1600);

// ── Initial render ───────────────────────────────────────────
renderChallenge(currentChallengeIndex);
