// Line icons — 1.5px stroke, currentColor
const Icon = ({ children, size = 16, className = "", style = {} }) => (
  <svg
    width={size} height={size}
    viewBox="0 0 24 24"
    fill="none" stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round" strokeLinejoin="round"
    className={className}
    style={{ flexShrink: 0, ...style }}
  >
    {children}
  </svg>
);

const IcSearch = (p) => <Icon {...p}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></Icon>;
const IcPlus = (p) => <Icon {...p}><path d="M12 5v14M5 12h14" /></Icon>;
const IcMinus = (p) => <Icon {...p}><path d="M5 12h14" /></Icon>;
const IcX = (p) => <Icon {...p}><path d="M18 6 6 18M6 6l12 12" /></Icon>;
const IcCheck = (p) => <Icon {...p}><path d="M5 12.5 10 17.5 19 7.5" /></Icon>;
const IcArrow = (p) => <Icon {...p}><path d="M5 12h14M13 6l6 6-6 6" /></Icon>;
const IcChevR = (p) => <Icon {...p}><path d="m9 6 6 6-6 6" /></Icon>;
const IcChevD = (p) => <Icon {...p}><path d="m6 9 6 6 6-6" /></Icon>;
const IcChevU = (p) => <Icon {...p}><path d="m6 15 6-6 6 6" /></Icon>;
const IcSettings = (p) => <Icon {...p}><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" /></Icon>;
const IcAttach = (p) => <Icon {...p}><path d="m21 12-8.5 8.5a5.5 5.5 0 1 1-7.78-7.78L13.5 4.5a3.5 3.5 0 0 1 4.95 4.95L9.88 18.02a1.5 1.5 0 0 1-2.12-2.12L16 7.5" /></Icon>;
const IcImage = (p) => <Icon {...p}><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="9" cy="9" r="1.5" /><path d="m21 15-5-5L5 21" /></Icon>;
const IcSend = (p) => <Icon {...p}><path d="M5 12h14M13 6l6 6-6 6" /></Icon>;
const IcArchive = (p) => <Icon {...p}><rect x="3" y="4" width="18" height="4" rx="1" /><path d="M5 8v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8M10 12h4" /></Icon>;
const IcSidebar = (p) => <Icon {...p}><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M9 4v16" /></Icon>;
const IcMenu = (p) => <Icon {...p}><path d="M4 6h16M4 12h16M4 18h16" /></Icon>;
const IcEdit = (p) => <Icon {...p}><path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z" /></Icon>;
const IcMessage = (p) => <Icon {...p}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z" /></Icon>;
const IcCard = (p) => <Icon {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M7 10h10M7 14h6" /></Icon>;
const IcBook = (p) => <Icon {...p}><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v18H6.5a2.5 2.5 0 0 0 0 5H20" /></Icon>;
const IcLink = (p) => <Icon {...p}><path d="M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1 1M14 11a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1-1" /></Icon>;
const IcAt = (p) => <Icon {...p}><circle cx="12" cy="12" r="4" /><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" /></Icon>;
const IcClock = (p) => <Icon {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Icon>;
const IcRefresh = (p) => <Icon {...p}><path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5" /></Icon>;
const IcSpark = (p) => <Icon {...p}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8" /></Icon>;
const IcGraph = (p) => <Icon {...p}><circle cx="6" cy="6" r="2" /><circle cx="18" cy="6" r="2" /><circle cx="12" cy="18" r="2" /><path d="M7.5 7.5l3 9M16.5 7.5l-3 9" /></Icon>;
const IcCornerDown = (p) => <Icon {...p}><path d="M9 10l-5 5 5 5M20 4v7a4 4 0 0 1-4 4H4" /></Icon>;
const IcUndo = (p) => <Icon {...p}><path d="M3 10h11a5 5 0 0 1 0 10h-3M3 10l4-4M3 10l4 4" /></Icon>;
const IcDot = (p) => <Icon {...p}><circle cx="12" cy="12" r="1.5" fill="currentColor" /></Icon>;

Object.assign(window, {
  Icon,
  IcSearch, IcPlus, IcMinus, IcX, IcCheck, IcArrow, IcChevR, IcChevD, IcChevU,
  IcSettings, IcAttach, IcImage, IcSend, IcArchive, IcSidebar, IcMenu, IcEdit,
  IcMessage, IcCard, IcBook, IcLink, IcAt, IcClock, IcRefresh, IcSpark,
  IcGraph, IcCornerDown, IcUndo, IcDot
});
