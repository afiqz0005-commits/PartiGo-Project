/* Optional external Stripe Checkout URL (leave empty to use local Stripe test simulation) */
const STRIPE_CHECKOUT_URL = "";

// Default seed job listings for initial localStorage population
const DEFAULT_JOBS = [
  {
    id: "job-1",
    title: "Food Delivery – Campus Loop",
    org: "Kopi Kampus",
    createdByEmail: "employer@partigo.example",
    category: "Food Delivery",
    badge: "Verified Employer",
    rate: 10.0,
    unit: "/hr",
    slotsNeeded: 2,
    location: "UTeM Main Campus",
    closing: "2026-12-20",
    operatingTime: "11:30 AM - 2:30 PM",
    approvalStatus: "Approved",
    rejectReason: "",
    desc: "Deliver pre-ordered student meals between FTMK, Library, and Satria residential blocks during lunch peak hours."
  },
  {
    id: "job-2",
    title: "Library Runner",
    org: "UTeM Library",
    createdByEmail: "employer@partigo.example",
    category: "Campus Errands",
    badge: "Verified Employer",
    rate: 9.0,
    unit: "/hr",
    slotsNeeded: 1,
    location: "UTeM Main Campus",
    closing: "2026-12-18",
    operatingTime: "2:00 PM - 5:00 PM",
    approvalStatus: "Approved",
    rejectReason: "",
    desc: "Help organise bookshelves and deliver reserved academic books between campus counters during afternoon slots."
  },
  {
    id: "job-3",
    title: "Campus Parcel Delivery",
    org: "Aiman Hakim",
    createdByEmail: "aiman@student.utem.edu.my",
    category: "Campus Errands",
    badge: "Peer Student",
    rate: 8.0,
    unit: "/task",
    slotsNeeded: 2,
    location: "Kolej Kediaman Satria",
    closing: "2026-12-16",
    operatingTime: "",
    approvalStatus: "Approved",
    rejectReason: "",
    desc: "Collect small parcels from the main drop-off hub and deliver them to students at the residential lobby."
  },
  {
    id: "job-4",
    title: "Weekend Café Crew",
    org: "Kopi Kampus",
    createdByEmail: "employer@partigo.example",
    category: "F&B Part-Time",
    badge: "Verified Employer",
    rate: 11.0,
    unit: "/hr",
    slotsNeeded: 2,
    location: "Durian Tunggal Town",
    closing: "2026-12-22",
    operatingTime: "10:00 AM - 6:00 PM",
    approvalStatus: "Approved",
    rejectReason: "",
    desc: "Assist with counter service, drink preparation, and table clearing during busy weekend shifts."
  },
  {
    id: "job-5",
    title: "Event Registration Assistant",
    org: "UTeM Student Council",
    createdByEmail: "council@utem.edu.my",
    category: "Event Helper",
    badge: "Verified Employer",
    rate: 15.0,
    unit: "/hr",
    slotsNeeded: 3,
    location: "UTeM Main Campus",
    closing: "2026-12-25",
    operatingTime: "8:00 AM - 1:00 PM",
    approvalStatus: "Approved",
    rejectReason: "",
    desc: "Welcome participants, verify QR attendance, and distribute event kits at Dewan Canselor."
  },
  {
    id: "job-6",
    title: "Mini Mart Cashier & Restock",
    org: "Kedai Runcit DT",
    createdByEmail: "employer@partigo.example",
    category: "Retail Assistant",
    badge: "Verified Employer",
    rate: 10.5,
    unit: "/hr",
    slotsNeeded: 1,
    location: "Durian Tunggal Town",
    closing: "2026-12-27",
    operatingTime: "6:00 PM - 10:30 PM",
    approvalStatus: "Approved",
    rejectReason: "",
    desc: "Operate POS cashier counter and restock beverages and snacks for evening shifts."
  },
  {
    id: "job-7",
    title: "Campus Catering Helper",
    org: "Selera Kampus Catering",
    createdByEmail: "employer@partigo.example",
    category: "F&B Part-Time",
    badge: "Verified Employer",
    rate: 75.0,
    unit: "/day",
    slotsNeeded: 2,
    location: "UTeM Main Campus",
    closing: "2026-12-21",
    operatingTime: "8:30 AM - 4:30 PM",
    approvalStatus: "Approved",
    rejectReason: "",
    desc: "Set up buffet trays, refill food stations, and pack takeaway meals for a full-day seminar."
  },
  {
    id: "job-8",
    title: "Exam Hall Invigilator Assistant",
    org: "Academic Support Unit",
    createdByEmail: "admin@partigo.my",
    category: "Event Helper",
    badge: "Verified Employer",
    rate: 12.0,
    unit: "/hr",
    slotsNeeded: 2,
    location: "UTeM Main Campus",
    closing: "2026-12-19",
    operatingTime: "8:00 AM - 12:00 PM",
    approvalStatus: "Approved",
    rejectReason: "",
    desc: "Assist with seating arrangement, stationery checks, and quiet corridor monitoring during morning exams."
  },
  {
    id: "job-9",
    title: "Flyer & Poster Distribution",
    org: "Perniagaan Maju DT",
    createdByEmail: "employer@partigo.example",
    category: "Retail Assistant",
    badge: "Verified Employer",
    rate: 60.0,
    unit: "/day",
    slotsNeeded: 2,
    location: "Durian Tunggal Town",
    closing: "2026-12-23",
    operatingTime: "",
    approvalStatus: "Approved",
    rejectReason: "",
    desc: "Distribute promotional flyers and put up event notices around Durian Tunggal shops and notice boards at your own pace."
  },
  {
    id: "job-10",
    title: "Study Notes Proofreader & Formatter",
    org: "Farah Nabila",
    createdByEmail: "farah@student.utem.edu.my",
    category: "Campus Errands",
    badge: "Peer Student",
    rate: 25.0,
    unit: "/task",
    slotsNeeded: 1,
    location: "Kolej Kediaman Satria",
    closing: "2026-12-17",
    operatingTime: "",
    approvalStatus: "Approved",
    rejectReason: "",
    desc: "Clean up lecture notes, fix headings and tables in a document, and export a neat PDF before the deadline."
  },
  {
    id: "job-11",
    title: "Night Market Stall Helper",
    org: "Gerai Pak Mat",
    createdByEmail: "employer@partigo.example",
    category: "Food Delivery",
    badge: "Verified Employer",
    rate: 65.0,
    unit: "/day",
    slotsNeeded: 1,
    location: "Durian Tunggal Town",
    closing: "2026-12-26",
    operatingTime: "5:00 PM - 10:00 PM",
    approvalStatus: "Approved",
    rejectReason: "",
    desc: "Help pack grilled snacks and drinks, manage customer queue, and tidy up the stall after closing."
  },
  {
    id: "job-12",
    title: "Lab Equipment Inventory Check",
    org: "FTMK Technical Lab",
    createdByEmail: "employer@partigo.example",
    category: "Campus Errands",
    badge: "Verified Employer",
    rate: 11.5,
    unit: "/hr",
    slotsNeeded: 1,
    location: "UTeM Main Campus",
    closing: "2026-12-24",
    operatingTime: "",
    approvalStatus: "Approved",
    rejectReason: "",
    desc: "Scan cables, adapters, and lab peripherals against the checklist and report missing or faulty items."
  }
];

// Default administrator account seeded into registered users
const DEFAULT_ADMIN_USER = {
  name: "System Admin",
  email: "admin@partigo.my",
  password: "admin123",
  phone: "+60 12 000 0000",
  role: "admin",
  avatarColor: "#0a1f44",
  location: "UTeM Main Campus",
  skills: "Moderation, System Monitor",
  bio: "PartiGo platform administrator console."
};

// Color palette for initial-letter avatars
const AVATAR_COLORS = [
  "#1a66ff",
  "#0f766e",
  "#7c3aed",
  "#db2777",
  "#ea580c",
  "#0284c7",
  "#15803d",
  "#b45309",
  "#4f46e5"
];

// Bilingual EN / BM dictionary for [data-i18n] elements
const TRANSLATIONS = {
  en: {
    nav_home: "Home",
    nav_jobs: "Find Jobs",
    nav_apps: "My Applications",
    nav_post: "Post a Task",
    nav_profile: "Profile",
    nav_admin: "Admin",
    nav_about: "About",
    btn_login: "Log In",
    btn_register: "Register",
    hero_badge: "Made for the Durian Tunggal community",
    hero_title: "Find Work, Earn More, Anytime in Durian Tunggal",
    hero_desc: "A little time. A new opportunity. Find flexible gigs as a student, or connect your local business with dependable campus talent.",
    hero_cta_find: "→ Find Gigs",
    hero_cta_post: "+ Post a Job",
    hero_note: "Local opportunities. Verified people. Real connections."
  },
  bm: {
    nav_home: "Utama",
    nav_jobs: "Cari Kerja",
    nav_apps: "Permohonan Saya",
    nav_post: "Iklan Tugasan",
    nav_profile: "Profil",
    nav_admin: "Admin",
    nav_about: "Tentang",
    btn_login: "Log Masuk",
    btn_register: "Daftar",
    hero_badge: "Dibina khas untuk komuniti Durian Tunggal",
    hero_title: "Cari Kerja, Tambah Pendapatan, Bila-bila Masa di Durian Tunggal",
    hero_desc: "Masa terluang, peluang baharu. Cari kerja sambilan fleksibel sebagai pelajar, atau hubungkan perniagaan anda dengan bakat kampus.",
    hero_cta_find: "→ Cari Kerja",
    hero_cta_post: "+ Iklan Kerja",
    hero_note: "Peluang setempat. Komuniti disahkan. Hubungan sebenar."
  }
};

// Escapes plain text before injecting into HTML strings
function escapeHtml(text) {
  return String(text || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Reads and normalizes job listings from localStorage
function getJobs() {
  const saved = localStorage.getItem("partigo_jobs");
  if (!saved) {
    localStorage.setItem("partigo_jobs", JSON.stringify(DEFAULT_JOBS));
    return DEFAULT_JOBS;
  }
  return JSON.parse(saved).map(job => ({
    ...job,
    slotsNeeded: Math.max(1, Number(job.slotsNeeded) || 1),
    operatingTime: job.operatingTime || "",
    approvalStatus: job.approvalStatus || "Approved",
    rejectReason: job.rejectReason || ""
  }));
}

// Saves job listings to localStorage
function saveJobs(jobs) {
  localStorage.setItem("partigo_jobs", JSON.stringify(jobs));
}

// Reads and normalizes applications from localStorage
function getApplications() {
  return JSON.parse(localStorage.getItem("partigo_applications") || "[]").map(app => ({
    ...app,
    rejectNote: app.rejectNote || "",
    workStatus: app.workStatus || "In Progress",
    studentCompleted: Boolean(app.studentCompleted || app.workStatus === "Completed"),
    employerCompleted: Boolean(app.employerCompleted),
    archivedToHistory: Boolean(app.archivedToHistory),
    proofImage: app.proofImage || "",
    proofNote: app.proofNote || "",
    completedAt: app.completedAt || "",
    paymentStatus: app.paymentStatus || "Unpaid",
    paymentAmount: app.paymentAmount || 0,
    stripeTxId: app.stripeTxId || "",
    paidAt: app.paidAt || ""
  }));
}

// Saves applications to localStorage
function saveApplications(apps) {
  localStorage.setItem("partigo_applications", JSON.stringify(apps));
}

/* Slot & Find Jobs Visibility Helpers (Does NOT delete job records from storage) */
function getAcceptedCountForJob(jobId, appsList = null) {
  const apps = appsList || getApplications();
  return apps.filter(a => a.jobId === jobId && a.status === "Accepted").length;
}

// Checks whether a job has reached its required accepted slots
function isJobSlotsFull(job, appsList = null) {
  if (!job) return false;
  const needed = Math.max(1, Number(job.slotsNeeded) || 1);
  return getAcceptedCountForJob(job.id, appsList) >= needed;
}

// Calculates remaining open slots for a job
function getRemainingSlots(job, appsList = null) {
  const needed = Math.max(1, Number(job.slotsNeeded) || 1);
  const accepted = getAcceptedCountForJob(job.id, appsList);
  return Math.max(0, needed - accepted);
}

/* Only hides/filters out from Find Jobs & Featured Jobs when expired or slots full */
function getActiveLiveJobs() {
  const apps = getApplications();
  return getJobs().filter(
    job =>
      (job.approvalStatus || "Approved") === "Approved" &&
      !isJobExpired(job) &&
      !isJobSlotsFull(job, apps)
  );
}

/* Moves to Profile History once both student & employer mark completed (and paid if accepted) */
function syncCompletedApplicationsToHistory(appsList = null) {
  const apps = appsList || getApplications();
  let changed = false;

  const nextApps = apps.map(app => {
    if (
      !app.archivedToHistory &&
      app.status === "Accepted" &&
      app.studentCompleted &&
      app.employerCompleted &&
      app.paymentStatus === "Paid"
    ) {
      changed = true;
      return {
        ...app,
        workStatus: "Completed",
        archivedToHistory: true
      };
    }
    return app;
  });

  if (changed) {
    saveApplications(nextApps);
  }
  return nextApps;
}

// Returns registered users and ensures default admin exists
function getRegisteredUsers() {
  let users = JSON.parse(localStorage.getItem("partigo_registered_users") || "[]");
  if (!users.some(u => u.email === DEFAULT_ADMIN_USER.email)) {
    users = [DEFAULT_ADMIN_USER, ...users];
    localStorage.setItem("partigo_registered_users", JSON.stringify(users));
  }
  return users;
}

// Saves registered users array
function saveRegisteredUsers(users) {
  localStorage.setItem("partigo_registered_users", JSON.stringify(users));
}

// Reads current logged-in session and assigns an avatar color if missing
function getCurrentUser() {
  const user = JSON.parse(localStorage.getItem("partigo_user") || "null");
  if (!user) return null;

  if (!user.avatarColor) {
    user.avatarColor = getRandomAvatarColor();
    syncUserRecord(user);
  }
  return user;
}

// Updates both active session and matching registered user record
function syncUserRecord(updatedUser) {
  localStorage.setItem("partigo_user", JSON.stringify(updatedUser));
  const users = getRegisteredUsers().map(u => (u.email === updatedUser.email ? { ...u, ...updatedUser } : u));
  saveRegisteredUsers(users);
}

// Shows a temporary toast message
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3200);
}

// Formats YYYY-MM-DD into Malaysia locale display date
function formatDate(dateStr) {
  if (!dateStr) return "Open";
  const d = new Date(dateStr);
  return isNaN(d) ? dateStr : d.toLocaleDateString("en-MY", { day: "numeric", month: "short", year: "numeric" });
}

/* Time Formatting Helpers (Optional Shift Time) */
function formatTime12Hour(time24) {
  if (!time24 || !time24.includes(":")) return "";
  const [hStr, mStr] = time24.split(":");
  let hours = Number(hStr);
  const minutes = String(Number(mStr)).padStart(2, "0");
  if (isNaN(hours)) return time24;
  const suffix = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;
  return `${hours}:${minutes} ${suffix}`;
}

// Builds a readable shift time label from start/end inputs
function buildOperatingTimeLabel(startVal, endVal) {
  const startFormatted = formatTime12Hour(startVal);
  const endFormatted = formatTime12Hour(endVal);
  if (startFormatted && endFormatted) return `${startFormatted} - ${endFormatted}`;
  if (startFormatted) return `Starts ${startFormatted}`;
  if (endFormatted) return `Until ${endFormatted}`;
  return "";
}

/* Avatar Helper */
function getRandomAvatarColor() {
  return AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)];
}

// Extracts uppercase initial for fallback avatar
function getInitialLetter(name) {
  if (!name || !name.trim()) return "U";
  return name.trim().charAt(0).toUpperCase();
}

// Renders either photo avatar or colored initial badge
function renderAvatarHtml(user, sizePx = 34, fontSize = "0.9rem") {
  const bg = user.avatarColor || "#1a66ff";
  const initial = getInitialLetter(user.name);
  if (user.avatarImage) {
    return `<img src="${user.avatarImage}" alt="${escapeHtml(user.name)}" style="width: ${sizePx}px; height: ${sizePx}px; border-radius: 50%; object-fit: cover; border: 2px solid #bfdbfe;" />`;
  }
  return `<span style="width: ${sizePx}px; height: ${sizePx}px; border-radius: 50%; background: ${bg}; color: #ffffff; display: inline-grid; place-items: center; font-weight: 800; font-size: ${fontSize}; flex-shrink: 0;">${initial}</span>`;
}

/* Date Logic & Remaining Time Helpers */
function getTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// Converts closing date string into end-of-day Date object
function parseClosingEndOfDay(dateStr) {
  if (!dateStr) return null;
  const parts = dateStr.split("-");
  if (parts.length !== 3) {
    const parsed = new Date(dateStr);
    return isNaN(parsed) ? null : parsed;
  }
  const year = Number(parts[0]);
  const month = Number(parts[1]) - 1;
  const day = Number(parts[2]);
  return new Date(year, month, day, 23, 59, 59, 999);
}

// Computes day delta between today and closing date
function getDaysDifferenceFromToday(dateStr) {
  if (!dateStr) return null;
  const parts = dateStr.split("-");
  if (parts.length !== 3) return null;

  const targetMidnight = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]), 0, 0, 0, 0);
  const now = new Date();
  const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0);

  return Math.round((targetMidnight.getTime() - todayMidnight.getTime()) / (1000 * 60 * 60 * 24));
}

// Validates that closing date is today or in the future
function isValidClosingDate(dateStr) {
  if (!dateStr || dateStr < getTodayDateString()) return false;
  const deadline = parseClosingEndOfDay(dateStr);
  return Boolean(deadline && !isNaN(deadline) && deadline.getTime() >= Date.now());
}

// Checks whether a job deadline has passed
function isJobExpired(job) {
  if (!job || !job.closing) return false;
  const deadline = parseClosingEndOfDay(job.closing);
  if (!deadline || isNaN(deadline)) return false;
  return deadline.getTime() <= Date.now();
}

// Formats remaining days/hours/minutes until closing
function formatRemainingTime(dateStr) {
  const deadline = parseClosingEndOfDay(dateStr);
  if (!deadline || isNaN(deadline)) return "Open";

  const diffMs = deadline.getTime() - Date.now();
  if (diffMs <= 0) return "Expired";

  const totalMinutes = Math.floor(diffMs / (1000 * 60));
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;

  if (days > 0) {
    const dayLabel = days === 1 ? "day" : "days";
    const hourLabel = hours === 1 ? "hour" : "hours";
    return `${days} ${dayLabel} and ${hours} ${hourLabel} left`;
  }

  if (hours > 0) {
    const hourLabel = hours === 1 ? "hour" : "hours";
    const minLabel = minutes === 1 ? "minute" : "minutes";
    return `${hours} ${hourLabel} and ${minutes} ${minLabel} left`;
  }

  const minLabel = minutes === 1 ? "minute" : "minutes";
  return `${Math.max(minutes, 1)} ${minLabel} left`;
}

/* Auth Guard Helpers (Prevents Back-button access after Logout) */
function isAuthRequiredPage() {
  const path = window.location.pathname.toLowerCase();
  return (
    path.endsWith("/admin.php") ||
    path.endsWith("admin.php") ||
    path.endsWith("/profile.php") ||
    path.endsWith("profile.php") ||
    path.endsWith("/applications.php") ||
    path.endsWith("applications.php") ||
    path.endsWith("/post-job.php") ||
    path.endsWith("post-job.php")
  );
}

// Redirects unauthorized users to login.php
function enforceAuthGuard() { 
  const user = getCurrentUser();
  const path = window.location.pathname.toLowerCase();
  const isAdminPage = path.endsWith("/admin.php") || path.endsWith("admin.php");
  const isProfilePage = path.endsWith("/profile.php") || path.endsWith("profile.php");
  const isAppsPage = path.endsWith("/applications.php") || path.endsWith("applications.php");
  const isPostPage = path.endsWith("/post-job.php") || path.endsWith("post-job.php");

  if (isAdminPage && (!user || user.role !== "admin")) {
    window.location.replace("login.php");
    return;
  }

  if (isProfilePage && !user) {
    window.location.replace("login.php");
    return;
  }

  if (!user && (isAppsPage || isPostPage)) {
    window.location.replace("login.php");
    return;
  }
}

// Re-renders auth-dependent UI and views
function refreshAuthStateUI() {
  initNavbarAuth();
  initLanguage();
  enforceAuthGuard();
  renderFeaturedJobs();
  renderJobsBoard();
  renderApplicationsPage();
  renderAdminPage();
  initProfilePage();
}

/* Language Switcher */
function applyLanguage(lang) {
  localStorage.setItem("partigo_lang", lang);
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  const btn = document.getElementById("lang-toggle");
  if (btn) btn.textContent = lang === "en" ? "BM | EN" : "EN | BM";
}

// Initializes saved language and toggle button listener
function initLanguage() {
  const currentLang = localStorage.getItem("partigo_lang") || "en";
  applyLanguage(currentLang);
  const btn = document.getElementById("lang-toggle");
  if (btn) {
    btn.onclick = () => {
      const next = (localStorage.getItem("partigo_lang") || "en") === "en" ? "bm" : "en";
      applyLanguage(next);
      showToast(next === "bm" ? "Bahasa ditukar ke Bahasa Melayu" : "Language switched to English");
    };
  }
}

/* Auth State & Role Navigation */
function initNavbarAuth() {
  const user = getCurrentUser();
  const navArea = document.getElementById("nav-auth-area");
  const navMenu = document.querySelector(".nav-menu");
  const isAdmin = Boolean(user && user.role === "admin");

  // Inject or toggle Admin nav link based on role
  if (navMenu) {
    let adminLink = navMenu.querySelector('a[href="admin.php"]');
    if (isAdmin && !adminLink) {
      adminLink = document.createElement("a");
      adminLink.href = "admin.php";
      adminLink.setAttribute("data-i18n", "nav_admin");
      adminLink.textContent = "Admin";
      if (window.location.pathname.endsWith("admin.php")) {
        adminLink.classList.add("active");
      }
      navMenu.appendChild(adminLink);
    }

    if (adminLink) {
      adminLink.style.display = isAdmin ? "inline-flex" : "none";
    }
  }

  // Hide student/employer-only links for admins
  [
    '.nav-menu a[href="applications.php"]',
    '.nav-menu a[href="post-job.php"]',
    '.nav-menu a[href="#how-it-works"]'
  ].forEach(selector => {
    document.querySelectorAll(selector).forEach(link => {
      link.style.display = isAdmin ? "none" : "inline-flex";
    });
  });

  // Hide non-nav post-job CTAs for admins
  document.querySelectorAll('a[href="post-job.php"]').forEach(el => {
    if (!el.closest(".nav-menu")) {
      el.style.display = isAdmin ? "none" : "";
    }
  });

  // Render logged-in avatar + logout or guest login/register buttons
  if (navArea) {
    if (user) {
      navArea.innerHTML = `
        <button type="button" class="lang-btn" id="lang-toggle">BM | EN</button>
        <a href="profile.php" style="display: inline-flex; align-items: center; gap: 8px; text-decoration: none; color: var(--navy); font-size: 0.88rem; font-weight: 700;" title="Open Profile">
          ${renderAvatarHtml(user, 34, "0.92rem")}
          <span>${escapeHtml(user.name.split(" ")[0])}</span>
        </a>
        <button type="button" class="btn btn-outline" id="logout-btn">Log Out</button>
      `;
      document.getElementById("logout-btn").addEventListener("click", () => {
        localStorage.removeItem("partigo_user");
        showToast("Logged out successfully");
        const target = isAuthRequiredPage() ? "login.php" : "index.php";
        setTimeout(() => window.location.replace(target), 350);
      });
    } else {
      navArea.innerHTML = `
        <button type="button" class="lang-btn" id="lang-toggle">BM | EN</button>
        <a href="login.php" class="btn btn-outline" data-i18n="btn_login">Log In</a>
        <a href="register.php" class="btn btn-primary" data-i18n="btn_register">Register</a>
      `;
    }
  }
}

/* Job Details Modal & Apply */
let activeModalJob = null;
let activeModalMode = "job";
let modalListenersAttached = false;

// Ensures #job-modal and its moderation container exist in the DOM
function ensureJobModalExists() {
  if (!document.getElementById("job-modal")) {
    const modalWrapper = document.createElement("div");
    modalWrapper.className = "modal-backdrop";
    modalWrapper.id = "job-modal";
    modalWrapper.innerHTML = `
      <div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div class="modal-header">
          <div>
            <h2 id="modal-title">Job Title</h2>
            <div class="job-org" id="modal-org">Organization</div>
          </div>
          <button type="button" class="modal-close" id="modal-close" aria-label="Close modal">&times;</button>
        </div>
        <div id="modal-badge-wrap"></div>
        <div class="rate-box" id="modal-rate">RM 0.00 /hr</div>
        <p class="job-desc" id="modal-desc"></p>
        <div class="modal-meta" id="modal-meta"></div>
        <div id="admin-modal-moderation" class="modal-moderation"></div>
        <div class="modal-footer">
          <button type="button" class="btn btn-outline" id="modal-cancel">Close</button>
          <button type="button" class="btn btn-primary" id="modal-apply-btn">Apply Now</button>
        </div>
      </div>
    `;
    document.body.appendChild(modalWrapper);
  }

  const modalBox = document.querySelector("#job-modal .modal-box");
  if (modalBox && !document.getElementById("admin-modal-moderation")) {
    const extraDiv = document.createElement("div");
    extraDiv.id = "admin-modal-moderation";
    extraDiv.className = "modal-moderation";

    const footer = modalBox.querySelector(".modal-footer");
    if (footer) {
      modalBox.insertBefore(extraDiv, footer);
    } else {
      modalBox.appendChild(extraDiv);
    }
  }

  initModalEvents();
}

// Closes #job-modal and resets active modal state
function closeJobModal() {
  const modal = document.getElementById("job-modal");
  if (!modal) return;
  modal.classList.remove("open");
  activeModalJob = null;
  activeModalMode = "job";

  const extraDiv = document.getElementById("admin-modal-moderation");
  if (extraDiv) {
    extraDiv.style.display = "none";
    extraDiv.innerHTML = "";
  }
}

// Opens job details modal for applicants/guests
function openJobModal(jobId) {
  const job = getActiveLiveJobs().find(j => j.id === jobId);
  if (!job) {
    showToast("This job is no longer active in Find Jobs (slots full or expired).");
    return;
  }

  ensureJobModalExists();
  activeModalJob = job;
  activeModalMode = "job";

  const modal = document.getElementById("job-modal");
  if (!modal) return;

  const extraDiv = document.getElementById("admin-modal-moderation");
  if (extraDiv) {
    extraDiv.style.display = "none";
    extraDiv.innerHTML = "";
  }

  const remainingText = formatRemainingTime(job.closing);
  const timeText = job.operatingTime ? escapeHtml(job.operatingTime) : "Flexible / Not specified";
  const slotsLeft = getRemainingSlots(job);
  const slotsNeeded = Math.max(1, Number(job.slotsNeeded) || 1);

  document.getElementById("modal-title").textContent = job.title;
  document.getElementById("modal-org").textContent = `${job.org} • ${job.category}`;
  document.getElementById("modal-badge-wrap").innerHTML =
    job.badge === "Verified Employer"
      ? `<span class="badge-verified">Verified Employer</span>`
      : `<span class="badge-peer">Peer Student</span>`;
  document.getElementById("modal-rate").textContent = `RM ${Number(job.rate).toFixed(2)} ${job.unit}`;
  document.getElementById("modal-desc").textContent = job.desc;
  document.getElementById("modal-meta").innerHTML = `
    <div><strong>Location:</strong> ${escapeHtml(job.location)}</div>
    <div><strong>Slots Available:</strong> ${slotsLeft} of ${slotsNeeded} left</div>
    <div><strong>Operating Time:</strong> ${timeText}</div>
    <div><strong>Closing Date:</strong> ${formatDate(job.closing)}</div>
    <div style="grid-column: 1 / -1;"><strong>Remaining Time:</strong> <span style="font-weight: 700; color: var(--primary-dark);">${remainingText}</span></div>
  `;

  const cancelBtn = document.getElementById("modal-cancel");
  if (cancelBtn) {
    cancelBtn.textContent = "Close";
    cancelBtn.className = "btn btn-outline";
    cancelBtn.style.display = "";
  }

  const user = getCurrentUser();
  const applyBtn = document.getElementById("modal-apply-btn");
  const isEmployerOrAdmin = Boolean(user && (user.role === "employer" || user.role === "admin"));
  const isOwner = Boolean(user && job.createdByEmail && job.createdByEmail === user.email);
  const alreadyApplied = user
    ? getApplications().some(a => a.jobId === job.id && a.applicantEmail === user.email)
    : false;

  if (applyBtn) {
    applyBtn.style.display = "";
    if (isOwner) {
      applyBtn.textContent = "Your Posted Gig";
      applyBtn.disabled = true;
    } else if (isEmployerOrAdmin) {
      applyBtn.textContent = user.role === "admin" ? "Admin Monitor Only" : "Employers Cannot Apply";
      applyBtn.disabled = true;
    } else if (alreadyApplied) {
      applyBtn.textContent = "Already Applied ✓";
      applyBtn.disabled = true;
    } else if (slotsLeft <= 0) {
      applyBtn.textContent = "Slots Full";
      applyBtn.disabled = true;
    } else {
      applyBtn.textContent = "Apply Now";
      applyBtn.disabled = false;
    }
  }

  modal.classList.add("open");
}

// Opens job moderation modal for admins
function openAdminJobModal(jobId) {
  const job = getJobs().find(j => j.id === jobId);
  if (!job) return;

  ensureJobModalExists();
  activeModalJob = job;
  activeModalMode = "admin";

  const modal = document.getElementById("job-modal");
  if (!modal) return;

  const status = job.approvalStatus || "Approved";
  const expired = isJobExpired(job);
  const remainingText = formatRemainingTime(job.closing);
  const timeText = job.operatingTime ? escapeHtml(job.operatingTime) : "Flexible / Not specified";
  const slotsNeeded = Math.max(1, Number(job.slotsNeeded) || 1);
  const acceptedCount = getAcceptedCountForJob(job.id);

  const statusBadge =
    status === "Approved"
      ? `<span class="badge-verified admin-badge-inline">Approved</span>`
      : status === "Rejected"
      ? `<span class="badge-pending admin-badge-rejected">Rejected</span>`
      : `<span class="badge-pending admin-badge-inline">Pending Approval</span>`;
  const expiredBadge = expired
    ? `<span class="badge-pending admin-badge-rejected">Expired</span>`
    : "";

  document.getElementById("modal-title").textContent = job.title;
  document.getElementById("modal-org").textContent = `${job.org} • ${job.category}`;
  document.getElementById("modal-badge-wrap").innerHTML = `
    <div class="admin-badge-row">
      <span class="${job.badge === "Verified Employer" ? "badge-verified" : "badge-peer"} admin-badge-inline">${escapeHtml(job.badge)}</span>
      ${statusBadge}
      ${expiredBadge}
    </div>
  `;
  document.getElementById("modal-rate").textContent = `RM ${Number(job.rate).toFixed(2)} ${job.unit}`;
  document.getElementById("modal-desc").textContent = job.desc;
  document.getElementById("modal-meta").innerHTML = `
    <div><strong>Location:</strong> ${escapeHtml(job.location)}</div>
    <div><strong>Slots:</strong> ${acceptedCount} / ${slotsNeeded} accepted</div>
    <div><strong>Operating Time:</strong> ${timeText}</div>
    <div><strong>Closing Date:</strong> ${formatDate(job.closing)}</div>
    <div><strong>Remaining Time:</strong> <span style="font-weight: 700; color: var(--primary-dark);">${remainingText}</span></div>
    <div><strong>Contact:</strong> ${escapeHtml(job.createdByEmail || "-")}</div>
  `;

  const extraDiv = document.getElementById("admin-modal-moderation");
  if (extraDiv) {
    extraDiv.style.display = "block";
    extraDiv.innerHTML =
      status === "Rejected"
        ? `
          <div style="background: var(--red-bg); border: 1px solid #fecaca; border-radius: 8px; padding: 10px 12px; font-size: 0.84rem; color: var(--red-text);">
            <strong>Admin Rejection Note:</strong> ${escapeHtml(job.rejectReason || "No reason recorded.")}
          </div>
        `
        : `
          <label for="admin-modal-reject-input" class="admin-reason-label">
            Rejection Note (Required if rejecting)
          </label>
          <input
            type="text"
            id="admin-modal-reject-input"
            class="form-control"
            value="${escapeHtml(job.rejectReason)}"
            placeholder="Enter reason if rejecting this listing..."
          />
        `;
  }

  const cancelBtn = document.getElementById("modal-cancel");
  if (cancelBtn) {
    cancelBtn.textContent = "Delete";
    cancelBtn.className = "btn btn-danger";
  }

  const applyBtn = document.getElementById("modal-apply-btn");
  if (applyBtn) {
    applyBtn.disabled = false;
    if (status !== "Approved") {
      applyBtn.style.display = "";
      applyBtn.textContent = "Approve";
    } else if (status !== "Rejected") {
      applyBtn.style.display = "";
      applyBtn.textContent = "Reject with Note";
    } else {
      applyBtn.style.display = "none";
    }
  }

  modal.classList.add("open");
}

// Submits a student application after role, slot, expiry, and duplicate checks
function applyForJob(jobId) {
  const user = getCurrentUser();
  if (!user) {
    showToast("Please log in or register an account to apply!");
    setTimeout(() => (window.location.href = "login.php"), 1100);
    return;
  }

  if (user.role === "employer" || user.role === "admin") {
    showToast("Only student accounts can apply for gigs.");
    return;
  }

  const job = getActiveLiveJobs().find(j => j.id === jobId);
  if (!job || isJobExpired(job) || isJobSlotsFull(job)) {
    showToast("This job is no longer available in Find Jobs (expired or slots filled).");
    renderJobsBoard();
    renderFeaturedJobs();
    return;
  }

  if (job.createdByEmail && job.createdByEmail === user.email) {
    showToast("You cannot apply for a job or task that you created yourself!");
    return;
  }

  const apps = getApplications();
  if (apps.some(a => a.jobId === jobId && a.applicantEmail === user.email)) {
    showToast("You have already applied for this gig!");
    return;
  }

  apps.unshift({
    id: "app-" + Date.now(),
    jobId: job.id,
    applicantEmail: user.email,
    applicantName: user.name,
    applicantPhone: user.phone || "Not provided",
    applicantRole: user.role || "student",
    title: job.title,
    org: job.org,
    location: job.location,
    rate: `RM ${Number(job.rate).toFixed(2)} ${job.unit}`,
    rateNumeric: Number(job.rate) || 0,
    appliedDate: new Date().toLocaleDateString("en-MY", { day: "numeric", month: "short", year: "numeric" }),
    status: "Pending Review",
    rejectNote: "",
    workStatus: "In Progress",
    studentCompleted: false,
    employerCompleted: false,
    archivedToHistory: false,
    proofImage: "",
    proofNote: "",
    completedAt: "",
    paymentStatus: "Unpaid",
    paymentAmount: 0,
    stripeTxId: "",
    paidAt: ""
  });

  saveApplications(apps);
  showToast(`Application submitted for "${job.title}"!`);

  closeJobModal();
  renderFeaturedJobs();
  renderJobsBoard();
}

// Attaches modal backdrop, close, delete, approve/reject, and apply events once
function initModalEvents() {
  const modal = document.getElementById("job-modal");
  if (!modal || modalListenersAttached) return;
  modalListenersAttached = true;

  modal.addEventListener("click", e => {
    if (e.target === modal) closeJobModal();
  });

  document.getElementById("modal-close")?.addEventListener("click", closeJobModal);

  document.getElementById("modal-cancel")?.addEventListener("click", () => {
    if (activeModalMode === "admin" && activeModalJob) {
      const targetId = activeModalJob.id;
      closeJobModal();
      deleteJobByAdmin(targetId);
      return;
    }
    closeJobModal();
  });

  document.getElementById("modal-apply-btn")?.addEventListener("click", () => {
    if (!activeModalJob) return;
    if (activeModalMode === "admin") {
      const currentStatus = activeModalJob.approvalStatus || "Approved";
      if (currentStatus !== "Approved") {
        const targetId = activeModalJob.id;
        setJobApprovalStatus(targetId, "Approved");
        openAdminJobModal(targetId);
      } else {
        const targetId = activeModalJob.id;
        setJobApprovalStatus(targetId, "Rejected", "admin-modal-reject-input");
        const updatedJob = getJobs().find(j => j.id === targetId);
        if (updatedJob && updatedJob.approvalStatus === "Rejected") {
          openAdminJobModal(targetId);
        }
      }
      return;
    }
    applyForJob(activeModalJob.id);
  });
}

/* Render Featured Jobs on Home (Active, Approved, Slot-Open Only) */
function renderFeaturedJobs() {
  const grid = document.getElementById("featured-jobs-grid");
  if (!grid) return;

  const liveJobs = getActiveLiveJobs();
  const jobs = liveJobs.slice(0, 4);
  const statCount = document.getElementById("stat-jobs-count");
  if (statCount) statCount.textContent = 122 + liveJobs.length;

  grid.innerHTML = jobs
    .map(job => {
      const remainingText = formatRemainingTime(job.closing);
      const slotsLeft = getRemainingSlots(job);
      const slotsNeeded = Math.max(1, Number(job.slotsNeeded) || 1);
      const timeRow = job.operatingTime ? `<div>Hours: ${escapeHtml(job.operatingTime)}</div>` : "";
      return `
      <article class="job-card">
        <div>
          <h3>${escapeHtml(job.title)}</h3>
          <div class="job-org">${escapeHtml(job.org)}</div>
          <span class="${job.badge === "Verified Employer" ? "badge-verified" : "badge-peer"}">${escapeHtml(job.badge)}</span>
          <div class="rate-box">RM ${Number(job.rate).toFixed(2)} ${escapeHtml(job.unit)}</div>
          <div class="job-meta">
            <div>Location: ${escapeHtml(job.location)}</div>
            <div>Slots Left: <strong>${slotsLeft} / ${slotsNeeded}</strong></div>
            ${timeRow}
            <div>Closes ${formatDate(job.closing)}</div>
            <div style="font-weight: 700; color: var(--primary-dark);">${remainingText}</div>
          </div>
        </div>
        <button type="button" class="btn btn-outline" onclick="openJobModal('${job.id}')">View Details</button>
      </article>
    `;
    })
    .join("");
}

/* Render Full Jobs Board + Filter */
function renderJobsBoard() {
  const grid = document.getElementById("jobs-board-grid");
  if (!grid) return;

  const locationVal = document.getElementById("filter-location")?.value || "all";
  const rateVal = document.getElementById("filter-rate")?.value || "all";
  const daysVal = document.getElementById("filter-days")?.value || "all";
  const searchVal = (document.getElementById("job-search-input")?.value || "").toLowerCase().trim();
  const sortVal = document.getElementById("job-sort-select")?.value || "latest";

  const checkedCats = Array.from(document.querySelectorAll("#filter-categories input:checked")).map(cb => cb.value);
  const user = getCurrentUser();
  const isEmployer = Boolean(user && user.role === "employer");
  const isAdmin = Boolean(user && user.role === "admin");
  const apps = getApplications();

  let filtered = getActiveLiveJobs().filter(job => {
    const matchLoc = locationVal === "all" || job.location === locationVal;
    const matchCat = checkedCats.length === 0 || checkedCats.includes(job.category);
    const matchSearch =
      !searchVal ||
      job.title.toLowerCase().includes(searchVal) ||
      job.org.toLowerCase().includes(searchVal) ||
      job.desc.toLowerCase().includes(searchVal) ||
      (job.operatingTime && job.operatingTime.toLowerCase().includes(searchVal));

    let matchRate = true;
    if (rateVal === "8-10") matchRate = job.rate >= 8 && job.rate <= 10;
    if (rateVal === "10-15") matchRate = job.rate > 10 && job.rate <= 15;
    if (rateVal === "15-plus") matchRate = job.rate > 15;

    let matchDays = true;
    if (daysVal !== "all") {
      const diffDays = getDaysDifferenceFromToday(job.closing);
      if (diffDays === null || diffDays < 0) {
        matchDays = false;
      } else if (daysVal === "today") {
        matchDays = diffDays === 0;
      } else {
        const maxDays = Number(daysVal);
        matchDays = diffDays <= maxDays;
      }
    }

    return matchLoc && matchCat && matchSearch && matchRate && matchDays;
  });

  if (sortVal === "rate-high") filtered.sort((a, b) => b.rate - a.rate);
  if (sortVal === "rate-low") filtered.sort((a, b) => a.rate - b.rate);

  const countLabel = document.getElementById("jobs-count-label");
  if (countLabel) countLabel.textContent = `Showing ${filtered.length} Active Gig${filtered.length === 1 ? "" : "s"}`;

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="board-card" style="grid-column: 1 / -1; text-align: center; padding: 40px;">
        <h3>No matching active gigs found</h3>
        <p class="job-desc">Expired or slot-full listings are hidden from Find Jobs. Try widening your filters.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered
    .map(job => {
      const remainingText = formatRemainingTime(job.closing);
      const slotsLeft = getRemainingSlots(job, apps);
      const slotsNeeded = Math.max(1, Number(job.slotsNeeded) || 1);
      const isOwner = Boolean(user && job.createdByEmail && job.createdByEmail === user.email);
      const applied = user ? apps.some(a => a.jobId === job.id && a.applicantEmail === user.email) : false;
      const timeRow = job.operatingTime ? `<div>Hours: <strong>${escapeHtml(job.operatingTime)}</strong></div>` : "";

      let actionBtnHtml = `<button type="button" class="btn btn-primary" onclick="applyForJob('${job.id}')">Apply Now</button>`;
      if (isOwner) {
        actionBtnHtml = `<button type="button" class="btn btn-outline" disabled>Your Gig</button>`;
      } else if (isAdmin) {
        actionBtnHtml = `<button type="button" class="btn btn-outline" disabled>Admin Monitor</button>`;
      } else if (isEmployer) {
        actionBtnHtml = `<button type="button" class="btn btn-outline" disabled title="Employer accounts can only post jobs">Post Only</button>`;
      } else if (applied) {
        actionBtnHtml = `<button type="button" class="btn btn-outline" disabled>Applied ✓</button>`;
      }

      return `
        <article class="board-card">
          <div>
            <div class="board-card-top">
              <div>
                <h3>${escapeHtml(job.title)}</h3>
                <div class="job-org">${escapeHtml(job.org)} &bull; ${escapeHtml(job.category)}</div>
              </div>
              <div class="rate-box" style="margin-bottom: 0;">RM ${Number(job.rate).toFixed(2)} ${escapeHtml(job.unit)}</div>
            </div>
            <span class="${job.badge === "Verified Employer" ? "badge-verified" : "badge-peer"}">${escapeHtml(job.badge)}</span>
            <p class="job-desc">${escapeHtml(job.desc)}</p>
            <div class="job-meta">
              <div>Location: ${escapeHtml(job.location)}</div>
              <div>Slots Needed: <strong>${slotsLeft} available</strong> (${slotsNeeded} total)</div>
              ${timeRow}
              <div>Closing date: ${formatDate(job.closing)}</div>
              <div style="font-weight: 700; color: var(--primary-dark);">${remainingText}</div>
            </div>
          </div>
          <div class="board-card-footer">
            <button type="button" class="btn btn-outline" onclick="openJobModal('${job.id}')">Details</button>
            ${actionBtnHtml}
          </div>
        </article>
      `;
    })
    .join("");
}

// Wires query-string category selection, filter form, search, and sort controls
function initJobsPageControls() {
  const filterForm = document.getElementById("jobs-filter-form");
  if (!filterForm) return;

  const params = new URLSearchParams(window.location.search);
  const catParam = params.get("category");
  if (catParam) {
    document.querySelectorAll("#filter-categories input").forEach(cb => {
      cb.checked = cb.value === catParam;
    });
  }

  filterForm.addEventListener("submit", e => {
    e.preventDefault();
    renderJobsBoard();
    showToast("Filters applied");
  });

  document.getElementById("filter-reset-btn")?.addEventListener("click", () => {
    filterForm.reset();
    document.querySelectorAll("#filter-categories input").forEach(cb => (cb.checked = true));
    document.getElementById("job-search-input").value = "";
    renderJobsBoard();
    showToast("Filters reset");
  });

  document.getElementById("filter-days")?.addEventListener("change", renderJobsBoard);
  document.getElementById("job-search-input")?.addEventListener("input", renderJobsBoard);
  document.getElementById("job-sort-select")?.addEventListener("change", renderJobsBoard);
}

/* Completion Proof Modal (Camera / Image Capture) */
let activeProofAppId = null;
let pendingProofDataUrl = "";
let proofModalInitialized = false;

// Opens completion proof modal pre-populated with any existing proof
function openProofModal(appId) {
  const app = getApplications().find(a => a.id === appId);
  if (!app) return;

  activeProofAppId = appId;
  pendingProofDataUrl = app.proofImage || "";

  const modal = document.getElementById("proof-modal");
  const subtitle = document.getElementById("proof-modal-subtitle");
  const noteInput = document.getElementById("proof-note-input");
  const fileInput = document.getElementById("proof-photo-input");
  const previewWrap = document.getElementById("proof-preview-wrap");
  const previewImg = document.getElementById("proof-preview-img");

  if (subtitle) subtitle.textContent = `${app.title} • ${app.org}`;
  if (noteInput) noteInput.value = app.proofNote || "";
  if (fileInput) {
    fileInput.value = "";
    fileInput.required = !pendingProofDataUrl;
  }

  if (pendingProofDataUrl && previewWrap && previewImg) {
    previewImg.src = pendingProofDataUrl;
    previewWrap.style.display = "block";
  } else if (previewWrap) {
    previewWrap.style.display = "none";
  }

  modal?.classList.add("open");
}

// Closes completion proof modal and clears temporary state
function closeProofModal() {
  document.getElementById("proof-modal")?.classList.remove("open");
  activeProofAppId = null;
  pendingProofDataUrl = "";
}

// Binds image resizing and submission for worker completion proofs
function initProofModalEvents() {
  const modal = document.getElementById("proof-modal");
  if (!modal || proofModalInitialized) return;
  proofModalInitialized = true;

  modal.addEventListener("click", e => {
    if (e.target === modal) closeProofModal();
  });

  document.getElementById("proof-modal-close")?.addEventListener("click", closeProofModal);
  document.getElementById("proof-modal-cancel")?.addEventListener("click", closeProofModal);

  document.getElementById("proof-photo-input")?.addEventListener("change", e => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      showToast("Please capture or select a valid image file.");
      return;
    }

    resizeImageToDataUrl(file, 640, dataUrl => {
      pendingProofDataUrl = dataUrl;
      const previewWrap = document.getElementById("proof-preview-wrap");
      const previewImg = document.getElementById("proof-preview-img");
      if (previewImg) previewImg.src = dataUrl;
      if (previewWrap) previewWrap.style.display = "block";
    });
  });

  document.getElementById("proof-submit-form")?.addEventListener("submit", e => {
    e.preventDefault();
    if (!activeProofAppId) return;

    if (!pendingProofDataUrl) {
      showToast("Please take or upload a photo proof of completed work first.");
      return;
    }

    const noteVal = document.getElementById("proof-note-input")?.value.trim() || "";
    const nowLabel = new Date().toLocaleString("en-MY", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });

    let updatedApps = getApplications().map(app =>
      app.id === activeProofAppId
        ? {
            ...app,
            workStatus: "Completed",
            studentCompleted: true,
            proofImage: pendingProofDataUrl,
            proofNote: noteVal,
            completedAt: nowLabel
          }
        : app
    );

    updatedApps = syncCompletedApplicationsToHistory(updatedApps);
    saveApplications(updatedApps);

    const movedToHistory = updatedApps.find(a => a.id === activeProofAppId)?.archivedToHistory;
    closeProofModal();
    renderApplicationsPage();

    if (movedToHistory) {
      showToast("Both parties completed & paid! Job moved to History in Profile.");
    } else {
      showToast("Job marked Completed by you! Waiting for employer completion & payment to move to History.");
    }
  });
}

/* Employer marks job completed from their side */
function markEmployerJobCompleted(appId) {
  let updatedApps = getApplications().map(app =>
    app.id === appId
      ? {
          ...app,
          employerCompleted: true,
          workStatus: app.studentCompleted ? "Completed" : "Awaiting Worker Proof"
        }
      : app
  );

  updatedApps = syncCompletedApplicationsToHistory(updatedApps);
  saveApplications(updatedApps);

  const movedToHistory = updatedApps.find(a => a.id === appId)?.archivedToHistory;
  renderApplicationsPage();

  if (movedToHistory) {
    showToast("Both parties completed & paid! Job moved to History in Profile.");
  } else {
    showToast("Employer completion recorded! Ensure payment is completed and worker marks completed.");
  }
}

/* Employer Stripe Payout Modal */
let activeStripeAppId = null;
let stripeModalInitialized = false;

// Opens Stripe payout modal with suggested amount from job rate
function openStripePayModal(appId) {
  const app = getApplications().find(a => a.id === appId);
  if (!app) return;

  activeStripeAppId = appId;
  const modal = document.getElementById("stripe-pay-modal");
  if (!modal) return;

  const suggestedAmount = app.paymentAmount > 0 ? app.paymentAmount : Math.max(1, Number(app.rateNumeric) || 10);

  document.getElementById("stripe-modal-subtitle").textContent = `Pay ${app.applicantName} for "${app.title}"`;
  document.getElementById("stripe-emp-name").textContent = `${app.applicantName} (${app.applicantEmail})`;
  document.getElementById("stripe-job-title").textContent = app.title;
  document.getElementById("stripe-work-status").textContent = app.studentCompleted ? "Worker Completed ✓" : "Working / In Progress";
  document.getElementById("stripe-rate-ref").textContent = app.rate;
  document.getElementById("stripe-amount-input").value = suggestedAmount.toFixed(2);
  document.getElementById("stripe-card-last4").value = "4242";

  modal.classList.add("open");
}

// Closes Stripe payout modal
function closeStripePayModal() {
  document.getElementById("stripe-pay-modal")?.classList.remove("open");
  activeStripeAppId = null;
}

// Binds Stripe payout form submission and records simulated transaction ID
function initStripePayModalEvents() {
  const modal = document.getElementById("stripe-pay-modal");
  if (!modal || stripeModalInitialized) return;
  stripeModalInitialized = true;

  modal.addEventListener("click", e => {
    if (e.target === modal) closeStripePayModal();
  });

  document.getElementById("stripe-modal-close")?.addEventListener("click", closeStripePayModal);
  document.getElementById("stripe-modal-cancel")?.addEventListener("click", closeStripePayModal);

  document.getElementById("stripe-pay-form")?.addEventListener("submit", e => {
    e.preventDefault();
    if (!activeStripeAppId) return;

    const amountVal = parseFloat(document.getElementById("stripe-amount-input")?.value || "0");
    if (isNaN(amountVal) || amountVal <= 0) {
      showToast("Please enter a valid payout amount in RM.");
      return;
    }

    const last4 = (document.getElementById("stripe-card-last4")?.value || "4242").trim();
    const pubKey = (document.getElementById("stripe-publishable-key")?.value || "").trim();

    if (STRIPE_CHECKOUT_URL) {
      window.open(STRIPE_CHECKOUT_URL, "_blank", "noopener,noreferrer");
    }

    const txId = "pi_stripe_test_" + Date.now().toString(36) + (last4 ? `_${last4}` : "");
    const paidTimestamp = new Date().toLocaleString("en-MY", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });

    let updatedApps = getApplications().map(app =>
      app.id === activeStripeAppId
        ? {
            ...app,
            paymentStatus: "Paid",
            paymentAmount: Number(amountVal.toFixed(2)),
            stripeTxId: txId,
            stripeKeyHint: pubKey ? pubKey.slice(0, 12) + "..." : "Stripe Test Mode",
            paidAt: paidTimestamp
          }
        : app
    );

    updatedApps = syncCompletedApplicationsToHistory(updatedApps);
    saveApplications(updatedApps);

    const movedToHistory = updatedApps.find(a => a.id === activeStripeAppId)?.archivedToHistory;
    closeStripePayModal();
    renderApplicationsPage();

    if (movedToHistory) {
      showToast(`Paid RM ${amountVal.toFixed(2)} via Stripe! Both completed — moved to History in Profile.`);
    } else {
      showToast(`Stripe payout of RM ${amountVal.toFixed(2)} completed (${txId})`);
    }
  });
}

/* Render Applicants & Working Session For Jobs Created By Current User */
function renderCreatedJobsApplicants(user, allApps) {
  const section = document.getElementById("created-jobs-section");
  const wrap = document.getElementById("created-jobs-applicants-wrap");
  if (!section || !wrap || !user) return;

  const myJobs = getJobs().filter(job => job.createdByEmail === user.email);

  // Exclude gigs whose accepted applicants are all archived to history
  const activeWorkingJobs = myJobs.filter(job => {
    const jobApps = allApps.filter(app => app.jobId === job.id);
    const activeJobApps = jobApps.filter(app => !app.archivedToHistory);

    const hasArchivedAccepted = jobApps.some(
      app => app.status === "Accepted" && app.archivedToHistory
    );
    const hasOpenAccepted = activeJobApps.some(app => app.status === "Accepted");
    const hasPendingApplicant = activeJobApps.some(app => app.status === "Pending Review");

    if (hasArchivedAccepted && !hasOpenAccepted && !hasPendingApplicant) {
      return false;
    }

    return true;
  });

  if (activeWorkingJobs.length === 0) {
    if (user.role === "employer") {
      section.style.display = "block";
      const titleEl = document.getElementById("created-jobs-title");
      if (titleEl) titleEl.textContent = "Working Session & Applicants on Your Jobs (0 Active Gigs)";
      wrap.innerHTML = `
        <div class="board-card" style="text-align: center; padding: 40px;">
          <h3>No active working sessions or applicants</h3>
          <p class="job-desc">Completed and paid gigs are saved in your <strong>Profile History</strong>. Post a new task whenever you need help.</p>
          <div><a href="post-job.php" class="btn btn-primary">+ Post Another Task</a></div>
        </div>
      `;
    } else {
      section.style.display = "none";
      wrap.innerHTML = "";
    }
    return;
  }

  section.style.display = "block";
  const titleEl = document.getElementById("created-jobs-title");
  if (titleEl) {
    titleEl.textContent = `Working Session & Applicants on Your Jobs (${activeWorkingJobs.length} Gig${activeWorkingJobs.length === 1 ? "" : "s"})`;
  }

  wrap.innerHTML = activeWorkingJobs
    .map(job => {
      const applicants = allApps.filter(app => app.jobId === job.id && !app.archivedToHistory);
      const remainingText = formatRemainingTime(job.closing);
      const timeSuffix = job.operatingTime ? ` &bull; ${escapeHtml(job.operatingTime)}` : "";
      const slotsNeeded = Math.max(1, Number(job.slotsNeeded) || 1);
      const acceptedCount = getAcceptedCountForJob(job.id, allApps);
      const slotsFull = acceptedCount >= slotsNeeded;

      const approvalBadge =
        job.approvalStatus === "Approved"
          ? `<span class="badge-verified" style="margin-bottom: 0;">Approved</span>`
          : job.approvalStatus === "Rejected"
          ? `<span class="badge-pending" style="margin-bottom: 0; background: var(--red-bg); color: var(--red-text);">Rejected</span>`
          : `<span class="badge-pending" style="margin-bottom: 0;">Pending Admin Approval</span>`;

      const slotBadge = slotsFull
        ? `<span class="badge-pending" style="margin-bottom: 0; background: var(--red-bg); color: var(--red-text);">Slots Full (${acceptedCount}/${slotsNeeded}) • Hidden from Find Jobs</span>`
        : `<span class="badge-peer" style="margin-bottom: 0;">Slots: ${acceptedCount}/${slotsNeeded} Accepted</span>`;

      const rejectNoteHtml =
        job.approvalStatus === "Rejected"
          ? `
            <div style="margin-top: 10px; background: var(--red-bg); border: 1px solid #fecaca; border-radius: 8px; padding: 10px 14px; font-size: 0.85rem; color: var(--red-text);">
              <strong>Admin Rejection Note:</strong> ${escapeHtml(job.rejectReason || "No specific reason provided by Admin.")}
            </div>
          `
          : "";

      const applicantsHtml =
        applicants.length === 0
          ? `<p class="job-desc" style="margin: 12px 0 0;">No active requests or working sessions remaining for this gig.</p>`
          : `
            <div style="display: flex; flex-direction: column; gap: 12px; margin-top: 14px;">
              ${applicants
                .map(app => {
                  const isAccepted = app.status === "Accepted";
                  const isStudentDone = Boolean(app.studentCompleted);
                  const isEmployerDone = Boolean(app.employerCompleted);
                  const isPaid = app.paymentStatus === "Paid";

                  const proofBlock = isStudentDone
                    ? `
                      <div class="proof-review-box">
                        <div>
                          <strong style="color: var(--navy); font-size: 0.84rem;">Worker Job Completed ✓ (${escapeHtml(app.completedAt || "Submitted")})</strong>
                          ${app.proofNote ? `<div style="font-size: 0.82rem; color: var(--text-muted); margin-top: 2px;">Note: ${escapeHtml(app.proofNote)}</div>` : ""}
                        </div>
                        ${app.proofImage ? `<img src="${app.proofImage}" alt="Completion proof" class="proof-thumb" />` : ""}
                      </div>
                    `
                    : isAccepted
                    ? `<div style="font-size: 0.8rem; color: var(--text-muted);">Working session active — waiting for worker to click <strong>Job Completed</strong> with photo proof.</div>`
                    : "";

                  const paymentBadge = isPaid
                    ? `<span class="badge-verified" style="margin-bottom: 0;">Paid RM ${Number(app.paymentAmount || 0).toFixed(2)} (Stripe)</span>`
                    : `<span class="badge-pending" style="margin-bottom: 0;">Payment Pending</span>`;

                  const completionCheckBadge = isAccepted
                    ? `<span class="${isStudentDone && isEmployerDone ? "badge-verified" : "badge-peer"}" style="margin-bottom: 0;">Completed: Worker ${isStudentDone ? "✓" : "…"} / Employer ${isEmployerDone ? "✓" : "…"}</span>`
                    : "";

                  const payButtonHtml = isAccepted
                    ? isPaid
                      ? `<button type="button" class="btn btn-outline" style="padding: 7px 14px; font-size: 0.82rem;" disabled>Paid ✓</button>`
                      : `<button type="button" class="btn btn-primary" style="padding: 7px 14px; font-size: 0.82rem;" onclick="openStripePayModal('${app.id}')">Pay (Stripe)</button>`
                    : "";

                  const empCompleteBtnHtml = isAccepted
                    ? isEmployerDone
                      ? `<button type="button" class="btn btn-outline" style="padding: 7px 14px; font-size: 0.82rem;" disabled>Employer Completed ✓</button>`
                      : `<button type="button" class="btn btn-outline" style="padding: 7px 14px; font-size: 0.82rem;" onclick="markEmployerJobCompleted('${app.id}')">Job Completed</button>`
                    : "";

                  const acceptRejectBtnsHtml = !isAccepted
                    ? `
                        <button type="button" class="btn btn-primary" style="padding: 7px 14px; font-size: 0.82rem;" onclick="updateApplicationStatus('${app.id}', 'Accepted')">Accept</button>
                        <button type="button" class="btn btn-danger" style="padding: 7px 14px; font-size: 0.82rem;" onclick="updateApplicationStatus('${app.id}', 'Rejected')">Reject</button>
                      `
                    : "";

                  return `
                  <div style="border: 1px solid var(--border); background: var(--bg-page); border-radius: 10px; padding: 14px 16px; display: flex; flex-direction: column; gap: 10px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; gap: 14px; flex-wrap: wrap;">
                      <div>
                        <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 4px;">
                          <strong style="color: var(--navy); font-size: 0.96rem;">${escapeHtml(app.applicantName || app.applicantEmail)}</strong>
                          <span class="${isAccepted ? "badge-verified" : "badge-pending"}" style="margin-bottom: 0;">${escapeHtml(isAccepted ? "Working / Accepted" : app.status)}</span>
                          ${isAccepted ? completionCheckBadge : ""}
                          ${isAccepted ? paymentBadge : ""}
                        </div>
                        <div style="font-size: 0.83rem; color: var(--text-muted);">
                          Email: <strong>${escapeHtml(app.applicantEmail)}</strong> &bull; Phone: <strong>${escapeHtml(app.applicantPhone || "-")}</strong> &bull; Applied: ${escapeHtml(app.appliedDate)}
                        </div>
                        ${app.rejectNote ? `<div style="font-size: 0.8rem; color: var(--red-text); margin-top: 4px;">${escapeHtml(app.rejectNote)}</div>` : ""}
                        ${isPaid && app.stripeTxId ? `<div style="font-size: 0.78rem; color: var(--green-text); margin-top: 3px;">Stripe TX: <strong>${escapeHtml(app.stripeTxId)}</strong> (${escapeHtml(app.paidAt)})</div>` : ""}
                      </div>
                      <div style="display: flex; gap: 8px; align-items: center; flex-wrap: wrap;">
                        ${acceptRejectBtnsHtml}
                        ${empCompleteBtnHtml}
                        ${payButtonHtml}
                      </div>
                    </div>
                    ${proofBlock}
                  </div>
                `;
                })
                .join("")}
            </div>
          `;

      return `
        <article class="board-card" style="margin-bottom: 18px; border-left-color: ${job.approvalStatus === "Rejected" ? "var(--red-text)" : "var(--navy)"};">
          <div>
            <div class="board-card-top">
              <div>
                <h3>${escapeHtml(job.title)}</h3>
                <div class="job-org">${escapeHtml(job.org)} &bull; ${escapeHtml(job.category)} &bull; ${escapeHtml(job.location)}${timeSuffix} &bull; ${remainingText}</div>
              </div>
              <div style="text-align: right; display: flex; flex-direction: column; align-items: flex-end; gap: 6px;">
                <div class="rate-box" style="margin-bottom: 0;">RM ${Number(job.rate).toFixed(2)} ${escapeHtml(job.unit)}</div>
                <div style="display: flex; gap: 6px; flex-wrap: wrap; justify-content: flex-end;">
                  ${approvalBadge}
                  ${slotBadge}
                </div>
              </div>
            </div>
            <p class="job-desc">${escapeHtml(job.desc)}</p>
            ${rejectNoteHtml}
          </div>
          <div style="border-top: 1px solid var(--border); padding-top: 6px;">
            <strong style="font-size: 0.85rem; color: var(--navy);">Working Session &amp; Requests:</strong>
            ${applicantsHtml}
          </div>
        </article>
      `;
    })
    .join("");
}

/* Accepting an applicant auto-rejects extra pending applicants if slotsNeeded is reached */
function updateApplicationStatus(appId, newStatus) {
  let apps = getApplications();
  const targetApp = apps.find(a => a.id === appId);
  if (!targetApp) return;

  apps = apps.map(app =>
    app.id === appId
      ? {
          ...app,
          status: newStatus,
          workStatus: newStatus === "Accepted" ? "Working" : app.workStatus,
          rejectNote: newStatus === "Accepted" ? "" : app.rejectNote || "Rejected by job poster."
        }
      : app
  );

  let autoRejectedCount = 0;
  const job = getJobs().find(j => j.id === targetApp.jobId);
  const slotsNeeded = job ? Math.max(1, Number(job.slotsNeeded) || 1) : 1;
  const acceptedForJob = apps.filter(a => a.jobId === targetApp.jobId && a.status === "Accepted").length;

  if (newStatus === "Accepted" && acceptedForJob >= slotsNeeded) {
    apps = apps.map(a => {
      if (a.jobId === targetApp.jobId && a.id !== appId && a.status === "Pending Review") {
        autoRejectedCount++;
        return {
          ...a,
          status: "Rejected",
          rejectNote: "Automated rejection: Required slots for this task are already full."
        };
      }
      return a;
    });
  }

  saveApplications(apps);
  renderApplicationsPage();

  if (autoRejectedCount > 0) {
    showToast(`Accepted! Slots full — ${autoRejectedCount} pending auto-rejected & hidden from Find Jobs. Job stays active in session until completed & paid.`);
  } else {
    showToast(`Applicant marked as ${newStatus}`);
  }
}

/* Render Applications Page */
function renderApplicationsPage() {
  const grid = document.getElementById("applications-grid");
  if (!grid) return;

  initProofModalEvents();
  initStripePayModalEvents();

  const user = getCurrentUser();
  if (user && user.role === "admin") {
    window.location.replace("admin.php");
    return;
  }

  if (!user) {
    document.getElementById("created-jobs-section")?.style.setProperty("display", "none");
    grid.innerHTML = `
      <div class="board-card" style="grid-column: 1 / -1; text-align: center; padding: 40px;">
        <h3>Please Log In First</h3>
        <p class="job-desc">You need to log in to view and manage your job applications and posted gigs.</p>
        <div><a href="login.php" class="btn btn-primary">Log In Now</a></div>
      </div>
    `;
    return;
  }

  const allApps = syncCompletedApplicationsToHistory(getApplications());
  const submittedSectionHeader = grid.previousElementSibling;

  // Employers only manage applicants on their posted gigs
  if (user.role === "employer") {
    if (submittedSectionHeader) submittedSectionHeader.style.display = "none";
    grid.style.display = "none";
    const createdSection = document.getElementById("created-jobs-section");
    if (createdSection) createdSection.style.marginTop = "0";
    renderCreatedJobsApplicants(user, allApps);
    return;
  }

  const myActiveApps = allApps.filter(
    a => (!a.applicantEmail || a.applicantEmail === user.email) && !a.archivedToHistory
  );

  const titleEl = document.getElementById("apps-summary-title");
  if (titleEl) titleEl.textContent = `Active Applications & Working Session (${myActiveApps.length})`;

  if (myActiveApps.length === 0) {
    grid.innerHTML = `
      <div class="board-card" style="grid-column: 1 / -1; text-align: center; padding: 40px;">
        <h3>No active applications or working sessions</h3>
        <p class="job-desc">Completed and paid jobs are saved in your <strong>Profile History</strong>. Browse Find Jobs for new gigs.</p>
        <div><a href="jobs.php" class="btn btn-primary">Find Gigs Now</a></div>
      </div>
    `;
  } else {
    grid.innerHTML = myActiveApps
      .map(app => {
        const isAccepted = app.status === "Accepted";
        const isStudentDone = Boolean(app.studentCompleted);
        const isEmployerDone = Boolean(app.employerCompleted);
        const isPaid = app.paymentStatus === "Paid";
        const isRejected = app.status === "Rejected";

        const statusBadgeClass = isAccepted
          ? "badge-verified"
          : isRejected
          ? "badge-pending admin-badge-rejected"
          : "badge-pending";

        const workBadge = isAccepted
          ? isStudentDone && isEmployerDone
            ? `<span class="badge-verified" style="margin-bottom: 0;">Completed by Both ✓</span>`
            : isStudentDone
            ? `<span class="badge-peer" style="margin-bottom: 0;">You Completed ✓ (Waiting Employer)</span>`
            : `<span class="badge-peer" style="margin-bottom: 0;">Working Session</span>`
          : "";

        const payBadge = isPaid
          ? `<span class="badge-verified" style="margin-bottom: 0;">Paid RM ${Number(app.paymentAmount || 0).toFixed(2)}</span>`
          : isAccepted
          ? `<span class="badge-pending" style="margin-bottom: 0;">Payment Pending</span>`
          : "";

        const proofSection = isStudentDone
          ? `
            <div class="proof-submitted-box">
              <div style="font-size: 0.8rem; color: var(--navy); font-weight: 700;">Proof Submitted (${escapeHtml(app.completedAt || "")})</div>
              ${app.proofNote ? `<div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 2px;">${escapeHtml(app.proofNote)}</div>` : ""}
              ${app.proofImage ? `<img src="${app.proofImage}" alt="Submitted work proof" class="proof-thumb" style="margin-top: 8px;" />` : ""}
            </div>
          `
          : "";

        const rejectReasonBox =
          isRejected && app.rejectNote
            ? `<div style="margin-top: 8px; font-size: 0.8rem; color: var(--red-text); background: var(--red-bg); padding: 8px 10px; border-radius: 8px;">${escapeHtml(app.rejectNote)}</div>`
            : "";

        const completeBtnHtml = isAccepted
          ? `<button type="button" class="btn btn-primary" style="padding: 8px 14px; font-size: 0.84rem;" onclick="openProofModal('${app.id}')">${isStudentDone ? "Update Proof Photo" : "Job Completed"}</button>`
          : "";

        return `
        <article class="board-card">
          <div>
            <div class="board-card-top">
              <div>
                <h3>${escapeHtml(app.title)}</h3>
                <div class="job-org">${escapeHtml(app.org)}</div>
              </div>
              <div class="rate-box" style="margin-bottom: 0;">${escapeHtml(app.rate)}</div>
            </div>
            <div style="display: flex; gap: 6px; flex-wrap: wrap; align-items: center;">
              <span class="${statusBadgeClass}" style="margin-bottom: 0;">${escapeHtml(isAccepted ? "Working / Accepted" : app.status)}</span>
              ${workBadge}
              ${payBadge}
            </div>
            ${rejectReasonBox}
            <div class="job-meta" style="margin-top: 12px;">
              <div>Location: ${escapeHtml(app.location)}</div>
              <div>Applied on: ${escapeHtml(app.appliedDate)}</div>
              ${isPaid && app.stripeTxId ? `<div style="color: var(--green-text); font-weight: 700;">Stripe Ref: ${escapeHtml(app.stripeTxId)}</div>` : ""}
            </div>
            ${proofSection}
          </div>
          <div class="board-card-footer">
            <span style="font-size: 0.78rem; color: var(--text-muted);">ID: ${escapeHtml(app.id)}</span>
            <div style="display: flex; gap: 8px; align-items: center; flex-wrap: wrap;">
              ${completeBtnHtml}
              <button type="button" class="btn btn-danger" onclick="withdrawApplication('${app.id}')">Withdraw</button>
            </div>
          </div>
        </article>
      `;
      })
      .join("");
  }

  renderCreatedJobsApplicants(user, allApps);
}

// Removes an application record and refreshes the tracker
function withdrawApplication(appId) {
  const updated = getApplications().filter(a => a.id !== appId);
  saveApplications(updated);
  renderApplicationsPage();
  showToast("Application withdrawn");
}

/* Admin Moderation & Monitor Page */
function setJobApprovalStatus(jobId, status, reasonInputId = null) {
  let reasonText = "";

  if (status === "Rejected") {
    const inputEl = reasonInputId ? document.getElementById(reasonInputId) : null;
    reasonText = inputEl ? inputEl.value.trim() : "";

    if (!reasonText) {
      showToast("Please enter a reason for rejecting this job listing.");
      inputEl?.focus();
      return;
    }
  }

  const updatedJobs = getJobs().map(job => {
    if (job.id !== jobId) return job;
    return {
      ...job,
      approvalStatus: status,
      rejectReason: status === "Rejected" ? reasonText : ""
    };
  });

  saveJobs(updatedJobs);
  renderAdminPage();
  showToast(status === "Approved" ? "Job approved and now live on Find Jobs!" : "Job rejected with Admin note.");
}

// Deletes a job listing from storage as admin
function deleteJobByAdmin(jobId) {
  const updatedJobs = getJobs().filter(job => job.id !== jobId);
  saveJobs(updatedJobs);
  renderAdminPage();
  showToast("Job listing removed by Admin.");
}

// Renders admin counters, pending approval queue, all jobs, and registered users
function renderAdminPage() {
  const deniedBox = document.getElementById("admin-denied-box");
  const panelWrap = document.getElementById("admin-panel-wrap");
  if (!deniedBox || !panelWrap) return;

  const user = getCurrentUser();
  if (!user || user.role !== "admin") {
    deniedBox.style.display = "block";
    panelWrap.style.display = "none";
    return;
  }

  deniedBox.style.display = "none";
  panelWrap.style.display = "block";
  ensureJobModalExists();

  const allJobs = getJobs();
  const users = getRegisteredUsers();

  const pendingJobs = allJobs.filter(j => j.approvalStatus === "Pending Approval");
  const approvedJobs = allJobs.filter(j => j.approvalStatus === "Approved");
  const rejectedJobs = allJobs.filter(j => j.approvalStatus === "Rejected");

  document.getElementById("adm-pending-count").textContent = pendingJobs.length;
  document.getElementById("adm-approved-count").textContent = approvedJobs.length;
  document.getElementById("adm-rejected-count").textContent = rejectedJobs.length;
  document.getElementById("adm-users-count").textContent = users.length;

  const pendingList = document.getElementById("admin-pending-list");
  if (pendingList) {
    pendingList.innerHTML =
      pendingJobs.length === 0
        ? `
          <div class="board-card admin-empty-card">
            <p class="job-desc admin-empty-text">No pending job requests waiting for approval right now.</p>
          </div>
        `
        : pendingJobs
            .map(job => {
              const reasonInputId = `pending-reject-reason-${job.id}`;
              const timeText = job.operatingTime ? ` &bull; Hours: <strong>${escapeHtml(job.operatingTime)}</strong>` : "";
              const slotsNeeded = Math.max(1, Number(job.slotsNeeded) || 1);
              return `
              <article class="board-card admin-pending-card">
                <div class="board-card-top">
                  <div>
                    <h3>${escapeHtml(job.title)}</h3>
                    <div class="job-org">Posted by <strong>${escapeHtml(job.org)}</strong> (${escapeHtml(job.createdByEmail || "Unknown")}) &bull; ${escapeHtml(job.category)} &bull; ${escapeHtml(job.location)} &bull; Slots: <strong>${slotsNeeded}</strong>${timeText}</div>
                  </div>
                  <div class="admin-card-right">
                    <div class="rate-box admin-rate-mb">RM ${Number(job.rate).toFixed(2)} ${escapeHtml(job.unit)}</div>
                    <span class="badge-pending admin-badge-inline">Pending Approval</span>
                  </div>
                </div>
                <p class="job-desc">${escapeHtml(job.desc)}</p>
                <div class="admin-reason-wrap">
                  <label for="${reasonInputId}" class="admin-reason-label">
                    Rejection Reason (Shown to poster if rejected)
                  </label>
                  <input
                    type="text"
                    id="${reasonInputId}"
                    class="form-control"
                    value="${escapeHtml(job.rejectReason)}"
                    placeholder="e.g., Please specify exact shift hours or increase rate to fair campus standard"
                  />
                </div>
                <div class="board-card-footer">
                  <span class="admin-closing-meta">Closing: ${formatDate(job.closing)} (${formatRemainingTime(job.closing)})</span>
                  <div class="admin-action-row">
                    <button type="button" class="btn btn-primary" onclick="setJobApprovalStatus('${job.id}', 'Approved')">Approve &amp; Publish</button>
                    <button type="button" class="btn btn-danger" onclick="setJobApprovalStatus('${job.id}', 'Rejected', '${reasonInputId}')">Reject</button>
                  </div>
                </div>
              </article>
            `;
            })
            .join("");
  }

  const allJobsList = document.getElementById("admin-all-jobs-list");
  if (allJobsList) {
    allJobsList.className = "admin-all-jobs-grid";

    allJobsList.innerHTML = allJobs
      .map(job => {
        const status = job.approvalStatus || "Approved";
        const expired = isJobExpired(job);
        const badgeClass = status === "Approved" ? "badge-verified admin-badge-inline" : "badge-pending";
        const badgeExtraClass = status === "Rejected" ? "admin-badge-rejected" : "admin-badge-inline";

        return `
          <div class="board-card admin-job-card">
            <div class="admin-job-info">
              <div class="admin-badge-row">
                <span class="${badgeClass} ${badgeExtraClass}">${escapeHtml(status)}</span>
                ${expired ? `<span class="badge-pending admin-badge-rejected">Expired</span>` : ""}
              </div>
              <strong class="admin-job-title">${escapeHtml(job.title)}</strong>
              <div class="admin-job-meta">
                By <strong>${escapeHtml(job.org)}</strong>
              </div>
            </div>
            <div class="admin-job-actions">
              <button type="button" class="btn btn-outline btn-xs" onclick="openAdminJobModal('${job.id}')">Details</button>
              ${status !== "Approved" ? `<button type="button" class="btn btn-primary btn-xs" onclick="setJobApprovalStatus('${job.id}', 'Approved')">Approve</button>` : ""}
              <button type="button" class="btn btn-danger btn-xs" onclick="deleteJobByAdmin('${job.id}')">Delete</button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  const usersList = document.getElementById("admin-users-list");
  if (usersList) {
    usersList.innerHTML = users
      .map(
        u => `
        <div class="board-card admin-user-card">
          <div class="admin-user-header">
            ${renderAvatarHtml(u, 38, "0.95rem")}
            <div>
              <strong class="admin-user-name">${escapeHtml(u.name)}</strong>
              <span class="admin-user-email">${escapeHtml(u.email)}</span>
            </div>
          </div>
          <div class="admin-user-footer">
            <span>Role: <strong class="admin-role-value">${escapeHtml(u.role)}</strong></span>
            <span>${escapeHtml(u.phone || "-")}</span>
          </div>
        </div>
      `
      )
      .join("");
  }
}

/* Profile Page Logic (Avatar, Edit Info & Activity Summary + Completed History) */
function renderProfileAvatarBox(user) {
  const preview = document.getElementById("profile-avatar-preview");
  const removeBtn = document.getElementById("profile-remove-photo-btn");
  if (!preview) return;

  if (user.avatarImage) {
    preview.style.background = "transparent";
    preview.innerHTML = `<img src="${user.avatarImage}" alt="${escapeHtml(user.name)}" style="width: 100%; height: 100%; object-fit: cover;" />`;
    if (removeBtn) removeBtn.style.display = "inline-flex";
  } else {
    preview.style.background = user.avatarColor || "#1a66ff";
    preview.textContent = getInitialLetter(user.name);
    if (removeBtn) removeBtn.style.display = "none";
  }
}

// Downscales an uploaded image on a canvas to keep localStorage compact
function resizeImageToDataUrl(file, maxSize, callback) {
  const reader = new FileReader();
  reader.onload = e => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      let width = img.width;
      let height = img.height;

      if (width > height && width > maxSize) {
        height = Math.round((height * maxSize) / width);
        width = maxSize;
      } else if (height > maxSize) {
        width = Math.round((width * maxSize) / height);
        height = maxSize;
      }

      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, width, height);
      callback(canvas.toDataURL("image/jpeg", 0.82));
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

// Populates profile fields and binds avatar upload, reset, and save handlers
function initProfilePage() {
  const guestBox = document.getElementById("profile-guest-box");
  const contentWrap = document.getElementById("profile-content-wrap");
  if (!guestBox || !contentWrap) return;

  const user = getCurrentUser();
  if (!user) {
    guestBox.style.display = "block";
    contentWrap.style.display = "none";
    return;
  }

  guestBox.style.display = "none";
  contentWrap.style.display = "block";

  renderProfileAvatarBox(user);
  document.getElementById("profile-display-name").textContent = user.name;
  document.getElementById("profile-display-email").textContent = user.email;

  const roleBadge = document.getElementById("profile-role-badge");
  if (roleBadge) {
    if (user.role === "admin") {
      roleBadge.className = "badge-verified";
      roleBadge.textContent = "System Admin Console";
    } else if (user.role === "employer") {
      roleBadge.className = "badge-verified";
      roleBadge.textContent = "Employer / Business";
    } else {
      roleBadge.className = "badge-peer";
      roleBadge.textContent = "Student Job Seeker";
    }
  }

  document.getElementById("prof-name").value = user.name || "";
  document.getElementById("prof-phone").value = user.phone || "";
  document.getElementById("prof-location").value = user.location || "UTeM Main Campus";
  document.getElementById("prof-skills").value = user.skills || "";
  document.getElementById("prof-bio").value = user.bio || "";

  if (user.role === "employer" || user.role === "admin") {
    document.getElementById("prof-skills-group").style.display = "none";
    document.getElementById("sum-applied-box").style.display = "none";
    document.getElementById("sum-accepted-box").style.display = "none";
    document.getElementById("profile-applied-column").style.display = "none";
  }

  document.getElementById("profile-photo-input")?.addEventListener("change", e => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      showToast("Please select a valid image file.");
      return;
    }

    resizeImageToDataUrl(file, 260, dataUrl => {
      const latestUser = getCurrentUser();
      latestUser.avatarImage = dataUrl;
      syncUserRecord(latestUser);
      renderProfileAvatarBox(latestUser);
      initNavbarAuth();
      initLanguage();
      showToast("Profile photo updated!");
    });
  });

  document.getElementById("profile-remove-photo-btn")?.addEventListener("click", () => {
    const latestUser = getCurrentUser();
    delete latestUser.avatarImage;
    if (!latestUser.avatarColor) latestUser.avatarColor = getRandomAvatarColor();
    syncUserRecord(latestUser);
    renderProfileAvatarBox(latestUser);
    initNavbarAuth();
    initLanguage();
    showToast("Reverted to initial avatar.");
  });

  document.getElementById("profile-edit-form")?.addEventListener("submit", e => {
    e.preventDefault();
    const latestUser = getCurrentUser();
    const newName = document.getElementById("prof-name").value.trim();
    const newPhone = document.getElementById("prof-phone").value.trim();
    const newLocation = document.getElementById("prof-location").value;
    const newSkills = document.getElementById("prof-skills").value.trim();
    const newBio = document.getElementById("prof-bio").value.trim();

    latestUser.name = newName;
    latestUser.phone = newPhone;
    latestUser.location = newLocation;
    latestUser.skills = newSkills;
    latestUser.bio = newBio;
    syncUserRecord(latestUser);

    // Keep applicant and job org names in sync with updated profile
    const updatedApps = getApplications().map(app =>
      app.applicantEmail === latestUser.email
        ? { ...app, applicantName: newName, applicantPhone: newPhone }
        : app
    );
    saveApplications(updatedApps);

    const updatedJobs = getJobs().map(job =>
      job.createdByEmail === latestUser.email ? { ...job, org: newName } : job
    );
    saveJobs(updatedJobs);

    document.getElementById("profile-display-name").textContent = newName;
    renderProfileAvatarBox(latestUser);
    initNavbarAuth();
    initLanguage();
    renderProfileActivitySummary(latestUser);
    showToast("Profile details saved!");
  });

  renderProfileActivitySummary(user);
}

// Renders profile counters, created/applied lists, and completed job history
function renderProfileActivitySummary(user) {
  const allJobs = getJobs();
  const allApps = syncCompletedApplicationsToHistory(getApplications());

  const myCreatedJobs = allJobs.filter(j => j.createdByEmail === user.email);
  const myJobIds = new Set(myCreatedJobs.map(j => j.id));
  const incomingRequests = allApps.filter(a => myJobIds.has(a.jobId));
  const myAppliedApps = allApps.filter(a => a.applicantEmail === user.email);
  const acceptedCount = myAppliedApps.filter(a => a.status === "Accepted").length;

  document.getElementById("sum-created-count").textContent = myCreatedJobs.length;
  document.getElementById("sum-applied-count").textContent = myAppliedApps.length;
  document.getElementById("sum-accepted-count").textContent = acceptedCount;
  document.getElementById("sum-incoming-count").textContent = incomingRequests.length;

  const historyApps =
    user.role === "employer"
      ? allApps.filter(a => myJobIds.has(a.jobId) && a.archivedToHistory)
      : myAppliedApps.filter(a => a.archivedToHistory);

  const createdList = document.getElementById("profile-created-list");
  if (createdList) {
    createdList.innerHTML =
      myCreatedJobs.length === 0
        ? `<div style="font-size: 0.84rem; color: var(--text-muted); background: var(--bg-page); padding: 12px; border-radius: 8px;">No gigs created yet.</div>`
        : myCreatedJobs
            .map(job => {
              const reqCount = allApps.filter(a => a.jobId === job.id).length;
              const statusText = job.approvalStatus || "Approved";
              const slotsNeeded = Math.max(1, Number(job.slotsNeeded) || 1);
              const acceptedSlots = getAcceptedCountForJob(job.id, allApps);
              const reasonSuffix =
                statusText === "Rejected" && job.rejectReason
                  ? ` &bull; <span style="color: var(--red-text);">Note: ${escapeHtml(job.rejectReason)}</span>`
                  : "";

              return `
                <div style="background: var(--bg-page); border: 1px solid var(--border); border-radius: 8px; padding: 10px 12px; display: flex; justify-content: space-between; align-items: center; gap: 8px;">
                  <div>
                    <strong style="font-size: 0.88rem; color: var(--navy); display: block;">${escapeHtml(job.title)}</strong>
                    <span style="font-size: 0.78rem; color: var(--text-muted);">RM ${Number(job.rate).toFixed(2)} ${escapeHtml(job.unit)} &bull; Slots ${acceptedSlots}/${slotsNeeded} &bull; ${escapeHtml(statusText)}${reasonSuffix}</span>
                  </div>
                  <span class="badge-peer" style="margin-bottom: 0;">${reqCount} Req</span>
                </div>
              `;
            })
            .join("");
  }

  const appliedList = document.getElementById("profile-applied-list");
  if (appliedList && user.role !== "employer" && user.role !== "admin") {
    appliedList.innerHTML =
      myAppliedApps.length === 0
        ? `<div style="font-size: 0.84rem; color: var(--text-muted); background: var(--bg-page); padding: 12px; border-radius: 8px;">No jobs applied yet. <a href="jobs.php" style="color: var(--primary); font-weight: 600;">Browse gigs</a>.</div>`
        : myAppliedApps
            .map(app => {
              const stageLabel = app.archivedToHistory
                ? ` &bull; <strong style="color: var(--green-text);">History • Paid RM ${Number(app.paymentAmount || 0).toFixed(2)}</strong>`
                : app.status === "Accepted"
                ? ` &bull; <strong>Working Session</strong>`
                : "";
              return `
                <div style="background: var(--bg-page); border: 1px solid var(--border); border-radius: 8px; padding: 10px 12px; display: flex; justify-content: space-between; align-items: center; gap: 8px;">
                  <div>
                    <strong style="font-size: 0.88rem; color: var(--navy); display: block;">${escapeHtml(app.title)}</strong>
                    <span style="font-size: 0.78rem; color: var(--text-muted);">${escapeHtml(app.org)} &bull; ${escapeHtml(app.rate)}${stageLabel}</span>
                  </div>
                  <span class="${app.archivedToHistory || app.status === "Accepted" ? "badge-verified" : "badge-pending"}" style="margin-bottom: 0;">${escapeHtml(app.archivedToHistory ? "Completed" : app.status)}</span>
                </div>
              `;
            })
            .join("");
  }

  const summarySection = document.querySelector("#profile-content-wrap section:nth-of-type(2)");
  if (summarySection && user.role !== "admin") {
    let historyBox = document.getElementById("profile-completed-history-box");
    if (!historyBox) {
      historyBox = document.createElement("div");
      historyBox.id = "profile-completed-history-box";
      historyBox.style.marginTop = "22px";
      historyBox.style.paddingTop = "18px";
      historyBox.style.borderTop = "1px solid var(--border)";
      summarySection.appendChild(historyBox);
    }

    historyBox.innerHTML = `
      <h4 style="font-size: 0.98rem; color: var(--navy); margin-bottom: 10px;">Completed &amp; Paid Job History (${historyApps.length})</h4>
      ${
        historyApps.length === 0
          ? `<div style="font-size: 0.84rem; color: var(--text-muted); background: var(--bg-page); padding: 12px; border-radius: 8px;">Jobs appear here once both worker and employer mark <strong>Job Completed</strong> and payment is completed.</div>`
          : `<div style="display: flex; flex-direction: column; gap: 10px;">
              ${historyApps
                .map(
                  h => `
                  <div style="background: var(--bg-page); border: 1px solid #bbf7d0; border-radius: 10px; padding: 12px 14px; display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap;">
                    <div>
                      <strong style="font-size: 0.9rem; color: var(--navy);">${escapeHtml(h.title)}</strong>
                      <div style="font-size: 0.8rem; color: var(--text-muted);">
                        ${user.role === "employer" ? `Worker: <strong>${escapeHtml(h.applicantName)}</strong>` : `By: <strong>${escapeHtml(h.org)}</strong>`}
                        &bull; Paid: <strong style="color: var(--green-text);">RM ${Number(h.paymentAmount || 0).toFixed(2)}</strong>
                        ${h.stripeTxId ? `&bull; TX: ${escapeHtml(h.stripeTxId)}` : ""}
                      </div>
                    </div>
                    <span class="badge-verified" style="margin-bottom: 0;">Completed &amp; Paid ✓</span>
                  </div>
                `
                )
                .join("")}
            </div>`
      }
    `;
  }
}

/* Post a Job Form */
function initPostJobForm() {
  const form = document.getElementById("post-job-form");
  if (!form) return;

  const user = getCurrentUser();
  if (user && user.role === "admin") {
    showToast("Admin accounts cannot post tasks. Redirecting to Admin Console...");
    setTimeout(() => window.location.replace("admin.php"), 700);
    return;
  }

  const closingInput = document.getElementById("job-closing");
  if (closingInput) {
    closingInput.min = getTodayDateString();
  }

  if (user) {
    const orgInput = document.getElementById("job-org");
    if (orgInput && !orgInput.value) orgInput.value = user.name;

    const posterTypeSelect = document.getElementById("job-poster-type");
    if (posterTypeSelect) {
      posterTypeSelect.value = user.role === "employer" ? "Verified Employer" : "Peer Student";
    }
  }

  form.addEventListener("submit", e => {
    e.preventDefault();
    const currentUser = getCurrentUser();
    if (!currentUser) {
      showToast("Please log in or register an account before posting a job!");
      setTimeout(() => window.location.replace("login.php"), 1100);
      return;
    }

    if (currentUser.role === "admin") {
      showToast("Admin accounts are restricted to the Admin Console.");
      window.location.replace("admin.php");
      return;
    }

    const closingVal = document.getElementById("job-closing").value;
    if (!isValidClosingDate(closingVal)) {
      showToast("Closing date cannot be in the past! Please choose today or a future date.");
      return;
    }

    const slotsVal = Math.max(1, parseInt(document.getElementById("job-slots")?.value || "1", 10));
    const startTimeVal = document.getElementById("job-time-start")?.value || "";
    const endTimeVal = document.getElementById("job-time-end")?.value || "";
    const operatingTimeLabel = buildOperatingTimeLabel(startTimeVal, endTimeVal);

    const newJob = {
      id: "job-" + Date.now(),
      title: document.getElementById("job-title").value.trim(),
      org: document.getElementById("job-org").value.trim(),
      createdByEmail: currentUser.email,
      badge: document.getElementById("job-poster-type").value,
      category: document.getElementById("job-category").value,
      location: document.getElementById("job-location").value,
      rate: parseFloat(document.getElementById("job-rate").value),
      unit: document.getElementById("job-rate-unit").value,
      slotsNeeded: slotsVal,
      closing: closingVal,
      operatingTime: operatingTimeLabel,
      approvalStatus: "Pending Approval",
      rejectReason: "",
      desc: document.getElementById("job-desc").value.trim()
    };

    const jobs = getJobs();
    jobs.unshift(newJob);
    saveJobs(jobs);

    showToast("Submitted! Waiting for Admin approval before appearing on Find Jobs.");
    setTimeout(() => (window.location.href = "applications.php"), 1100);
  });
}

/* Login & Register Forms with Strict Account Validation */
function initAuthForms() {
  const regForm = document.getElementById("register-form");
  if (regForm) {
    regForm.addEventListener("submit", e => {
      e.preventDefault();
      const name = document.getElementById("reg-name").value.trim();
      const email = document.getElementById("reg-email").value.trim().toLowerCase();
      const password = document.getElementById("reg-password").value;
      const phone = document.getElementById("reg-phone").value.trim();
      const role = document.querySelector('input[name="role"]:checked')?.value || "student";

      const users = getRegisteredUsers();

      if (users.some(u => u.email === email)) {
        showToast("Email already registered! Please log in instead.");
        return;
      }

      users.push({
        name,
        email,
        password,
        phone,
        role,
        avatarColor: getRandomAvatarColor(),
        location: "UTeM Main Campus",
        skills: "",
        bio: ""
      });
      saveRegisteredUsers(users);

      showToast("Account created! Please log in with your new account.");
      setTimeout(() => {
        window.location.replace("login.php");
      }, 1000);
    });
  }

  const loginForm = document.getElementById("login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", e => {
      e.preventDefault();
      const email = document.getElementById("login-email").value.trim().toLowerCase();
      const password = document.getElementById("login-password").value;

      const users = getRegisteredUsers();
      const matchedUser = users.find(u => u.email === email);

      if (!matchedUser) {
        showToast("Account not found! Please register an account first.");
        return;
      }

      if (matchedUser.password !== password) {
        showToast("Incorrect password! Please try again.");
        return;
      }

      if (!matchedUser.avatarColor) {
        matchedUser.avatarColor = getRandomAvatarColor();
        saveRegisteredUsers(users);
      }

      localStorage.setItem("partigo_user", JSON.stringify(matchedUser));
      showToast(`Welcome back, ${matchedUser.name}!`);
      setTimeout(() => {
        if (matchedUser.role === "admin") {
          window.location.replace("admin.php");
        } else if (matchedUser.role === "employer") {
          window.location.replace("post-job.php");
        } else {
          window.location.replace("jobs.php");
        }
      }, 500);
    });
  }

  document.getElementById("forgot-password-link")?.addEventListener("click", e => {
    e.preventDefault();
    showToast("Please register a new account or check your saved password.");
  });
}

// Bootstraps UI state and page-specific controllers on DOM ready
document.addEventListener("DOMContentLoaded", () => {
  initNavbarAuth();
  initLanguage();
  enforceAuthGuard();
  initModalEvents();
  renderFeaturedJobs();
  initJobsPageControls();
  renderJobsBoard();
  renderApplicationsPage();
  renderAdminPage();
  initProfilePage();
  initPostJobForm();
  initAuthForms();
});

// Catch Back / Forward navigation (including BFCache)
window.addEventListener("pageshow", event => {
  refreshAuthStateUI();
  if (event.persisted) {
    const user = getCurrentUser();
    const path = window.location.pathname.toLowerCase();
    if (path.endsWith("admin.php") && (!user || user.role !== "admin")) {
      window.location.replace("login.php");
    } else if (!user && isAuthRequiredPage()) {
      window.location.replace("login.php");
    }
  }
});