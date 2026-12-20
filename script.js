(() => {
  "use strict";

  const STORAGE_KEY = "habits";
  const THEME_STORAGE_KEY = "habit-tracker-theme";
  const PROFILE_STORAGE_KEY = "habit-tracker-profile";
  const TOAST_DURATION_MS = 6000;
  const INSPECTOR_WEEKS = 12;
  const COMBINED_WEEKS = 26;
  const HERO_RING_CIRC = 2 * Math.PI * 40;   // 251.33
  const MOBILE_RING_CIRC = 2 * Math.PI * 23; // 144.51

  const THEMES = [
    {
      id: "porcelain",
      name: "Porcelain",
      tagline: "Clean studio",
      scheme: "light",
      swatchBg: "#ffffff",
      swatchAccent: "#059669",
      preview: { app: "#ffffff", rail: "#f6f6f4", card: "#ffffff", border: "#e4e4df", ink: "#111113", muted: "#a1a1aa", brand: "#059669" }
    },
    {
      id: "paper",
      name: "Warm Paper",
      tagline: "Editorial linen",
      scheme: "light",
      swatchBg: "#f6efe2",
      swatchAccent: "#c2532b",
      preview: { app: "#faf7f1", rail: "#f1eadc", card: "#fffdf9", border: "#dfd4c1", ink: "#1f1b16", muted: "#9e9283", brand: "#c2532b" }
    },
    {
      id: "nordic",
      name: "Nordic Frost",
      tagline: "Crisp cobalt",
      scheme: "light",
      swatchBg: "#eef4fa",
      swatchAccent: "#2563eb",
      preview: { app: "#f8fafc", rail: "#ecf2f8", card: "#ffffff", border: "#d5e0ec", ink: "#0f172a", muted: "#8da0b5", brand: "#2563eb" }
    },
    {
      id: "obsidian",
      name: "Obsidian",
      tagline: "Matte charcoal",
      scheme: "dark",
      swatchBg: "#16161a",
      swatchAccent: "#34d399",
      preview: { app: "#141416", rail: "#0f0f11", card: "#1e1e22", border: "#2c2c33", ink: "#f4f4f6", muted: "#6c6c78", brand: "#34d399" }
    },
    {
      id: "forest",
      name: "Forest Night",
      tagline: "Botanical pine",
      scheme: "dark",
      swatchBg: "#111b16",
      swatchAccent: "#4ade80",
      preview: { app: "#0f1613", rail: "#0a100d", card: "#18241e", border: "#25382e", ink: "#edf5ef", muted: "#64806f", brand: "#4ade80" }
    },
    {
      id: "midnight",
      name: "Midnight Ink",
      tagline: "Deep slate",
      scheme: "dark",
      swatchBg: "#111827",
      swatchAccent: "#38bdf8",
      preview: { app: "#0f141e", rail: "#0b0f17", card: "#182132", border: "#26334a", ink: "#f1f5f9", muted: "#667894", brand: "#38bdf8" }
    }
  ];

  const THEME_MAP = Object.fromEntries(THEMES.map((t) => [t.id, t]));

  const COLORS = [
    { id: "emerald", label: "Emerald" },
    { id: "coral", label: "Coral" },
    { id: "blue", label: "Blue" },
    { id: "amber", label: "Amber" },
    { id: "teal", label: "Teal" },
    { id: "rose", label: "Rose" },
    { id: "indigo", label: "Indigo" },
    { id: "slate", label: "Slate" }
  ];

  // Map v2 color ids seamlessly to v3 palette
  const LEGACY_COLOR_MAP = {
    forest: "emerald",
    terracotta: "coral",
    cobalt: "blue",
    ochre: "amber",
    teal: "teal",
    berry: "rose",
    olive: "emerald",
    charcoal: "slate"
  };

  const ICONS = {
    droplet: { label: "Hydration", paths: ["M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"] },
    book: { label: "Reading", paths: ["M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"] },
    flame: { label: "Streak", paths: ["M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"] },
    dumbbell: { label: "Workout", paths: ["m6.5 6.5 11 11", "m21 21-1-1", "m3 3 1 1", "m18 22 4-4", "m2 6 4-4", "m3 10 7-7", "m14 21 7-7"] },
    footprints: { label: "Walk & Run", paths: ["M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z", "M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"] },
    pen: { label: "Journal", paths: ["M12 20h9", "M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z"] },
    code: { label: "Coding", paths: ["m18 16 4-4-4-4", "m6 8-4 4 4 4", "m14.5 4-5 16"] },
    moon: { label: "Sleep", paths: ["M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"] },
    sun: { label: "Morning", paths: ["M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z", "M12 2v2", "M12 20v2", "m4.93 4.93 1.41 1.41", "m17.66 17.66 1.41 1.41", "M2 12h2", "M20 12h2", "m6.34 17.66-1.41 1.41", "m19.07 4.93-1.41 1.41"] },
    heart: { label: "Health", paths: ["M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"] },
    brain: { label: "Focus", paths: ["M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z", "M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"] },
    sparkles: { label: "Mindfulness", paths: ["m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z"] },
    music: { label: "Practice", paths: ["M9 18V5l12-2v13", "M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z", "M18 19a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"] },
    leaf: { label: "Nutrition", paths: ["M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z", "M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"] },
    clock: { label: "Routine", paths: ["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z", "M12 6v6l4 2"] },
    target: { label: "Goal", paths: ["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z", "M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z", "M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"] }
  };

  const ICON_IDS = Object.keys(ICONS);
  const UI_ICONS = {
    check: ["M20 6 9 17 4 12"],
    close: ["M18 6 6 18", "M6 6l12 12"],
    flame: ["M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"],
    user: ["M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", "M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"]
  };

  const WEEKDAYS = [
    { dow: 1, short: "M", name: "Mon" },
    { dow: 2, short: "T", name: "Tue" },
    { dow: 3, short: "W", name: "Wed" },
    { dow: 4, short: "T", name: "Thu" },
    { dow: 5, short: "F", name: "Fri" },
    { dow: 6, short: "S", name: "Sat" },
    { dow: 0, short: "S", name: "Sun" }
  ];
  const ALL_DAYS = [1, 2, 3, 4, 5, 6, 0];
  const WEEKDAY_ONLY = [1, 2, 3, 4, 5];
  const TIME_LABELS = { anytime: "Anytime", morning: "Morning", afternoon: "Afternoon", evening: "Evening" };

  const STARTER_PRESETS = [
    { name: "Morning Walk", cue: "Right after waking up", icon: "footprints", color: "coral", timeOfDay: "morning", goal: 1, unit: "", days: [...ALL_DAYS] },
    { name: "Hydrate", cue: "Keep bottle on desk", icon: "droplet", color: "blue", timeOfDay: "anytime", goal: 8, unit: "glasses", days: [...ALL_DAYS] },
    { name: "Deep Reading", cue: "Before bed, phone away", icon: "book", color: "emerald", timeOfDay: "evening", goal: 1, unit: "", days: [...ALL_DAYS] },
    { name: "Deep Work Blocks", cue: "No notifications for 45m", icon: "code", color: "teal", timeOfDay: "afternoon", goal: 3, unit: "blocks", days: [...WEEKDAY_ONLY] }
  ];

  // =========================================================================
  // DOM References
  // =========================================================================
  const themeMeta = document.querySelector('meta[name="color-scheme"]');
  const openThemeModalBtn = document.getElementById("openThemeModalBtn");
  const activeThemeLabel = document.getElementById("activeThemeLabel");
  const sidebarThemeSwatches = document.getElementById("sidebarThemeSwatches");
  const mobileThemeBtn = document.getElementById("mobileThemeBtn");

  const profileBtn = document.getElementById("profileBtn");
  const profileAvatar = document.getElementById("profileAvatar");
  const profileName = document.getElementById("profileName");
  const profileMotto = document.getElementById("profileMotto");
  const mobileProfileBtn = document.getElementById("mobileProfileBtn");
  const mobileProfileAvatar = document.getElementById("mobileProfileAvatar");

  const sidebarNewBtn = document.getElementById("sidebarNewBtn");
  const headerNewBtn = document.getElementById("headerNewBtn");
  const mobileFabBtn = document.getElementById("mobileFabBtn");

  const navItems = Array.from(document.querySelectorAll(".nav-item[data-nav]"));
  const timeNavItems = Array.from(document.querySelectorAll(".nav-item[data-time-nav]"));
  const mobileNavBtns = Array.from(document.querySelectorAll(".bottom-nav-btn"));
  const mobileTimeChips = Array.from(document.querySelectorAll(".time-chip"));

  const navCountToday = document.getElementById("navCountToday");
  const navCountMorning = document.getElementById("navCountMorning");
  const navCountAfternoon = document.getElementById("navCountAfternoon");
  const navCountEvening = document.getElementById("navCountEvening");
  const navCountAnytime = document.getElementById("navCountAnytime");
  const sidebarStreakVal = document.getElementById("sidebarStreakVal");
  const sidebarMiniFill = document.getElementById("sidebarMiniFill");
  const sidebarStreakSub = document.getElementById("sidebarStreakSub");

  const viewToday = document.getElementById("viewToday");
  const viewInsights = document.getElementById("viewInsights");

  const eyebrowDate = document.getElementById("eyebrowDate");
  const workspaceHeading = document.getElementById("workspaceHeading");
  const workspaceMotto = document.getElementById("workspaceMotto");
  const jumpTodayBtn = document.getElementById("jumpTodayBtn");
  const undoToolbarBtn = document.getElementById("undoToolbarBtn");
  const pendingToggleBtn = document.getElementById("pendingToggleBtn");

  const prevWeekBtn = document.getElementById("prevWeekBtn");
  const nextWeekBtn = document.getElementById("nextWeekBtn");
  const weekStrip = document.getElementById("weekStrip");

  const mobileRingCircle = document.getElementById("mobileRingCircle");
  const mobileRingPct = document.getElementById("mobileRingPct");
  const mobileProgressTitle = document.getElementById("mobileProgressTitle");
  const mobileProgressSub = document.getElementById("mobileProgressSub");

  const quickAddForm = document.getElementById("quickAddForm");
  const quickAddInput = document.getElementById("quickAddInput");
  const quickCustomizeBtn = document.getElementById("quickCustomizeBtn");

  const feedHeader = document.getElementById("feedHeader");
  const feedSectionLabel = document.getElementById("feedSectionLabel");
  const feedWeekLabels = document.getElementById("feedWeekLabels");
  const habitFeed = document.getElementById("habitFeed");
  const emptyState = document.getElementById("emptyState");

  const heroRingBox = document.getElementById("heroRingBox");
  const heroRingCircle = document.getElementById("heroRingCircle");
  const heroPercent = document.getElementById("heroPercent");
  const heroRingLabel = document.getElementById("heroRingLabel");
  const dailyCardTitle = document.getElementById("dailyCardTitle");
  const dailyCardSubtitle = document.getElementById("dailyCardSubtitle");
  const dailySparkline = document.getElementById("dailySparkline");
  const inspectorDetail = document.getElementById("inspectorDetail");

  const insightsKpis = document.getElementById("insightsKpis");
  const combinedCaption = document.getElementById("combinedCaption");
  const combinedMonths = document.getElementById("combinedMonths");
  const combinedGrid = document.getElementById("combinedGrid");
  const rhythmBars = document.getElementById("rhythmBars");
  const breakdownList = document.getElementById("breakdownList");
  const exportDataBtn = document.getElementById("exportDataBtn");
  const importDataBtn = document.getElementById("importDataBtn");
  const importFileInput = document.getElementById("importFileInput");
  const clearAllBtn = document.getElementById("clearAllBtn");

  const detailDialog = document.getElementById("detailDialog");
  const mobileDetailContent = document.getElementById("mobileDetailContent");

  const habitModal = document.getElementById("habitModal");
  const habitModalForm = document.getElementById("habitModalForm");
  const habitModalTitle = document.getElementById("habitModalTitle");
  const closeHabitModalBtn = document.getElementById("closeHabitModalBtn");
  const cancelHabitModalBtn = document.getElementById("cancelHabitModalBtn");
  const saveHabitModalBtn = document.getElementById("saveHabitModalBtn");
  const modalDeleteBtn = document.getElementById("modalDeleteBtn");
  const modalPreview = document.getElementById("modalPreview");
  const previewIconTile = document.getElementById("previewIconTile");
  const previewName = document.getElementById("previewName");
  const previewMeta = document.getElementById("previewMeta");
  const modalHabitName = document.getElementById("modalHabitName");
  const modalHabitCue = document.getElementById("modalHabitCue");
  const modalNameError = document.getElementById("modalNameError");
  const colorPicker = document.getElementById("colorPicker");
  const iconPicker = document.getElementById("iconPicker");
  const timePicker = document.getElementById("timePicker");
  const goalDecBtn = document.getElementById("goalDecBtn");
  const goalIncBtn = document.getElementById("goalIncBtn");
  const goalValueText = document.getElementById("goalValueText");
  const modalHabitUnit = document.getElementById("modalHabitUnit");
  const schedulePicker = document.getElementById("schedulePicker");
  const presetEveryDay = document.getElementById("presetEveryDay");
  const presetWeekdays = document.getElementById("presetWeekdays");

  const clearDialog = document.getElementById("clearDialog");
  const clearDialogDesc = document.getElementById("clearDialogDesc");

  const themeModal = document.getElementById("themeModal");
  const closeThemeModalBtn = document.getElementById("closeThemeModalBtn");
  const doneThemeModalBtn = document.getElementById("doneThemeModalBtn");
  const themeGridLight = document.getElementById("themeGridLight");
  const themeGridDark = document.getElementById("themeGridDark");
  const matchSystemThemeBtn = document.getElementById("matchSystemThemeBtn");
  const matchSystemThemeLabel = document.getElementById("matchSystemThemeLabel");

  const profileModal = document.getElementById("profileModal");
  const profileModalForm = document.getElementById("profileModalForm");
  const closeProfileModalBtn = document.getElementById("closeProfileModalBtn");
  const cancelProfileModalBtn = document.getElementById("cancelProfileModalBtn");
  const resetProfileBtn = document.getElementById("resetProfileBtn");
  const profilePreviewAvatar = document.getElementById("profilePreviewAvatar");
  const profilePreviewGreeting = document.getElementById("profilePreviewGreeting");
  const profilePreviewMotto = document.getElementById("profilePreviewMotto");
  const profileNameInput = document.getElementById("profileNameInput");
  const profileMottoInput = document.getElementById("profileMottoInput");
  const profileColorPicker = document.getElementById("profileColorPicker");

  const undoToast = document.getElementById("undoToast");
  const toastMessage = document.getElementById("toastMessage");
  const toastUndoBtn = document.getElementById("toastUndoBtn");
  const toastCloseBtn = document.getElementById("toastCloseBtn");
  const celebrationLayer = document.getElementById("celebrationLayer");
  const srAnnouncer = document.getElementById("srAnnouncer");

  // =========================================================================
  // Date Utilities (Timezone-safe Local YYYY-MM-DD)
  // =========================================================================
  function getDateKey(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
  function parseDateKey(key) {
    const [y, m, d] = key.split("-").map(Number);
    return new Date(y, m - 1, d);
  }
  function shiftDate(date, delta) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate() + delta);
  }
  function getMondayOfWeek(date) {
    const day = date.getDay();
    return shiftDate(date, day === 0 ? -6 : 1 - day);
  }
  function formatShortDate(date) {
    return date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
  }
  function formatLongDate(date) {
    return date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  }

  // =========================================================================
  // State & Schema Migration
  // =========================================================================
  let todayKey = getDateKey(new Date());
  let selectedDateKey = todayKey;
  let weekAnchorMonday = getMondayOfWeek(new Date());
  let activeView = "today"; // "today" | "insights"
  let timeFilter = "all";   // "all" | "morning" | "afternoon" | "evening" | "anytime"
  let pendingOnly = false;
  let selectedHabitId = null;
  let undoState = null;
  let toastTimer = null;
  let toastPaused = false;
  let lastTriggerEl = null;

  let modalDraft = createEmptyDraft();
  let modalEditingId = null;

  let habits = loadHabits();
  if (habits.length > 0) selectedHabitId = habits[0].id;

  function createEmptyDraft() {
    return {
      name: "",
      cue: "",
      icon: "flame",
      color: "emerald",
      timeOfDay: "anytime",
      goal: 1,
      unit: "",
      days: [...ALL_DAYS]
    };
  }

  function inferMetaFromName(name, fallbackIdx) {
    const lower = name.toLowerCase();
    if (/water|hydrat|drink|minum/.test(lower)) return { icon: "droplet", color: "blue" };
    if (/read|book|baca|study|belajar/.test(lower)) return { icon: "book", color: "emerald" };
    if (/walk|run|jog|jalan|lari|step/.test(lower)) return { icon: "footprints", color: "coral" };
    if (/gym|lift|workout|pushup|olahraga|exercise/.test(lower)) return { icon: "dumbbell", color: "amber" };
    if (/code|coding|program|dev|commit|build/.test(lower)) return { icon: "code", color: "teal" };
    if (/sleep|bed|tidur|night/.test(lower)) return { icon: "moon", color: "indigo" };
    if (/journal|write|tulis|note|diary/.test(lower)) return { icon: "pen", color: "rose" };
    if (/meditat|breath|mindful|yoga/.test(lower)) return { icon: "sparkles", color: "indigo" };
    if (/music|guitar|piano|practice/.test(lower)) return { icon: "music", color: "rose" };
    if (/eat|fruit|salad|makan|vitamin/.test(lower)) return { icon: "leaf", color: "emerald" };
    return {
      icon: ICON_IDS[fallbackIdx % ICON_IDS.length],
      color: COLORS[fallbackIdx % COLORS.length].id
    };
  }

  function normalizeHabit(item, idx) {
    if (!item || typeof item.name !== "string" || !item.name.trim()) return null;

    const id = item.id != null ? String(item.id) : `h_${Date.now()}_${idx}`;
    const name = item.name.trim().slice(0, 60);
    const cue = typeof item.cue === "string" ? item.cue.trim().slice(0, 48) : "";
    const inferred = inferMetaFromName(name, idx);

    let color = inferred.color;
    if (COLORS.some((c) => c.id === item.color)) {
      color = item.color;
    } else if (LEGACY_COLOR_MAP[item.color]) {
      color = LEGACY_COLOR_MAP[item.color];
    }

    const icon = ICONS[item.icon] ? item.icon : inferred.icon;
    const timeOfDay = TIME_LABELS[item.timeOfDay] ? item.timeOfDay : "anytime";
    const goal = Number.isInteger(item.goal) && item.goal >= 1 && item.goal <= 20 ? item.goal : 1;
    const unit = typeof item.unit === "string" ? item.unit.trim().slice(0, 16) : "";
    const days = Array.isArray(item.days) && item.days.length > 0
      ? Array.from(new Set(item.days.filter((d) => Number.isInteger(d) && d >= 0 && d <= 6)))
      : [...ALL_DAYS];
    const createdAt = typeof item.createdAt === "string" && /^\d{4}-\d{2}-\d{2}$/.test(item.createdAt)
      ? item.createdAt
      : todayKey;

    const logs = {};
    if (item.logs && typeof item.logs === "object" && !Array.isArray(item.logs)) {
      for (const [k, v] of Object.entries(item.logs)) {
        if (/^\d{4}-\d{2}-\d{2}$/.test(k) && typeof v === "number" && v > 0) {
          logs[k] = Math.min(20, Math.floor(v));
        }
      }
    } else if (item.history && typeof item.history === "object" && !Array.isArray(item.history)) {
      for (const [k, v] of Object.entries(item.history)) {
        if (/^\d{4}-\d{2}-\d{2}$/.test(k) && v === true) logs[k] = goal;
      }
    } else if (item.completed === true) {
      logs[todayKey] = goal;
    }

    return {
      id, name, cue, icon, color, timeOfDay, goal, unit,
      days: days.length > 0 ? days : [...ALL_DAYS],
      createdAt, logs
    };
  }

  function loadHabits() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.map((item, idx) => normalizeHabit(item, idx)).filter(Boolean);
    } catch (_) {
      return [];
    }
  }

  function persistHabits() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
    } catch (_) {}
  }

  function cloneHabits(list) {
    return list.map((h) => ({ ...h, days: [...h.days], logs: { ...h.logs } }));
  }

  // =========================================================================
  // Habit Math (Streaks, Ratios, Backfill-Aware Consistency)
  // =========================================================================
  function isScheduledOn(habit, date) { return habit.days.includes(date.getDay()); }
  function getLogCount(habit, dateKey) { return habit.logs[dateKey] || 0; }
  function isCompletedOn(habit, dateKey) { return getLogCount(habit, dateKey) >= habit.goal; }
  function getCompletionRatio(habit, dateKey) { return Math.min(1, getLogCount(habit, dateKey) / habit.goal); }

  function getLevel(habit, dateKey) {
    const r = getCompletionRatio(habit, dateKey);
    if (r <= 0) return 0;
    if (r < 0.5) return 1;
    if (r < 1) return 2;
    return 3;
  }

  function getCurrentStreak(habit) {
    const today = parseDateKey(todayKey);
    let cursor = isScheduledOn(habit, today) && !isCompletedOn(habit, todayKey)
      ? shiftDate(today, -1)
      : today;
    let streak = 0;

    for (let i = 0; i < 365; i += 1) {
      const key = getDateKey(cursor);
      if (isCompletedOn(habit, key)) streak += 1;
      else if (isScheduledOn(habit, cursor)) break;
      cursor = shiftDate(cursor, -1);
    }
    return streak;
  }

  function getBestStreak(habit) {
    const keys = Object.keys(habit.logs).filter((k) => habit.logs[k] >= habit.goal).sort();
    if (keys.length === 0) return 0;
    const first = parseDateKey(keys[0]);
    const last = parseDateKey(todayKey);
    let best = 0;
    let run = 0;
    let cursor = first;

    for (let guard = 0; guard < 1500 && cursor <= last; guard += 1) {
      const key = getDateKey(cursor);
      if (isCompletedOn(habit, key)) {
        run += 1;
        if (run > best) best = run;
      } else if (isScheduledOn(habit, cursor)) {
        run = 0;
      }
      cursor = shiftDate(cursor, 1);
    }
    return best;
  }

  function getMonthlyConsistency(habit) {
    const today = parseDateKey(todayKey);
    const windowStart = shiftDate(today, -29);
    let earliest = parseDateKey(habit.createdAt);

    for (const key of Object.keys(habit.logs)) {
      if (habit.logs[key] > 0) {
        const d = parseDateKey(key);
        if (d < earliest) earliest = d;
      }
    }

    const start = earliest > windowStart ? earliest : windowStart;
    let scheduled = 0;
    let done = 0;

    for (let cursor = start; cursor <= today; cursor = shiftDate(cursor, 1)) {
      const key = getDateKey(cursor);
      if (isScheduledOn(habit, cursor)) {
        scheduled += 1;
        if (isCompletedOn(habit, key)) done += 1;
      } else if (isCompletedOn(habit, key)) {
        scheduled += 1;
        done += 1;
      }
    }
    return scheduled === 0 ? 0 : Math.round((done / scheduled) * 100);
  }

  function getDayProgress(dateKey) {
    const date = parseDateKey(dateKey);
    const scheduled = habits.filter((h) => isScheduledOn(h, date));
    const list = scheduled.length > 0 ? scheduled : habits;
    if (list.length === 0) return { total: 0, done: 0, percent: 0 };
    const done = list.filter((h) => isCompletedOn(h, dateKey)).length;
    const fractional = list.reduce((sum, h) => sum + getCompletionRatio(h, dateKey), 0);
    return {
      total: list.length,
      done,
      percent: Math.round((fractional / list.length) * 100)
    };
  }

  function formatSchedule(days) {
    if (days.length === 7) return "Daily";
    const sorted = [...days].sort((a, b) => a - b);
    if (sorted.length === 5 && sorted.every((d, i) => d === i + 1)) return "Weekdays";
    if (sorted.length === 2 && sorted[0] === 0 && sorted[1] === 6) return "Weekends";
    return WEEKDAYS.filter((w) => days.includes(w.dow)).map((w) => w.name).join(", ");
  }

  // =========================================================================
  // Safe SVG Builder & Micro Celebration
  // =========================================================================
  function createIconSvg(paths, className = "icon", strokeWidth = "2") {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", strokeWidth);
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("class", className);
    for (const d of paths) {
      const path = document.createElementNS(ns, "path");
      path.setAttribute("d", d);
      svg.appendChild(path);
    }
    return svg;
  }

  function triggerCelebrationBurst() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const palette = ["#059669", "#34d399", "#2563eb", "#ea580c", "#d97706", "#0d9488"];
    const originX = window.innerWidth * 0.5;
    const originY = window.innerHeight * 0.25;

    for (let i = 0; i < 24; i += 1) {
      const dot = document.createElement("span");
      dot.className = "confetti-dot";
      dot.style.left = `${originX}px`;
      dot.style.top = `${originY}px`;
      dot.style.backgroundColor = palette[i % palette.length];
      const angle = (Math.PI * 2 * i) / 24 + (Math.random() * 0.35 - 0.17);
      const dist = 60 + Math.random() * 130;
      dot.style.setProperty("--dx", `${Math.round(Math.cos(angle) * dist)}px`);
      dot.style.setProperty("--dy", `${Math.round(Math.sin(angle) * dist + 45)}px`);
      dot.style.setProperty("--rot", `${Math.round((Math.random() - 0.5) * 320)}deg`);
      celebrationLayer.appendChild(dot);
      window.setTimeout(() => dot.remove(), 1000);
    }
  }

  // =========================================================================
  // Theme Management (6 Curated Themes + System Follow + Legacy Migration)
  // =========================================================================
  const darkMediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

  function normalizeThemeId(raw) {
    if (raw === "light") return "porcelain";
    if (raw === "dark") return "obsidian";
    return raw && THEME_MAP[raw] ? raw : null;
  }

  function getStoredTheme() {
    try {
      return normalizeThemeId(localStorage.getItem(THEME_STORAGE_KEY));
    } catch (_) {
      return null;
    }
  }

  function getEffectiveThemeId(stored = getStoredTheme()) {
    return stored ?? (darkMediaQuery.matches ? "obsidian" : "porcelain");
  }

  function syncThemeUi(stored = getStoredTheme()) {
    const effectiveId = getEffectiveThemeId(stored);
    const isSystem = stored === null;
    const systemLabel = darkMediaQuery.matches ? "Dark" : "Light";

    if (activeThemeLabel) {
      activeThemeLabel.textContent = isSystem ? "System" : THEME_MAP[effectiveId].name;
    }

    for (const btn of sidebarThemeSwatches.querySelectorAll(".theme-dot-btn")) {
      btn.setAttribute("aria-checked", String(btn.dataset.themeId === effectiveId));
    }

    for (const card of document.querySelectorAll(".theme-card")) {
      card.setAttribute("aria-checked", String(!isSystem && card.dataset.themeId === effectiveId));
    }

    if (matchSystemThemeBtn) {
      matchSystemThemeBtn.setAttribute("aria-pressed", String(isSystem));
    }
    if (matchSystemThemeLabel) {
      matchSystemThemeLabel.textContent = isSystem ? `Following system (${systemLabel})` : "Match system";
    }
  }

  function applyTheme(themeId, { persist = true, silent = false } = {}) {
    const normalized = normalizeThemeId(themeId);

    if (normalized) {
      document.documentElement.dataset.theme = normalized;
      if (themeMeta) themeMeta.content = THEME_MAP[normalized].scheme;
      if (persist) {
        try { localStorage.setItem(THEME_STORAGE_KEY, normalized); } catch (_) {}
      }
      syncThemeUi(normalized);
      if (!silent) announce(`Switched to ${THEME_MAP[normalized].name} theme.`);
    } else {
      delete document.documentElement.dataset.theme;
      if (themeMeta) themeMeta.content = "light dark";
      if (persist) {
        try { localStorage.removeItem(THEME_STORAGE_KEY); } catch (_) {}
      }
      syncThemeUi(null);
      if (!silent) announce("Theme set to match system preference.");
    }
  }

  function createThemePreviewCard(theme) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "theme-card";
    card.setAttribute("role", "radio");
    card.dataset.themeId = theme.id;
    card.setAttribute("aria-label", `${theme.name} — ${theme.tagline}`);

    const mini = document.createElement("div");
    mini.className = "theme-mini-app";
    mini.setAttribute("aria-hidden", "true");
    mini.style.setProperty("--p-app", theme.preview.app);
    mini.style.setProperty("--p-rail", theme.preview.rail);
    mini.style.setProperty("--p-card", theme.preview.card);
    mini.style.setProperty("--p-border", theme.preview.border);
    mini.style.setProperty("--p-ink", theme.preview.ink);
    mini.style.setProperty("--p-muted", theme.preview.muted);
    mini.style.setProperty("--p-brand", theme.preview.brand);

    const rail = document.createElement("div");
    rail.className = "theme-mini-rail";
    const brandSq = document.createElement("span");
    brandSq.className = "theme-mini-brand";
    const nav1 = document.createElement("span");
    nav1.className = "theme-mini-nav";
    const nav2 = document.createElement("span");
    nav2.className = "theme-mini-nav";
    nav2.style.inlineSize = "62%";
    rail.append(brandSq, nav1, nav2);

    const main = document.createElement("div");
    main.className = "theme-mini-main";
    const top = document.createElement("div");
    top.className = "theme-mini-bar-top";
    const ttl = document.createElement("span");
    ttl.className = "theme-mini-title";
    const pill = document.createElement("span");
    pill.className = "theme-mini-pill";
    top.append(ttl, pill);

    const row1 = document.createElement("div");
    row1.className = "theme-mini-row";
    const chk1 = document.createElement("span");
    chk1.className = "theme-mini-check";
    const ln1 = document.createElement("span");
    ln1.className = "theme-mini-line";
    row1.append(chk1, ln1);

    const row2 = document.createElement("div");
    row2.className = "theme-mini-row";
    const chk2 = document.createElement("span");
    chk2.className = "theme-mini-check theme-mini-check--empty";
    const ln2 = document.createElement("span");
    ln2.className = "theme-mini-line";
    ln2.style.inlineSize = "48%";
    row2.append(chk2, ln2);

    main.append(top, row1, row2);
    mini.append(rail, main);

    const foot = document.createElement("div");
    foot.className = "theme-card-foot";
    const copy = document.createElement("div");
    copy.className = "theme-card-copy";
    const nameEl = document.createElement("strong");
    nameEl.textContent = theme.name;
    const tagEl = document.createElement("span");
    tagEl.textContent = theme.tagline;
    copy.append(nameEl, tagEl);

    const checkBadge = document.createElement("span");
    checkBadge.className = "theme-active-check";
    checkBadge.setAttribute("aria-hidden", "true");
    checkBadge.appendChild(createIconSvg(UI_ICONS.check, "icon icon--xs", "2.8"));

    foot.append(copy, checkBadge);
    card.append(mini, foot);

    card.addEventListener("click", () => applyTheme(theme.id));
    return card;
  }

  function buildThemePickers() {
    sidebarThemeSwatches.replaceChildren();
    themeGridLight.replaceChildren();
    themeGridDark.replaceChildren();

    for (const theme of THEMES) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "theme-dot-btn";
      dot.setAttribute("role", "radio");
      dot.dataset.themeId = theme.id;
      dot.title = `${theme.name} (${theme.tagline})`;
      dot.setAttribute("aria-label", `Switch to ${theme.name} theme`);
      dot.style.setProperty("--sw-bg", theme.swatchBg);
      dot.style.setProperty("--sw-accent", theme.swatchAccent);
      dot.addEventListener("click", () => applyTheme(theme.id));
      sidebarThemeSwatches.appendChild(dot);

      const card = createThemePreviewCard(theme);
      if (theme.scheme === "light") themeGridLight.appendChild(card);
      else themeGridDark.appendChild(card);
    }

    syncThemeUi(getStoredTheme());
  }

  function openThemeModal() {
    hideToast(false);
    syncThemeUi(getStoredTheme());
    themeModal.showModal();
  }

  openThemeModalBtn.addEventListener("click", openThemeModal);
  mobileThemeBtn.addEventListener("click", openThemeModal);
  closeThemeModalBtn.addEventListener("click", () => themeModal.close());
  doneThemeModalBtn.addEventListener("click", () => themeModal.close());
  matchSystemThemeBtn.addEventListener("click", () => applyTheme(null));

  darkMediaQuery.addEventListener("change", () => {
    if (getStoredTheme() === null) syncThemeUi(null);
  });

  // =========================================================================
  // Local Personal Profile (Zero-Friction, Stored Locally in Browser)
  // =========================================================================
  function normalizeProfile(raw) {
    if (!raw || typeof raw !== "object") return { name: "", motto: "", color: "emerald" };
    const name = typeof raw.name === "string" ? raw.name.trim().slice(0, 28) : "";
    const motto = typeof raw.motto === "string" ? raw.motto.trim().slice(0, 48) : "";
    const color = COLORS.some((c) => c.id === raw.color) ? raw.color : "emerald";
    return { name, motto, color };
  }

  function loadProfile() {
    try {
      const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
      if (!raw) return normalizeProfile(null);
      return normalizeProfile(JSON.parse(raw));
    } catch (_) {
      return normalizeProfile(null);
    }
  }

  function persistProfile() {
    try {
      if (!profile.name && !profile.motto && profile.color === "emerald") {
        localStorage.removeItem(PROFILE_STORAGE_KEY);
      } else {
        localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
      }
    } catch (_) {}
  }

  let profile = loadProfile();
  let profileDraft = { ...profile };

  function getGreetingPrefix() {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 18) return "Good afternoon";
    return "Good evening";
  }

  function getProfileInitials(name) {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "";
    if (parts.length === 1) return parts[0].slice(0, 1).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }

  function renderAvatarInto(el, prof) {
    el.style.setProperty("--p-color", `var(--c-${prof.color})`);
    el.style.setProperty("--p-tint", `var(--c-${prof.color}-tint)`);
    if (prof.name) {
      el.classList.add("is-named");
      el.textContent = getProfileInitials(prof.name);
    } else {
      el.classList.remove("is-named");
      el.replaceChildren(createIconSvg(UI_ICONS.user, "icon icon--sm", "2"));
    }
  }

  function renderProfileUi() {
    renderAvatarInto(profileAvatar, profile);
    renderAvatarInto(mobileProfileAvatar, profile);

    profileName.textContent = profile.name || "Personalize";
    profileMotto.textContent = profile.motto || (profile.name ? "Local profile" : "Local profile · Set name");
  }

  function buildProfileColorPicker() {
    profileColorPicker.replaceChildren();
    for (const c of COLORS) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "swatch-btn";
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-label", c.label);
      btn.dataset.color = c.id;
      btn.style.setProperty("--sw", `var(--c-${c.id})`);
      btn.addEventListener("click", () => {
        profileDraft.color = c.id;
        syncProfilePreview();
      });
      profileColorPicker.appendChild(btn);
    }
  }

  function syncProfilePreview() {
    const cleanName = profileDraft.name.trim();
    const cleanMotto = profileDraft.motto.trim();
    renderAvatarInto(profilePreviewAvatar, { name: cleanName, motto: cleanMotto, color: profileDraft.color });
    profilePreviewGreeting.textContent = cleanName ? `${getGreetingPrefix()}, ${cleanName}` : `${getGreetingPrefix()}`;
    profilePreviewMotto.textContent = cleanMotto || "Your personal habit workspace";

    for (const btn of profileColorPicker.querySelectorAll(".swatch-btn")) {
      btn.setAttribute("aria-checked", String(btn.dataset.color === profileDraft.color));
    }
  }

  function openProfileModal() {
    hideToast(false);
    profileDraft = { ...profile };
    profileNameInput.value = profileDraft.name;
    profileMottoInput.value = profileDraft.motto;
    resetProfileBtn.hidden = !profile.name && !profile.motto && profile.color === "emerald";
    syncProfilePreview();
    profileModal.showModal();
    profileNameInput.focus();
  }

  profileBtn.addEventListener("click", openProfileModal);
  mobileProfileBtn.addEventListener("click", openProfileModal);
  closeProfileModalBtn.addEventListener("click", () => profileModal.close("cancel"));
  cancelProfileModalBtn.addEventListener("click", () => profileModal.close("cancel"));

  profileNameInput.addEventListener("input", () => {
    profileDraft.name = profileNameInput.value;
    syncProfilePreview();
  });

  profileMottoInput.addEventListener("input", () => {
    profileDraft.motto = profileMottoInput.value;
    syncProfilePreview();
  });

  resetProfileBtn.addEventListener("click", () => {
    profile = normalizeProfile(null);
    persistProfile();
    profileModal.close("reset");
    renderAll();
    showToast("Local profile cleared.");
  });

  profileModalForm.addEventListener("submit", (e) => {
    e.preventDefault();
    profile = normalizeProfile(profileDraft);
    persistProfile();
    profileModal.close("saved");
    renderAll();
    showToast(profile.name ? `Welcome, ${profile.name}!` : "Profile updated.");
  });

  window.addEventListener("storage", (e) => {
    if (e.key === THEME_STORAGE_KEY) applyTheme(getStoredTheme(), { persist: false, silent: true });
    if (e.key === PROFILE_STORAGE_KEY) {
      profile = loadProfile();
      renderAll();
    }
    if (e.key === STORAGE_KEY) {
      habits = loadHabits();
      renderAll();
    }
  });

  // =========================================================================
  // Announcements, Dialogs & Toast
  // =========================================================================
  function announce(msg) {
    if (typeof document.ariaNotify === "function") {
      try { document.ariaNotify(msg); return; } catch (_) {}
    }
    srAnnouncer.textContent = "";
    window.requestAnimationFrame(() => { srAnnouncer.textContent = msg; });
  }

  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const outside = (e, dlg) => {
      const r = dlg.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    for (const dlg of [habitModal, detailDialog, clearDialog, themeModal, profileModal]) {
      let downOut = false;
      dlg.addEventListener("pointerdown", (e) => { downOut = outside(e, dlg); });
      dlg.addEventListener("pointerup", (e) => { if (downOut && outside(e, dlg)) dlg.close("cancel"); });
    }
  }

  const supportsPopover = Object.hasOwn(HTMLElement.prototype, "popover");

  function showToast(msg, { showUndo = false, triggerEl = null } = {}) {
    lastTriggerEl = triggerEl;
    toastMessage.textContent = msg;
    toastUndoBtn.hidden = !showUndo;
    if (supportsPopover) {
      if (!undoToast.matches(":popover-open")) undoToast.showPopover();
    } else {
      undoToast.classList.add(":popover-open");
    }
    announce(showUndo ? `${msg}. Actions available.` : msg);
    scheduleToastDismiss();
  }

  function hideToast(restoreFocus = false) {
    clearTimeout(toastTimer);
    toastTimer = null;
    if (supportsPopover) {
      if (undoToast.matches(":popover-open")) undoToast.hidePopover();
    } else {
      undoToast.classList.remove(":popover-open");
    }
    if (restoreFocus && lastTriggerEl && document.contains(lastTriggerEl)) lastTriggerEl.focus();
  }

  function scheduleToastDismiss() {
    clearTimeout(toastTimer);
    if (!toastPaused) toastTimer = window.setTimeout(() => hideToast(false), TOAST_DURATION_MS);
  }

  undoToast.addEventListener("pointerenter", () => { toastPaused = true; clearTimeout(toastTimer); });
  undoToast.addEventListener("pointerleave", () => { toastPaused = false; scheduleToastDismiss(); });
  undoToast.addEventListener("focusin", () => { toastPaused = true; clearTimeout(toastTimer); });
  undoToast.addEventListener("focusout", (e) => {
    if (!undoToast.contains(e.relatedTarget)) { toastPaused = false; scheduleToastDismiss(); }
  });
  toastCloseBtn.addEventListener("click", () => hideToast(true));

  // =========================================================================
  // Core Habit Mutations
  // =========================================================================
  function stepHabitLog(habitId, dateKey, delta) {
    if (dateKey > todayKey) return;
    const habit = habits.find((h) => h.id === habitId);
    if (!habit) return;

    const prevDayPct = dateKey === todayKey ? getDayProgress(todayKey).percent : null;
    const current = getLogCount(habit, dateKey);
    const next = delta === "toggle-or-step"
      ? (habit.goal === 1 ? (current >= 1 ? 0 : 1) : (current >= habit.goal ? 0 : current + 1))
      : Math.max(0, Math.min(habit.goal, current + delta));

    if (next <= 0) delete habit.logs[dateKey];
    else habit.logs[dateKey] = next;

    persistHabits();
    renderAll();

    if (dateKey === todayKey && prevDayPct !== null && prevDayPct < 100 && getDayProgress(todayKey).percent === 100) {
      triggerCelebrationBurst();
      showToast("All scheduled habits completed today!");
    }

    if (detailDialog.open && selectedHabitId === habitId) {
      renderHabitDetailInto(mobileDetailContent, habit, true);
    }
  }

  function addQuickHabit(rawName) {
    const clean = rawName.trim().slice(0, 60);
    if (!clean) return;
    if (habits.some((h) => h.name.toLowerCase() === clean.toLowerCase())) {
      showToast(`"${clean}" is already in your habits.`);
      return;
    }

    const inferred = inferMetaFromName(clean, habits.length);
    const habit = {
      id: `h_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      name: clean,
      cue: "",
      icon: inferred.icon,
      color: inferred.color,
      timeOfDay: timeFilter !== "all" ? timeFilter : "anytime",
      goal: 1,
      unit: "",
      days: [...ALL_DAYS],
      createdAt: todayKey,
      logs: {}
    };

    habits.unshift(habit);
    selectedHabitId = habit.id;
    persistHabits();
    quickAddInput.value = "";
    renderAll();
    announce(`Added "${clean}".`);
  }

  function addStarterPreset(preset) {
    if (habits.some((h) => h.name.toLowerCase() === preset.name.toLowerCase())) {
      showToast(`"${preset.name}" is already in your habits.`);
      return;
    }
    const habit = {
      id: `h_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      ...preset,
      days: [...preset.days],
      createdAt: todayKey,
      logs: {}
    };
    habits.unshift(habit);
    selectedHabitId = habit.id;
    persistHabits();
    renderAll();
    announce(`Added "${habit.name}".`);
  }

  function deleteHabit(id, triggerEl) {
    const target = habits.find((h) => h.id === id);
    if (!target) return;
    undoState = { snapshot: cloneHabits(habits), message: `Removed "${target.name}"` };
    habits = habits.filter((h) => h.id !== id);
    if (selectedHabitId === id) selectedHabitId = habits[0]?.id ?? null;
    if (detailDialog.open) detailDialog.close();
    persistHabits();
    renderAll();
    showToast(undoState.message, { showUndo: true, triggerEl });
  }

  function clearAllHabits() {
    if (habits.length === 0) return;
    const count = habits.length;
    undoState = {
      snapshot: cloneHabits(habits),
      message: `Cleared ${count} ${count === 1 ? "habit" : "habits"}`
    };
    habits = [];
    selectedHabitId = null;
    persistHabits();
    renderAll();
    showToast(undoState.message, { showUndo: true, triggerEl: sidebarNewBtn });
  }

  function performUndo() {
    if (!undoState) return;
    habits = cloneHabits(undoState.snapshot);
    if (undoState.profileSnapshot) {
      profile = normalizeProfile(undoState.profileSnapshot);
      persistProfile();
    }
    if ("themeSnapshot" in undoState) {
      applyTheme(undoState.themeSnapshot, { persist: true, silent: true });
    }
    undoState = null;
    if (!habits.some((h) => h.id === selectedHabitId)) selectedHabitId = habits[0]?.id ?? null;
    persistHabits();
    hideToast(false);
    renderAll();
    announce("Restored previous state.");
  }

  // =========================================================================
  // Habit Builder / Editor Modal
  // =========================================================================
  function buildModalPickers() {
    colorPicker.replaceChildren();
    for (const c of COLORS) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "swatch-btn";
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-label", c.label);
      btn.dataset.color = c.id;
      btn.style.setProperty("--sw", `var(--c-${c.id})`);
      btn.addEventListener("click", () => { modalDraft.color = c.id; syncModalUi(); });
      colorPicker.appendChild(btn);
    }

    iconPicker.replaceChildren();
    for (const iconId of ICON_IDS) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "icon-pick-btn";
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-label", ICONS[iconId].label);
      btn.dataset.icon = iconId;
      btn.appendChild(createIconSvg(ICONS[iconId].paths));
      btn.addEventListener("click", () => { modalDraft.icon = iconId; syncModalUi(); });
      iconPicker.appendChild(btn);
    }

    schedulePicker.replaceChildren();
    for (const w of WEEKDAYS) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "weekday-btn";
      btn.dataset.dow = String(w.dow);
      btn.setAttribute("aria-label", w.name);
      btn.textContent = w.short;
      btn.addEventListener("click", () => {
        const has = modalDraft.days.includes(w.dow);
        if (has && modalDraft.days.length === 1) return;
        modalDraft.days = has ? modalDraft.days.filter((d) => d !== w.dow) : [...modalDraft.days, w.dow];
        syncModalUi();
      });
      schedulePicker.appendChild(btn);
    }

    for (const btn of timePicker.querySelectorAll(".seg-btn")) {
      btn.addEventListener("click", () => { modalDraft.timeOfDay = btn.dataset.value; syncModalUi(); });
    }
  }

  function syncModalUi() {
    const colorVar = `var(--c-${modalDraft.color})`;
    const tintVar = `var(--c-${modalDraft.color}-tint)`;
    modalPreview.style.setProperty("--h-color", colorVar);
    modalPreview.style.setProperty("--h-tint", tintVar);

    previewIconTile.replaceChildren(createIconSvg(ICONS[modalDraft.icon].paths));
    previewName.textContent = modalDraft.name.trim() || "Untitled Habit";
    const goalPart = modalDraft.goal === 1
      ? "1x / day"
      : `${modalDraft.goal} ${modalDraft.unit.trim() || "times"} / day`;
    previewMeta.textContent = `${TIME_LABELS[modalDraft.timeOfDay]} · ${formatSchedule(modalDraft.days)} · ${goalPart}`;

    for (const b of colorPicker.querySelectorAll(".swatch-btn")) {
      b.setAttribute("aria-checked", String(b.dataset.color === modalDraft.color));
    }
    for (const b of iconPicker.querySelectorAll(".icon-pick-btn")) {
      b.style.setProperty("--ac", colorVar);
      b.style.setProperty("--at", tintVar);
      b.setAttribute("aria-checked", String(b.dataset.icon === modalDraft.icon));
    }
    for (const b of timePicker.querySelectorAll(".seg-btn")) {
      b.setAttribute("aria-checked", String(b.dataset.value === modalDraft.timeOfDay));
    }
    for (const b of schedulePicker.querySelectorAll(".weekday-btn")) {
      b.setAttribute("aria-pressed", String(modalDraft.days.includes(Number(b.dataset.dow))));
    }

    goalValueText.textContent = String(modalDraft.goal);
    goalDecBtn.disabled = modalDraft.goal <= 1;
    goalIncBtn.disabled = modalDraft.goal >= 20;
  }

  function openHabitModal(habitToEdit = null, prefillName = "") {
    hideToast(false);
    if (detailDialog.open) detailDialog.close();
    modalNameError.textContent = "";
    modalHabitName.removeAttribute("aria-invalid");

    if (habitToEdit) {
      modalEditingId = habitToEdit.id;
      habitModalTitle.textContent = "Edit Habit";
      saveHabitModalBtn.textContent = "Save Changes";
      modalDeleteBtn.hidden = false;
      modalDraft = {
        name: habitToEdit.name,
        cue: habitToEdit.cue || "",
        icon: habitToEdit.icon,
        color: habitToEdit.color,
        timeOfDay: habitToEdit.timeOfDay,
        goal: habitToEdit.goal,
        unit: habitToEdit.unit || "",
        days: [...habitToEdit.days]
      };
    } else {
      modalEditingId = null;
      habitModalTitle.textContent = "New Habit";
      saveHabitModalBtn.textContent = "Create Habit";
      modalDeleteBtn.hidden = true;
      modalDraft = createEmptyDraft();
      if (prefillName.trim()) {
        modalDraft.name = prefillName.trim();
        const inferred = inferMetaFromName(modalDraft.name, habits.length);
        modalDraft.icon = inferred.icon;
        modalDraft.color = inferred.color;
      } else {
        modalDraft.color = COLORS[habits.length % COLORS.length].id;
      }
      if (timeFilter !== "all") modalDraft.timeOfDay = timeFilter;
    }

    modalHabitName.value = modalDraft.name;
    modalHabitCue.value = modalDraft.cue;
    modalHabitUnit.value = modalDraft.unit;
    syncModalUi();
    habitModal.showModal();
    modalHabitName.focus();
  }

  modalHabitName.addEventListener("input", () => {
    modalDraft.name = modalHabitName.value;
    modalNameError.textContent = "";
    modalHabitName.removeAttribute("aria-invalid");
    syncModalUi();
  });
  modalHabitCue.addEventListener("input", () => { modalDraft.cue = modalHabitCue.value; });
  modalHabitUnit.addEventListener("input", () => { modalDraft.unit = modalHabitUnit.value; syncModalUi(); });
  goalDecBtn.addEventListener("click", () => { if (modalDraft.goal > 1) { modalDraft.goal -= 1; syncModalUi(); } });
  goalIncBtn.addEventListener("click", () => { if (modalDraft.goal < 20) { modalDraft.goal += 1; syncModalUi(); } });
  presetEveryDay.addEventListener("click", () => { modalDraft.days = [...ALL_DAYS]; syncModalUi(); });
  presetWeekdays.addEventListener("click", () => { modalDraft.days = [...WEEKDAY_ONLY]; syncModalUi(); });
  closeHabitModalBtn.addEventListener("click", () => habitModal.close("cancel"));
  cancelHabitModalBtn.addEventListener("click", () => habitModal.close("cancel"));
  modalDeleteBtn.addEventListener("click", () => {
    const id = modalEditingId;
    habitModal.close("deleted");
    if (id) deleteHabit(id, sidebarNewBtn);
  });

  habitModalForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const cleanName = modalDraft.name.trim().slice(0, 60);
    if (!cleanName) {
      modalNameError.textContent = "Enter a short habit name.";
      modalHabitName.setAttribute("aria-invalid", "true");
      modalHabitName.focus();
      return;
    }
    const dup = habits.some((h) => h.id !== modalEditingId && h.name.toLowerCase() === cleanName.toLowerCase());
    if (dup) {
      modalNameError.textContent = `"${cleanName}" already exists.`;
      modalHabitName.setAttribute("aria-invalid", "true");
      modalHabitName.focus();
      return;
    }

    if (modalEditingId) {
      const target = habits.find((h) => h.id === modalEditingId);
      if (target) {
        Object.assign(target, {
          name: cleanName,
          cue: modalDraft.cue.trim().slice(0, 48),
          icon: modalDraft.icon,
          color: modalDraft.color,
          timeOfDay: modalDraft.timeOfDay,
          goal: modalDraft.goal,
          unit: modalDraft.unit.trim().slice(0, 16),
          days: [...modalDraft.days]
        });
      }
      persistHabits();
      habitModal.close("saved");
      renderAll();
      announce(`Updated "${cleanName}".`);
    } else {
      const created = {
        id: `h_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        name: cleanName,
        cue: modalDraft.cue.trim().slice(0, 48),
        icon: modalDraft.icon,
        color: modalDraft.color,
        timeOfDay: modalDraft.timeOfDay,
        goal: modalDraft.goal,
        unit: modalDraft.unit.trim().slice(0, 16),
        days: [...modalDraft.days],
        createdAt: todayKey,
        logs: {}
      };
      habits.unshift(created);
      selectedHabitId = created.id;
      persistHabits();
      quickAddInput.value = "";
      habitModal.close("created");
      if (activeView !== "today") switchView("today");
      else renderAll();
      announce(`Created "${cleanName}".`);
    }
  });

  // =========================================================================
  // Rendering: Sidebar, Week Bar, Feed, Right Inspector & Insights
  // =========================================================================
  function renderSidebar() {
    navCountToday.textContent = String(habits.length);
    navCountMorning.textContent = String(habits.filter((h) => h.timeOfDay === "morning").length);
    navCountAfternoon.textContent = String(habits.filter((h) => h.timeOfDay === "afternoon").length);
    navCountEvening.textContent = String(habits.filter((h) => h.timeOfDay === "evening").length);
    navCountAnytime.textContent = String(habits.filter((h) => h.timeOfDay === "anytime").length);

    const bestStreak = habits.reduce((m, h) => Math.max(m, getCurrentStreak(h)), 0);
    const avgRate = habits.length === 0
      ? 0
      : Math.round(habits.reduce((s, h) => s + getMonthlyConsistency(h), 0) / habits.length);

    sidebarStreakVal.textContent = `${bestStreak}d`;
    sidebarMiniFill.style.inlineSize = `${avgRate}%`;
    sidebarStreakSub.textContent = `${avgRate}% 30-day consistency`;

    for (const btn of navItems) {
      const isCurrent = btn.dataset.nav === activeView && (activeView !== "today" || timeFilter === "all");
      if (isCurrent) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    }

    for (const btn of timeNavItems) {
      const isCurrent = activeView === "today" && timeFilter === btn.dataset.timeNav;
      if (isCurrent) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    }

    for (const btn of mobileNavBtns) {
      const isCurrent = btn.dataset.mobileNav === activeView;
      if (isCurrent) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    }

    for (const chip of mobileTimeChips) {
      chip.setAttribute("aria-pressed", String(chip.dataset.mobileTime === timeFilter));
    }
  }

  function renderWeekBar() {
    const selDate = parseDateKey(selectedDateKey);
    eyebrowDate.textContent = formatLongDate(selDate);

    const isDefaultToday = timeFilter === "all" && selectedDateKey === todayKey;
    if (timeFilter !== "all") {
      workspaceHeading.textContent = TIME_LABELS[timeFilter];
    } else if (selectedDateKey === todayKey) {
      workspaceHeading.textContent = profile.name
        ? `${getGreetingPrefix()}, ${profile.name}`
        : "Today";
    } else if (selectedDateKey === getDateKey(shiftDate(parseDateKey(todayKey), -1))) {
      workspaceHeading.textContent = "Yesterday";
    } else {
      workspaceHeading.textContent = formatShortDate(selDate);
    }

    if (isDefaultToday && profile.motto) {
      workspaceMotto.textContent = profile.motto;
      workspaceMotto.hidden = false;
    } else {
      workspaceMotto.hidden = true;
    }

    jumpTodayBtn.hidden = selectedDateKey === todayKey;
    undoToolbarBtn.hidden = undoState === null;
    pendingToggleBtn.setAttribute("aria-pressed", String(pendingOnly));

    const currentMonKey = getDateKey(getMondayOfWeek(parseDateKey(todayKey)));
    nextWeekBtn.disabled = getDateKey(weekAnchorMonday) >= currentMonKey;

    weekStrip.replaceChildren();
    for (let i = 0; i < 7; i += 1) {
      const d = shiftDate(weekAnchorMonday, i);
      const key = getDateKey(d);
      const isFuture = key > todayKey;
      const prog = isFuture ? { percent: 0 } : getDayProgress(key);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "week-pill";
      if (key === todayKey) btn.classList.add("is-today");
      btn.disabled = isFuture;
      btn.setAttribute("aria-pressed", String(key === selectedDateKey));
      btn.setAttribute("aria-label", `${formatShortDate(d)}, ${prog.percent}% completed`);

      const dow = document.createElement("span");
      dow.className = "week-pill-dow";
      dow.textContent = d.toLocaleDateString("en-US", { weekday: "short" }).slice(0, 3);

      const num = document.createElement("span");
      num.className = "week-pill-num";
      num.textContent = String(d.getDate());

      const dot = document.createElement("span");
      dot.className = "week-pill-dot";
      const fill = document.createElement("span");
      fill.className = "week-pill-dot-fill";
      fill.style.inlineSize = `${prog.percent}%`;
      dot.appendChild(fill);

      btn.append(dow, num, dot);
      btn.addEventListener("click", () => {
        selectedDateKey = key;
        renderAll();
      });
      weekStrip.appendChild(btn);
    }
  }

  function renderDailyRings() {
    const prog = getDayProgress(selectedDateKey);

    // Desktop right inspector ring
    heroRingCircle.style.strokeDashoffset = String(HERO_RING_CIRC * (1 - prog.percent / 100));
    heroPercent.textContent = `${prog.percent}%`;
    heroRingLabel.textContent = selectedDateKey === todayKey ? "today" : "done";
    heroRingBox.classList.toggle("is-complete", prog.total > 0 && prog.percent === 100);

    if (habits.length === 0) {
      dailyCardTitle.textContent = "Ready to start";
      dailyCardSubtitle.textContent = "Add a habit to track progress";
    } else if (prog.total > 0 && prog.done === prog.total) {
      dailyCardTitle.textContent = "All rituals done";
      dailyCardSubtitle.textContent = `${prog.done} of ${prog.total} completed`;
    } else {
      dailyCardTitle.textContent = selectedDateKey === todayKey ? "Today's Momentum" : formatShortDate(parseDateKey(selectedDateKey));
      dailyCardSubtitle.textContent = `${prog.done} of ${prog.total} rituals completed`;
    }

    // 7-day sparkline
    dailySparkline.replaceChildren();
    const today = parseDateKey(todayKey);
    for (let o = -6; o <= 0; o += 1) {
      const k = getDateKey(shiftDate(today, o));
      const p = getDayProgress(k).percent;
      const bar = document.createElement("div");
      bar.className = "spark-bar";
      const fill = document.createElement("div");
      fill.className = "spark-bar-fill";
      fill.style.blockSize = `${Math.max(p > 0 ? 12 : 0, p)}%`;
      bar.appendChild(fill);
      dailySparkline.appendChild(bar);
    }

    // Compact mobile/tablet ring card
    mobileRingCircle.style.strokeDashoffset = String(MOBILE_RING_CIRC * (1 - prog.percent / 100));
    mobileRingPct.textContent = `${prog.percent}%`;
    mobileProgressTitle.textContent = prog.total === 0
      ? "No habits scheduled"
      : `${prog.done} of ${prog.total} completed`;
    mobileProgressSub.textContent = prog.total > 0 && prog.done === prog.total
      ? "Clean sweep for the day."
      : "Tap any habit row to inspect its 12-week heatmap";
  }

  function buildInspectorHeatmapDays() {
    const startMon = shiftDate(getMondayOfWeek(parseDateKey(todayKey)), -(INSPECTOR_WEEKS - 1) * 7);
    const cells = [];
    for (let i = 0; i < INSPECTOR_WEEKS * 7; i += 1) {
      const d = shiftDate(startMon, i);
      const key = getDateKey(d);
      cells.push({ date: d, key, isFuture: key > todayKey });
    }
    return cells;
  }

  function renderHabitDetailInto(container, habit, includeCloseBtn = false) {
    container.replaceChildren();

    if (!habit) {
      const empty = document.createElement("p");
      empty.className = "detail-empty";
      empty.textContent = "Select any habit to inspect its 12-week heatmap, streaks, and quick controls.";
      container.appendChild(empty);
      return;
    }

    container.style.setProperty("--h-color", `var(--c-${habit.color})`);
    container.style.setProperty("--h-tint", `var(--c-${habit.color}-tint)`);

    // Header
    const head = document.createElement("div");
    head.className = "detail-head";

    const identity = document.createElement("div");
    identity.className = "detail-identity";

    const tile = document.createElement("span");
    tile.className = "habit-icon-tile";
    tile.appendChild(createIconSvg(ICONS[habit.icon].paths));

    const textWrap = document.createElement("div");
    const h3 = document.createElement("h3");
    h3.textContent = habit.name;
    const p = document.createElement("p");
    p.textContent = habit.cue
      ? habit.cue
      : `${TIME_LABELS[habit.timeOfDay]} · ${formatSchedule(habit.days)}`;
    textWrap.append(h3, p);
    identity.append(tile, textWrap);
    head.appendChild(identity);

    if (includeCloseBtn) {
      const closeBtn = document.createElement("button");
      closeBtn.type = "button";
      closeBtn.className = "icon-btn-circle";
      closeBtn.setAttribute("aria-label", "Close details");
      closeBtn.appendChild(createIconSvg(UI_ICONS.close, "icon icon--sm"));
      closeBtn.addEventListener("click", () => detailDialog.close());
      head.appendChild(closeBtn);
    }

    // 3 Stats
    const statsGrid = document.createElement("div");
    statsGrid.className = "detail-stats-grid";
    const stats = [
      { v: `${getCurrentStreak(habit)}d`, l: "Current" },
      { v: `${getBestStreak(habit)}d`, l: "Best" },
      { v: `${getMonthlyConsistency(habit)}%`, l: "30d Rate" }
    ];
    for (const s of stats) {
      const box = document.createElement("div");
      box.className = "detail-stat";
      const strong = document.createElement("strong");
      strong.textContent = s.v;
      const span = document.createElement("span");
      span.textContent = s.l;
      box.append(strong, span);
      statsGrid.appendChild(box);
    }

    // 12-Week Interactive Heatmap
    const hmWrap = document.createElement("div");
    hmWrap.className = "detail-heatmap-wrap";

    const hmTop = document.createElement("div");
    hmTop.className = "detail-heatmap-top";
    const hmTitle = document.createElement("span");
    hmTitle.textContent = "12-Week Heatmap";
    const hoverLbl = document.createElement("span");
    hoverLbl.className = "detail-heatmap-hover";
    hoverLbl.textContent = "Click tile to log";
    hmTop.append(hmTitle, hoverLbl);

    const hmGrid = document.createElement("div");
    hmGrid.className = "detail-heatmap";
    hmGrid.setAttribute("role", "group");
    hmGrid.setAttribute("aria-label", `12-week history for ${habit.name}`);

    const cells = buildInspectorHeatmapDays();
    for (const cell of cells) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "heat-cell";
      btn.disabled = cell.isFuture;
      if (cell.key === selectedDateKey) btn.classList.add("is-sel");
      btn.dataset.lvl = String(cell.isFuture ? 0 : getLevel(habit, cell.key));

      const cnt = getLogCount(habit, cell.key);
      const desc = cell.isFuture
        ? `${formatShortDate(cell.date)}`
        : habit.goal === 1
          ? `${formatShortDate(cell.date)} · ${cnt >= 1 ? "Done" : "Missed"}`
          : `${formatShortDate(cell.date)} · ${cnt}/${habit.goal}`;
      btn.setAttribute("aria-label", `${habit.name}, ${desc}`);

      if (!cell.isFuture) {
        btn.addEventListener("pointerenter", () => { hoverLbl.textContent = desc; });
        btn.addEventListener("focus", () => { hoverLbl.textContent = desc; });
        btn.addEventListener("click", () => stepHabitLog(habit.id, cell.key, "toggle-or-step"));
      }
      hmGrid.appendChild(btn);
    }

    hmGrid.addEventListener("pointerleave", () => { hoverLbl.textContent = "Click tile to log"; });
    hmWrap.append(hmTop, hmGrid);

    // Actions
    const actions = document.createElement("div");
    actions.className = "detail-actions";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "btn-secondary";
    editBtn.textContent = "Edit Habit";
    editBtn.addEventListener("click", () => openHabitModal(habit));

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "btn-danger-ghost";
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", () => deleteHabit(habit.id, sidebarNewBtn));

    actions.append(editBtn, delBtn);
    container.append(head, statsGrid, hmWrap, actions);
  }

  function renderTodayFeed() {
    const filtered = habits.filter((h) => {
      if (timeFilter !== "all" && h.timeOfDay !== timeFilter) return false;
      if (pendingOnly && isCompletedOn(h, selectedDateKey)) return false;
      return true;
    });

    if (filtered.length > 0 && !habits.some((h) => h.id === selectedHabitId)) {
      selectedHabitId = filtered[0].id;
    }

    habitFeed.replaceChildren();

    if (filtered.length === 0) {
      feedHeader.hidden = true;
      emptyState.hidden = false;
      emptyState.replaceChildren();

      if (habits.length === 0) {
        const h2 = document.createElement("h2");
        h2.textContent = "Start your daily momentum";
        const p = document.createElement("p");
        p.textContent = "Type a habit above or pick a starter below to begin building your streaks and consistency map.";
        const chips = document.createElement("div");
        chips.className = "starter-chips";
        for (const preset of STARTER_PRESETS) {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "starter-chip";
          const dot = document.createElement("span");
          dot.className = "starter-dot";
          dot.style.setProperty("--sc", `var(--c-${preset.color})`);
          const lbl = document.createElement("span");
          lbl.textContent = `+ ${preset.name}`;
          btn.append(dot, lbl);
          btn.addEventListener("click", () => addStarterPreset(preset));
          chips.appendChild(btn);
        }
        emptyState.append(h2, p, chips);
      } else {
        const h2 = document.createElement("h2");
        h2.textContent = pendingOnly ? "Everything completed!" : "No habits here yet";
        const p = document.createElement("p");
        p.textContent = pendingOnly
          ? "All matching habits are checked off for this day."
          : "Switch back to Today or add a new habit for this time block.";
        const resetBtn = document.createElement("button");
        resetBtn.type = "button";
        resetBtn.className = "btn-secondary";
        resetBtn.style.marginBlockStart = "1rem";
        resetBtn.textContent = "Show all habits";
        resetBtn.addEventListener("click", () => {
          timeFilter = "all";
          pendingOnly = false;
          renderAll();
        });
        emptyState.append(h2, p, resetBtn);
      }
      return;
    }

    emptyState.hidden = true;
    feedHeader.hidden = false;
    feedSectionLabel.textContent = timeFilter === "all"
      ? `Daily Habits (${filtered.length})`
      : `${TIME_LABELS[timeFilter]} (${filtered.length})`;

    const today = parseDateKey(todayKey);
    const last7 = [];
    for (let o = -6; o <= 0; o += 1) {
      const d = shiftDate(today, o);
      last7.push({ date: d, key: getDateKey(d), initial: d.toLocaleDateString("en-US", { weekday: "narrow" }) });
    }

    feedWeekLabels.replaceChildren();
    for (const d of last7) {
      const s = document.createElement("span");
      s.className = d.key === todayKey ? "feed-dow is-today" : "feed-dow";
      s.textContent = d.initial;
      feedWeekLabels.appendChild(s);
    }

    const selDate = parseDateKey(selectedDateKey);
    const fragment = document.createDocumentFragment();

    for (const habit of filtered) {
      const li = document.createElement("li");
      li.className = "habit-row";
      li.style.setProperty("--h-color", `var(--c-${habit.color})`);
      li.style.setProperty("--h-tint", `var(--c-${habit.color}-tint)`);

      const count = getLogCount(habit, selectedDateKey);
      const done = count >= habit.goal;
      const scheduled = isScheduledOn(habit, selDate);
      const streak = getCurrentStreak(habit);

      if (done) li.classList.add("is-done-today");
      if (!scheduled) li.classList.add("is-rest-day");
      if (habit.id === selectedHabitId) li.classList.add("is-selected");

      // Left cluster: check/step circle + icon + title/cue
      const left = document.createElement("div");
      left.className = "habit-row-left";

      const checkBtn = document.createElement("button");
      checkBtn.type = "button";
      checkBtn.className = "check-circle-btn";
      if (done) checkBtn.classList.add("is-done");
      else if (count > 0) checkBtn.classList.add("is-partial");
      checkBtn.setAttribute("aria-pressed", String(done));
      checkBtn.setAttribute(
        "aria-label",
        habit.goal === 1
          ? `${done ? "Uncheck" : "Complete"} ${habit.name}`
          : `Log +1 for ${habit.name} (${count} of ${habit.goal})`
      );
      if (done || habit.goal === 1) {
        checkBtn.appendChild(createIconSvg(UI_ICONS.check, "icon", "2.8"));
      } else {
        checkBtn.appendChild(createIconSvg(["M12 5v14", "M5 12h14"], "icon", "2.5"));
      }
      checkBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        stepHabitLog(habit.id, selectedDateKey, "toggle-or-step");
      });
      left.appendChild(checkBtn);

      const iconTile = document.createElement("span");
      iconTile.className = "habit-icon-tile";
      iconTile.setAttribute("aria-hidden", "true");
      iconTile.appendChild(createIconSvg(ICONS[habit.icon].paths));
      left.appendChild(iconTile);

      const info = document.createElement("div");
      info.className = "habit-info";

      const nameLine = document.createElement("div");
      nameLine.className = "habit-name-line";
      const titleEl = document.createElement("span");
      titleEl.className = "habit-title";
      titleEl.textContent = habit.name;
      nameLine.appendChild(titleEl);

      const sub = document.createElement("div");
      sub.className = "habit-subline";
      if (habit.cue) {
        const cueEl = document.createElement("span");
        cueEl.className = "habit-cue";
        cueEl.textContent = habit.cue;
        sub.appendChild(cueEl);
        const dot = document.createElement("span");
        dot.textContent = "·";
        sub.appendChild(dot);
      }
      const metaEl = document.createElement("span");
      metaEl.textContent = scheduled
        ? `${TIME_LABELS[habit.timeOfDay]} · ${formatSchedule(habit.days)}`
        : "Rest day";
      sub.appendChild(metaEl);

      info.append(nameLine, sub);

      if (habit.goal > 1) {
        const cap = document.createElement("div");
        cap.className = done ? "goal-capsule is-complete" : "goal-capsule";
        cap.addEventListener("click", (e) => e.stopPropagation());

        const dec = document.createElement("button");
        dec.type = "button";
        dec.className = "goal-cap-btn";
        dec.textContent = "−";
        dec.disabled = count <= 0;
        dec.setAttribute("aria-label", `Decrease ${habit.name}`);
        dec.addEventListener("click", () => stepHabitLog(habit.id, selectedDateKey, -1));

        const readout = document.createElement("span");
        readout.className = "goal-cap-readout";
        readout.textContent = `${count}/${habit.goal}${habit.unit ? ` ${habit.unit}` : ""}`;

        const inc = document.createElement("button");
        inc.type = "button";
        inc.className = "goal-cap-btn";
        inc.textContent = "+";
        inc.disabled = count >= habit.goal;
        inc.setAttribute("aria-label", `Increase ${habit.name}`);
        inc.addEventListener("click", () => stepHabitLog(habit.id, selectedDateKey, 1));

        cap.append(dec, readout, inc);
        info.appendChild(cap);
      }

      left.appendChild(info);

      // Middle: 7-day compact rhythm squares
      const strip = document.createElement("div");
      strip.className = "row-7day";
      strip.setAttribute("role", "group");
      strip.setAttribute("aria-label", `Past 7 days for ${habit.name}`);
      strip.addEventListener("click", (e) => e.stopPropagation());

      for (const d of last7) {
        const dotBtn = document.createElement("button");
        dotBtn.type = "button";
        dotBtn.className = d.key === selectedDateKey ? "mini-day-dot is-sel" : "mini-day-dot";
        dotBtn.dataset.level = String(getLevel(habit, d.key));
        dotBtn.setAttribute("aria-label", `${habit.name} on ${formatShortDate(d.date)}`);
        dotBtn.addEventListener("click", () => stepHabitLog(habit.id, d.key, "toggle-or-step"));
        strip.appendChild(dotBtn);
      }

      // Right: Streak chip
      const streakWrap = document.createElement("div");
      streakWrap.className = "row-streak";
      const chip = document.createElement("span");
      chip.className = streak > 0 ? "streak-chip is-hot" : "streak-chip";
      chip.appendChild(createIconSvg(UI_ICONS.flame, "icon icon--xs", "2"));
      const stNum = document.createElement("span");
      stNum.textContent = `${streak}d`;
      chip.appendChild(stNum);
      streakWrap.appendChild(chip);

      li.append(left, strip, streakWrap);

      // Clicking the row selects it in Desktop Inspector OR opens Mobile Detail Drawer
      li.addEventListener("click", () => {
        selectedHabitId = habit.id;
        renderTodayFeed();
        renderHabitDetailInto(inspectorDetail, habit, false);
        if (window.matchMedia("(max-width: 1120px)").matches) {
          renderHabitDetailInto(mobileDetailContent, habit, true);
          detailDialog.showModal();
        }
      });

      fragment.appendChild(li);
    }

    habitFeed.appendChild(fragment);
  }

  function renderInsights() {
    clearAllBtn.disabled = habits.length === 0;
    const today = parseDateKey(todayKey);

    const totalLogs = habits.reduce((s, h) => s + Object.values(h.logs).filter((v) => v >= h.goal).length, 0);
    const avgRate = habits.length === 0
      ? 0
      : Math.round(habits.reduce((s, h) => s + getMonthlyConsistency(h), 0) / habits.length);

    let longestVal = 0;
    let longestName = "No streaks yet";
    for (const h of habits) {
      const b = getBestStreak(h);
      if (b > longestVal) { longestVal = b; longestName = h.name; }
    }

    let perfect30 = 0;
    for (let o = -29; o <= 0; o += 1) {
      const p = getDayProgress(getDateKey(shiftDate(today, o)));
      if (p.total > 0 && p.done === p.total) perfect30 += 1;
    }

    insightsKpis.replaceChildren();
    for (const kpi of [
      { l: "30-Day Rate", v: `${avgRate}%`, s: `${habits.length} active ${habits.length === 1 ? "habit" : "habits"}` },
      { l: "Longest Streak", v: `${longestVal}d`, s: longestName },
      { l: "Total Check-ins", v: String(totalLogs), s: "Completed logs" },
      { l: "Perfect Days", v: String(perfect30), s: "In last 30 days" }
    ]) {
      const card = document.createElement("div");
      card.className = "kpi-card";
      const lbl = document.createElement("span");
      lbl.className = "kpi-card-lbl";
      lbl.textContent = kpi.l;
      const val = document.createElement("strong");
      val.className = "kpi-card-val";
      val.textContent = kpi.v;
      const sub = document.createElement("span");
      sub.className = "kpi-card-sub";
      sub.textContent = kpi.s;
      card.append(lbl, val, sub);
      insightsKpis.appendChild(card);
    }

    const defaultCap = "Combined daily completion across the past 6 months (click any day to jump)";
    combinedCaption.textContent = defaultCap;

    const startMon = shiftDate(getMondayOfWeek(today), -(COMBINED_WEEKS - 1) * 7);
    combinedMonths.replaceChildren();
    let prevM = -1;
    for (let w = 0; w < COMBINED_WEEKS; w += 1) {
      const colDate = shiftDate(startMon, w * 7);
      const s = document.createElement("span");
      s.className = "cal-month";
      if (colDate.getMonth() !== prevM) {
        s.textContent = colDate.toLocaleDateString("en-US", { month: "short" });
        prevM = colDate.getMonth();
      }
      combinedMonths.appendChild(s);
    }

    combinedGrid.replaceChildren();
    for (let i = 0; i < COMBINED_WEEKS * 7; i += 1) {
      const d = shiftDate(startMon, i);
      const key = getDateKey(d);
      const isFuture = key > todayKey;
      const prog = isFuture ? { total: 0, done: 0, percent: 0 } : getDayProgress(key);
      let lvl = 0;
      if (!isFuture && prog.percent > 0) {
        lvl = prog.percent < 35 ? 1 : prog.percent < 65 ? 2 : prog.percent < 100 ? 3 : 4;
      }

      const cell = document.createElement("button");
      cell.type = "button";
      cell.className = "cal-cell";
      cell.disabled = isFuture;
      cell.dataset.lvl = String(lvl);
      const desc = isFuture
        ? `${formatShortDate(d)} · Upcoming`
        : `${formatShortDate(d)} · ${prog.done}/${prog.total} done (${prog.percent}%)`;
      cell.setAttribute("aria-label", desc);

      if (!isFuture) {
        cell.addEventListener("pointerenter", () => { combinedCaption.textContent = desc; });
        cell.addEventListener("focus", () => { combinedCaption.textContent = desc; });
        cell.addEventListener("click", () => {
          selectedDateKey = key;
          weekAnchorMonday = getMondayOfWeek(d);
          switchView("today");
        });
      }
      combinedGrid.appendChild(cell);
    }
    combinedGrid.onpointerleave = () => { combinedCaption.textContent = defaultCap; };

    // 14-day bars
    rhythmBars.replaceChildren();
    for (let o = -13; o <= 0; o += 1) {
      const d = shiftDate(today, o);
      const key = getDateKey(d);
      const prog = getDayProgress(key);
      const col = document.createElement("div");
      col.className = "rhythm-col";
      col.setAttribute("role", "listitem");
      col.setAttribute("aria-label", `${formatShortDate(d)}: ${prog.percent}%`);

      const track = document.createElement("div");
      track.className = "rhythm-track";
      const fill = document.createElement("div");
      fill.className = "rhythm-fill";
      fill.style.blockSize = `${prog.percent}%`;
      track.appendChild(fill);

      const lbl = document.createElement("span");
      lbl.className = key === todayKey ? "rhythm-lbl is-today" : "rhythm-lbl";
      lbl.textContent = String(d.getDate());

      col.append(track, lbl);
      rhythmBars.appendChild(col);
    }

    // Ranking
    breakdownList.replaceChildren();
    if (habits.length === 0) {
      const p = document.createElement("p");
      p.className = "muted-copy";
      p.textContent = "Add habits to track per-habit consistency and streaks.";
      breakdownList.appendChild(p);
      return;
    }

    const ranked = habits
      .map((h) => ({ habit: h, pct: getMonthlyConsistency(h), cur: getCurrentStreak(h), best: getBestStreak(h) }))
      .sort((a, b) => b.pct - a.pct || b.cur - a.cur);

    for (const r of ranked) {
      const row = document.createElement("div");
      row.className = "rank-row";
      row.style.setProperty("--h-color", `var(--c-${r.habit.color})`);

      const top = document.createElement("div");
      top.className = "rank-top";
      const nw = document.createElement("span");
      nw.className = "rank-name";
      const dot = document.createElement("span");
      dot.className = "rank-dot";
      const nm = document.createElement("span");
      nm.textContent = r.habit.name;
      nw.append(dot, nm);

      const meta = document.createElement("span");
      meta.className = "rank-meta";
      meta.textContent = `${r.pct}% · ${r.cur}d / best ${r.best}d`;
      top.append(nw, meta);

      const bar = document.createElement("div");
      bar.className = "rank-bar";
      const fill = document.createElement("div");
      fill.className = "rank-bar-fill";
      fill.style.inlineSize = `${r.pct}%`;
      bar.appendChild(fill);

      row.append(top, bar);
      breakdownList.appendChild(row);
    }
  }

  function renderAll() {
    renderProfileUi();
    renderSidebar();
    renderDailyRings();

    const inspectedHabit = habits.find((h) => h.id === selectedHabitId) || habits[0] || null;
    if (inspectedHabit) selectedHabitId = inspectedHabit.id;
    renderHabitDetailInto(inspectorDetail, inspectedHabit, false);

    if (activeView === "today") {
      renderWeekBar();
      renderTodayFeed();
    } else {
      renderInsights();
    }
  }

  function switchView(viewName, nextTimeFilter = null) {
    activeView = viewName;
    if (nextTimeFilter !== null) timeFilter = nextTimeFilter;
    viewToday.hidden = viewName !== "today";
    viewInsights.hidden = viewName !== "insights";
    renderAll();
  }

  // =========================================================================
  // Event Wiring
  // =========================================================================
  for (const btn of navItems) {
    btn.addEventListener("click", () => {
      if (btn.dataset.nav === "today") switchView("today", "all");
      else switchView("insights");
    });
  }

  for (const btn of timeNavItems) {
    btn.addEventListener("click", () => switchView("today", btn.dataset.timeNav));
  }

  for (const btn of mobileNavBtns) {
    btn.addEventListener("click", () => switchView(btn.dataset.mobileNav));
  }

  for (const chip of mobileTimeChips) {
    chip.addEventListener("click", () => {
      timeFilter = chip.dataset.mobileTime;
      renderAll();
    });
  }

  sidebarNewBtn.addEventListener("click", () => openHabitModal(null));
  headerNewBtn.addEventListener("click", () => openHabitModal(null));
  mobileFabBtn.addEventListener("click", () => openHabitModal(null));

  quickAddForm.addEventListener("submit", (e) => {
    e.preventDefault();
    addQuickHabit(quickAddInput.value);
  });

  quickCustomizeBtn.addEventListener("click", () => {
    openHabitModal(null, quickAddInput.value);
  });

  jumpTodayBtn.addEventListener("click", () => {
    selectedDateKey = todayKey;
    weekAnchorMonday = getMondayOfWeek(parseDateKey(todayKey));
    renderAll();
  });

  prevWeekBtn.addEventListener("click", () => {
    weekAnchorMonday = shiftDate(weekAnchorMonday, -7);
    renderWeekBar();
  });

  nextWeekBtn.addEventListener("click", () => {
    const curMon = getMondayOfWeek(parseDateKey(todayKey));
    const next = shiftDate(weekAnchorMonday, 7);
    weekAnchorMonday = next > curMon ? curMon : next;
    renderWeekBar();
  });

  pendingToggleBtn.addEventListener("click", () => {
    pendingOnly = !pendingOnly;
    renderAll();
  });

  undoToolbarBtn.addEventListener("click", performUndo);
  toastUndoBtn.addEventListener("click", performUndo);

  exportDataBtn.addEventListener("click", () => {
    const payload = {
      app: "habit-tracker",
      version: 3.5,
      exportedAt: new Date().toISOString(),
      theme: getStoredTheme(),
      profile,
      habits
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `habit-tracker-${todayKey}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Exported ${habits.length} ${habits.length === 1 ? "habit" : "habits"}.`);
  });

  importDataBtn.addEventListener("click", () => importFileInput.click());

  importFileInput.addEventListener("change", async () => {
    const file = importFileInput.files?.[0];
    importFileInput.value = "";
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      const list = Array.isArray(parsed) ? parsed : parsed?.habits;
      if (!Array.isArray(list)) { showToast("Invalid backup JSON."); return; }
      const normalized = list.map((it, i) => normalizeHabit(it, i)).filter(Boolean);
      undoState = {
        snapshot: cloneHabits(habits),
        profileSnapshot: { ...profile },
        themeSnapshot: getStoredTheme(),
        message: `Imported ${normalized.length} ${normalized.length === 1 ? "habit" : "habits"}`
      };
      habits = normalized;
      selectedHabitId = habits[0]?.id ?? null;
      persistHabits();
      if (!Array.isArray(parsed) && parsed && typeof parsed === "object") {
        if (parsed.profile) {
          profile = normalizeProfile(parsed.profile);
          persistProfile();
        }
        if ("theme" in parsed) {
          applyTheme(parsed.theme, { persist: true, silent: true });
        }
      }
      renderAll();
      showToast(undoState.message, { showUndo: true, triggerEl: importDataBtn });
    } catch (_) {
      showToast("Failed to read JSON file.");
    }
  });

  clearAllBtn.addEventListener("click", () => {
    if (habits.length === 0) return;
    hideToast(false);
    const n = habits.length;
    clearDialogDesc.textContent = `This removes all ${n} ${n === 1 ? "habit" : "habits"} and their recorded history from this browser. You can undo immediately afterward.`;
    clearDialog.showModal();
  });

  clearDialog.addEventListener("close", () => {
    const v = clearDialog.returnValue;
    clearDialog.returnValue = "";
    if (v === "confirm") clearAllHabits();
  });

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      const fresh = getDateKey(new Date());
      if (fresh !== todayKey) {
        const wasOnToday = selectedDateKey === todayKey;
        todayKey = fresh;
        if (wasOnToday) {
          selectedDateKey = todayKey;
          weekAnchorMonday = getMondayOfWeek(parseDateKey(todayKey));
        }
        renderAll();
      }
    }
  });

  buildThemePickers();
  buildProfileColorPicker();
  buildModalPickers();
  applyTheme(getStoredTheme(), { persist: false, silent: true });
  renderAll();
})();