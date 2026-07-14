/* @ds-bundle: {"format":4,"namespace":"JMKStudiosDesignSystem_f6070b","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Tag","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Input.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"7dc8dab20cd8","components/core/Button.jsx":"f5a6771e0cc6","components/core/Card.jsx":"140968088d27","components/forms/Input.jsx":"27f44dd6f6c3","components/navigation/Tabs.jsx":"bfdb8f989f2d","ui_kits/marketing-site/AISearch.jsx":"23a49cd42b44","ui_kits/marketing-site/App.jsx":"a6c9fd569041","ui_kits/marketing-site/Awards.jsx":"f863ab007927","ui_kits/marketing-site/BackToTop.jsx":"d2c149922195","ui_kits/marketing-site/Contact.jsx":"8984a463a9ee","ui_kits/marketing-site/Cursor.jsx":"d4e7b7c238d6","ui_kits/marketing-site/Expertise.jsx":"bb42e2b00205","ui_kits/marketing-site/Footer.jsx":"a53be6ec0bbc","ui_kits/marketing-site/HandDrawnMenuIcon.jsx":"81d331d397f7","ui_kits/marketing-site/Hero.jsx":"f4c6cb790d89","ui_kits/marketing-site/Motion.jsx":"4981bd5eeff8","ui_kits/marketing-site/Nav.jsx":"8f357a40db09","ui_kits/marketing-site/Originals.jsx":"1dbd7b1b087c","ui_kits/marketing-site/Quote.jsx":"f439109ae96a","ui_kits/marketing-site/Splash.jsx":"c91818778b16","ui_kits/marketing-site/Story.jsx":"f39d4a4f0b3c","ui_kits/marketing-site/Work.jsx":"72fd44aac5cc"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.JMKStudiosDesignSystem_f6070b = window.JMKStudiosDesignSystem_f6070b || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
function Badge({
  tone = "pink",
  children
}) {
  const tones = {
    pink: {
      background: "var(--pink-100)",
      color: "#B8115F"
    },
    blue: {
      background: "var(--blue-100)",
      color: "#1D5A85"
    },
    dark: {
      background: "var(--ink-900)",
      color: "var(--white)"
    }
  };
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      fontFamily: "var(--font-ui)",
      fontWeight: "var(--weight-semibold)",
      fontSize: "var(--text-2xs)",
      letterSpacing: "var(--tracking-wide)",
      textTransform: "uppercase",
      padding: "5px 12px",
      borderRadius: "var(--radius-pill)",
      ...tones[tone]
    }
  }, children);
}
function Tag({
  children,
  active = false,
  onClick
}) {
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    style: {
      fontFamily: "var(--font-ui)",
      fontWeight: "var(--weight-medium)",
      fontSize: "var(--text-xs)",
      padding: "8px 16px",
      borderRadius: "var(--radius-pill)",
      border: active ? "2px solid var(--ink-900)" : "1px solid var(--color-border)",
      background: active ? "var(--ink-900)" : "transparent",
      color: active ? "var(--white)" : "var(--ink-900)",
      cursor: "pointer",
      transition: "all var(--duration-fast) var(--ease-confident)"
    }
  }, children);
}
Object.assign(__ds_scope, { Badge, Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Button({
  variant = "primary",
  size = "md",
  children,
  icon,
  ...rest
}) {
  const sizes = {
    sm: {
      padding: "10px 18px",
      fontSize: "var(--text-xs)"
    },
    md: {
      padding: "14px 28px",
      fontSize: "var(--text-sm)"
    },
    lg: {
      padding: "18px 36px",
      fontSize: "var(--text-base)"
    }
  };
  const base = {
    fontFamily: "var(--font-ui)",
    fontWeight: "var(--weight-semibold)",
    letterSpacing: "var(--tracking-normal)",
    borderRadius: "var(--radius-button)",
    border: "none",
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    transition: "background-color var(--duration-fast) var(--ease-confident), transform var(--duration-fast) var(--ease-confident), color var(--duration-fast) var(--ease-confident)",
    ...sizes[size]
  };
  const variants = {
    primary: {
      background: "var(--color-primary)",
      color: "var(--ink-900)"
    },
    secondary: {
      background: "var(--color-secondary)",
      color: "var(--white)"
    },
    dark: {
      background: "var(--ink-900)",
      color: "var(--white)"
    },
    outline: {
      background: "transparent",
      color: "var(--ink-900)",
      border: "var(--border-strong)"
    },
    ghost: {
      background: "transparent",
      color: "var(--ink-900)"
    }
  };
  const hover = {
    primary: "var(--pink-600)",
    secondary: "var(--blue-600)",
    dark: "#000000",
    outline: "var(--color-primary)",
    ghost: "var(--color-primary)"
  };
  const [isHover, setHover] = React.useState(false);
  const [isDown, setDown] = React.useState(false);
  const style = {
    ...base,
    ...variants[variant],
    ...(isHover && variant !== "outline" && variant !== "ghost" ? {
      backgroundColor: hover[variant]
    } : {}),
    ...(isHover && (variant === "outline" || variant === "ghost") ? {
      color: hover[variant]
    } : {}),
    transform: isDown ? "scale(0.98)" : "scale(1)"
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    style: style,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setDown(false);
    },
    onMouseDown: () => setDown(true),
    onMouseUp: () => setDown(false)
  }, rest), icon, children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Card({
  children,
  hover = false,
  style = {},
  ...rest
}) {
  const [isHover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", _extends({
    onMouseEnter: () => hover && setHover(true),
    onMouseLeave: () => hover && setHover(false),
    style: {
      background: "var(--color-surface)",
      border: "var(--border-thin)",
      borderRadius: "var(--radius-md)",
      padding: "var(--space-6)",
      boxShadow: isHover ? "var(--shadow-md)" : "var(--shadow-sm)",
      transform: isHover ? "translateY(-4px)" : "translateY(0)",
      transition: "transform var(--duration-base) var(--ease-confident), box-shadow var(--duration-base) var(--ease-confident)",
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Input({
  label,
  placeholder,
  type = "text",
  ...rest
}) {
  const [focused, setFocused] = React.useState(false);
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "8px",
      fontFamily: "var(--font-ui)"
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-2xs)",
      fontWeight: "var(--weight-semibold)",
      letterSpacing: "var(--tracking-wide)",
      textTransform: "uppercase",
      color: "var(--ink-500)"
    }
  }, label), /*#__PURE__*/React.createElement("input", _extends({
    type: type,
    placeholder: placeholder,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--text-base)",
      padding: "14px 0",
      border: "none",
      borderBottom: focused ? "2px solid var(--ink-900)" : "1px solid var(--color-border)",
      outline: "none",
      background: "transparent",
      color: "var(--ink-900)",
      transition: "border-color var(--duration-fast) var(--ease-confident)"
    }
  }, rest)));
}
function Checkbox({
  label,
  checked,
  onChange
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "10px",
      fontFamily: "var(--font-ui)",
      fontSize: "var(--text-sm)",
      cursor: "pointer"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 20,
      height: 20,
      borderRadius: "var(--radius-sm)",
      border: checked ? "2px solid var(--ink-900)" : "1px solid var(--color-border)",
      background: checked ? "var(--ink-900)" : "transparent",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      transition: "all var(--duration-fast) var(--ease-confident)"
    }
  }, checked && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      background: "var(--color-primary)"
    }
  })), /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: checked,
    onChange: onChange,
    style: {
      display: "none"
    }
  }), label);
}
Object.assign(__ds_scope, { Input, Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function Tabs({
  items,
  active,
  onChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-6)",
      borderBottom: "1px solid var(--color-border)"
    }
  }, items.map(item => /*#__PURE__*/React.createElement("button", {
    key: item,
    onClick: () => onChange(item),
    style: {
      fontFamily: "var(--font-ui)",
      fontWeight: "var(--weight-semibold)",
      fontSize: "var(--text-sm)",
      background: "none",
      border: "none",
      padding: "0 0 14px 0",
      cursor: "pointer",
      color: active === item ? "var(--ink-900)" : "var(--ink-300)",
      borderBottom: active === item ? "2px solid var(--color-primary)" : "2px solid transparent",
      transition: "color var(--duration-fast) var(--ease-confident)"
    }
  }, item)));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/AISearch.jsx
try { (() => {
function AISearch() {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [thinking, setThinking] = React.useState(false);
  const inputRef = React.useRef(null);
  React.useEffect(() => {
    if (open && inputRef.current) inputRef.current.focus();
  }, [open]);
  const submit = e => {
    e.preventDefault();
    if (!query.trim()) return;
    setThinking(true);
    setTimeout(() => setThinking(false), 900);
  };
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
    "data-cursor": "link",
    onClick: () => setOpen(true),
    "aria-label": "AI search",
    style: {
      background: "none",
      border: "1px solid rgba(255,255,255,0.0)",
      cursor: "pointer",
      color: "inherit",
      padding: 6,
      display: "flex",
      alignItems: "center",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "20",
    height: "20",
    viewBox: "0 0 20 20",
    fill: "none"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "8.5",
    cy: "8.5",
    r: "6",
    stroke: "currentColor",
    strokeWidth: "1.8"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M13 13L17 17",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      inset: 0,
      zIndex: 700,
      background: "rgba(17,17,17,0.92)",
      backdropFilter: "blur(6px)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "0 24px",
      opacity: open ? 1 : 0,
      pointerEvents: open ? "auto" : "none",
      transition: "opacity 260ms var(--ease-confident)"
    },
    onClick: () => setOpen(false)
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: "min(720px, 90vw)"
    },
    onClick: e => e.stopPropagation()
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--text-2xs)",
      letterSpacing: "var(--tracking-wider)",
      textTransform: "uppercase",
      color: "var(--color-primary)",
      fontWeight: 600,
      marginBottom: 16,
      textAlign: "center"
    }
  }, "AI Search"), /*#__PURE__*/React.createElement("form", {
    onSubmit: submit,
    style: {
      display: "flex",
      alignItems: "flex-end",
      gap: 16,
      borderBottom: "2px solid var(--white)",
      paddingBottom: 12
    }
  }, /*#__PURE__*/React.createElement("input", {
    ref: inputRef,
    value: query,
    onChange: e => setQuery(e.target.value),
    placeholder: "Ask JMK anything \u2014 our work, our story, our approach\u2026",
    style: {
      flex: 1,
      background: "none",
      border: "none",
      outline: "none",
      fontFamily: "var(--font-editorial)",
      fontSize: "clamp(22px,3.4vw,36px)",
      color: "var(--white)"
    }
  }), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    "data-cursor": "link",
    style: {
      background: "none",
      border: "none",
      cursor: "pointer",
      color: "var(--color-primary)"
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "26",
    height: "26",
    viewBox: "0 0 20 20",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M4 10H16M16 10L11 5M16 10L11 15",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: 32,
      marginTop: 20,
      fontFamily: "var(--font-ui)",
      fontSize: "var(--text-sm)",
      color: "rgba(255,255,255,0.6)",
      textAlign: "center"
    }
  }, thinking ? "Thinking outside the box\u2026" : "Try \u201cshow me your paid media work\u201d or \u201cwho founded JMK Studios\u201d")), /*#__PURE__*/React.createElement("button", {
    onClick: () => setOpen(false),
    "data-cursor": "link",
    "aria-label": "Close search",
    style: {
      position: "absolute",
      top: 28,
      right: 28,
      background: "none",
      border: "none",
      color: "var(--white)",
      cursor: "pointer"
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "24",
    height: "24",
    viewBox: "0 0 20 20",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M5 5L15 15M15 5L5 15",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round"
  })))));
}
window.JMK = window.JMK || {};
window.JMK.AISearch = AISearch;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/AISearch.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/App.jsx
try { (() => {
function App() {
  const {
    Splash,
    Cursor,
    Nav,
    Hero,
    Story,
    Quote,
    Expertise,
    Work,
    Originals,
    Awards,
    Contact,
    Footer,
    BackToTop
  } = window.JMK;
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Splash, null), /*#__PURE__*/React.createElement(Cursor, null), /*#__PURE__*/React.createElement(Nav, null), /*#__PURE__*/React.createElement(Hero, null), /*#__PURE__*/React.createElement(Story, null), /*#__PURE__*/React.createElement(Quote, null), /*#__PURE__*/React.createElement(Expertise, null), /*#__PURE__*/React.createElement(Work, null), /*#__PURE__*/React.createElement(Originals, null), /*#__PURE__*/React.createElement(Awards, null), /*#__PURE__*/React.createElement(Contact, null), /*#__PURE__*/React.createElement(Footer, null), /*#__PURE__*/React.createElement(BackToTop, null));
}
ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/React.createElement(App, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/App.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/Awards.jsx
try { (() => {
function Awards() {
  const {
    Reveal
  } = window.JMK;
  const awards = [{
    src: "../../assets/awards/laurel-winner-90sec.png",
    label: "Winner — 90 Second Short Film, 2017"
  }, {
    src: "../../assets/awards/laurel-music-shorts-1.png",
    label: "Official Selection — Music Shorts Film Festival, 2019"
  }, {
    src: "../../assets/awards/laurel-first-time-filmmaker.png",
    label: "Official Selection — First-Time Filmmaker Sessions, 2019"
  }, {
    src: "../../assets/awards/cert-excellence-2021.png",
    label: "Certificate of Excellence, 2021"
  }];
  return /*#__PURE__*/React.createElement("section", {
    id: "our-awards",
    style: {
      background: "#ffffff",
      padding: "120px clamp(20px,5vw,64px)",
      borderTop: "1px solid var(--color-border)"
    }
  }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-editorial)",
      fontSize: "clamp(32px,4.5vw,56px)",
      margin: "0 0 48px",
      color: "var(--ink-900)"
    }
  }, "Our Awards")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: 24,
      alignItems: "center"
    }
  }, awards.map((a, i) => /*#__PURE__*/React.createElement(Reveal, {
    key: i,
    delay: i * 50
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      aspectRatio: "1",
      background: "var(--color-surface-sunken)",
      border: "1px solid var(--color-border)",
      borderRadius: "var(--radius-md)",
      padding: 16
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: a.src,
    alt: a.label,
    title: a.label,
    style: {
      maxWidth: "100%",
      maxHeight: "100%",
      objectFit: "contain"
    }
  }))))));
}
window.JMK = window.JMK || {};
window.JMK.Awards = Awards;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/Awards.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/BackToTop.jsx
try { (() => {
function BackToTop() {
  const {
    useScrollY
  } = window.JMK;
  const y = useScrollY();
  const [hover, setHover] = React.useState(false);
  const visible = y > 480;
  return /*#__PURE__*/React.createElement("button", {
    "data-cursor": "link",
    onClick: () => window.scrollTo({
      top: 0,
      behavior: "smooth"
    }),
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    "aria-label": "Back to top",
    style: {
      position: "fixed",
      bottom: 28,
      right: 28,
      zIndex: 480,
      width: 56,
      height: 56,
      borderRadius: "50%",
      border: "none",
      cursor: "pointer",
      background: hover ? "var(--pink-600)" : "var(--ink-900)",
      color: "var(--white)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0) scale(1)" : "translateY(16px) scale(0.85)",
      pointerEvents: visible ? "auto" : "none",
      transition: "opacity 300ms var(--ease-confident), transform 300ms var(--ease-confident), background-color 150ms",
      boxShadow: "var(--shadow-md)"
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "20",
    height: "20",
    viewBox: "0 0 20 20",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M10 15V4M10 4L4.5 9.5M10 4L15.5 9.5",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })));
}
window.JMK = window.JMK || {};
window.JMK.BackToTop = BackToTop;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/BackToTop.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/Contact.jsx
try { (() => {
function Contact() {
  const {
    Reveal
  } = window.JMK;
  const {
    Input,
    Tag,
    Button
  } = window.JMKStudiosDesignSystem_f6070b;
  const services = ["Creative", "Paid Media", "Consulting", "Strategy", "Other"];
  const natures = ["Personal", "Business"];
  const [selectedServices, setSelectedServices] = React.useState([]);
  const [nature, setNature] = React.useState(null);
  const [sent, setSent] = React.useState(false);
  const toggleService = s => {
    setSelectedServices(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);
  };
  return /*#__PURE__*/React.createElement("section", {
    id: "contact-us",
    style: {
      background: "var(--color-primary)",
      padding: "140px clamp(20px,5vw,64px)"
    }
  }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-editorial)",
      fontStyle: "italic",
      fontSize: "clamp(24px,3.2vw,38px)",
      lineHeight: 1.25,
      color: "var(--ink-900)",
      maxWidth: 760,
      margin: "0 0 88px"
    }
  }, "\u201CThe journey to success is a collective adventure\u2014reaching out for help is the compass that guides us to new horizons.\u201D")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 64
    }
  }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-editorial)",
      fontSize: "clamp(40px,6vw,88px)",
      lineHeight: 1,
      margin: "0 0 24px",
      color: "var(--ink-900)"
    }
  }, "Get in Touch"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--text-lg)",
      color: "rgba(17,17,17,0.7)",
      maxWidth: 420
    }
  }, "Tell us what you're building. We'll get back to you within two working days.")), /*#__PURE__*/React.createElement(Reveal, {
    delay: 120
  }, sent ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-editorial)",
      fontSize: "var(--text-2xl)",
      color: "var(--ink-900)"
    }
  }, "Thanks \u2014 we'll be in touch.") : /*#__PURE__*/React.createElement("form", {
    onSubmit: e => {
      e.preventDefault();
      setSent(true);
    },
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 28,
      maxWidth: 440
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 20
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "First name*",
    placeholder: "First name",
    required: true
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Last name",
    placeholder: "Last name"
  })), /*#__PURE__*/React.createElement(Input, {
    label: "Email*",
    placeholder: "you@company.com",
    type: "email",
    required: true
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Phone*",
    placeholder: "+44\u2026",
    type: "tel",
    required: true
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      fontFamily: "var(--font-ui)",
      fontSize: "var(--text-2xs)",
      fontWeight: 600,
      letterSpacing: "var(--tracking-wide)",
      textTransform: "uppercase",
      color: "var(--ink-500)",
      marginBottom: 12
    }
  }, "How Can We Help?*"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      flexWrap: "wrap"
    }
  }, services.map(s => /*#__PURE__*/React.createElement(Tag, {
    key: s,
    active: selectedServices.includes(s),
    onClick: () => toggleService(s)
  }, s)))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      fontFamily: "var(--font-ui)",
      fontSize: "var(--text-2xs)",
      fontWeight: 600,
      letterSpacing: "var(--tracking-wide)",
      textTransform: "uppercase",
      color: "var(--ink-500)",
      marginBottom: 12
    }
  }, "Nature of Service*"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8
    }
  }, natures.map(n => /*#__PURE__*/React.createElement(Tag, {
    key: n,
    active: nature === n,
    onClick: () => setNature(n)
  }, n)))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Button, {
    variant: "dark",
    size: "lg",
    type: "submit"
  }, "Next"))))));
}
window.JMK = window.JMK || {};
window.JMK.Contact = Contact;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/Contact.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/Cursor.jsx
try { (() => {
// Custom cursor: dot + trailing ring, scales/inverts over [data-cursor="link"]
function Cursor() {
  const ringRef = React.useRef(null);
  const dotRef = React.useRef(null);
  const pos = React.useRef({
    x: 0,
    y: 0
  });
  const ring = React.useRef({
    x: 0,
    y: 0
  });
  const [big, setBig] = React.useState(false);
  React.useEffect(() => {
    const move = e => {
      pos.current = {
        x: e.clientX,
        y: e.clientY
      };
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX - 3}px, ${e.clientY - 3}px, 0)`;
      }
      const el = e.target.closest && e.target.closest('[data-cursor="link"]');
      setBig(!!el);
    };
    window.addEventListener("mousemove", move);
    let raf;
    const tick = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.18;
      ring.current.y += (pos.current.y - ring.current.y) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.current.x - 20}px, ${ring.current.y - 20}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(raf);
    };
  }, []);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    ref: ringRef,
    style: {
      position: "fixed",
      top: 0,
      left: 0,
      width: 40,
      height: 40,
      borderRadius: "50%",
      border: "1.5px solid #111111",
      pointerEvents: "none",
      zIndex: 9999,
      mixBlendMode: "difference",
      transition: "width 200ms var(--ease-confident), height 200ms var(--ease-confident), opacity 200ms",
      transform: `scale(${big ? 1.8 : 1})`,
      opacity: 0.9
    }
  }), /*#__PURE__*/React.createElement("div", {
    ref: dotRef,
    style: {
      position: "fixed",
      top: 0,
      left: 0,
      width: 6,
      height: 6,
      borderRadius: "50%",
      background: "#FF62B1",
      pointerEvents: "none",
      zIndex: 9999
    }
  }));
}
window.JMK = window.JMK || {};
window.JMK.Cursor = Cursor;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/Cursor.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/Expertise.jsx
try { (() => {
const EXPERTISE_ITEMS = [{
  name: "Creative",
  tag: "Your Story, Your Impact.",
  copy: "Audience reactions and behaviours are the heartbeat of the narrative — a LinkedIn post gets the same strategic consideration as a national OOH campaign."
}, {
  name: "Strategy",
  tag: "Cultivating Inspirational Bonds with the End Consumer.",
  copy: "Business strategy, marketing plans, campaigns and PR — all focused on strengthening the relationship between a brand and its audience."
}, {
  name: "Consulting",
  tag: "Our Minds for the Taking.",
  copy: "We decode consumer attention, cultural shifts and changing behaviour into clear opportunities and practical roadmaps."
}, {
  name: "Paid Media",
  tag: "Business Returns. Not Just Reach & Clicks.",
  copy: "We plan, create, buy, optimise and analyse campaigns around the actions that matter to your business — not surface-level metrics."
}, {
  name: "Platform Build",
  tag: "Building Digital Platforms That Drive Impact.",
  copy: "Websites, portals and internal tools that balance visual quality, performance and measurable value."
}, {
  name: "Digital Enablement",
  tag: "Empowering Growth Through Digital Transformation.",
  copy: "MarTech, automation, AI, CRM and analytics — practical technology that solves a genuine problem."
}];
function Expertise() {
  const {
    Reveal
  } = window.JMK;
  const [activeIdx, setActiveIdx] = React.useState(null);
  return /*#__PURE__*/React.createElement("section", {
    id: "our-expertise",
    style: {
      background: "#ffffff",
      padding: "140px clamp(20px,5vw,64px)"
    }
  }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-editorial)",
      fontSize: "clamp(36px,5vw,64px)",
      margin: "0 0 64px",
      color: "var(--ink-900)"
    }
  }, "Our Expertise")), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: "1px solid var(--color-border)"
    }
  }, EXPERTISE_ITEMS.map((item, i) => /*#__PURE__*/React.createElement(Reveal, {
    key: item.name,
    delay: i * 40
  }, /*#__PURE__*/React.createElement("a", {
    href: "#contact-us",
    "data-cursor": "link",
    onMouseEnter: () => setActiveIdx(i),
    onMouseLeave: () => setActiveIdx(null),
    style: {
      display: "grid",
      gridTemplateColumns: "60px 1fr 1fr",
      alignItems: "center",
      gap: 24,
      padding: "36px 0",
      textDecoration: "none",
      borderBottom: "1px solid var(--color-border)",
      transition: "padding-left 300ms var(--ease-confident)",
      paddingLeft: activeIdx === i ? 16 : 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--text-xs)",
      color: "var(--ink-300)"
    }
  }, "0", i + 1), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-editorial)",
      fontSize: "clamp(26px,3.4vw,44px)",
      color: activeIdx === i ? "var(--color-primary)" : "var(--ink-900)",
      transition: "color 200ms"
    }
  }, item.name), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--text-sm)",
      color: "var(--ink-500)",
      maxWidth: 420,
      justifySelf: "end",
      textAlign: "right"
    }
  }, activeIdx === i ? item.copy : item.tag))))));
}
window.JMK = window.JMK || {};
window.JMK.Expertise = Expertise;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/Expertise.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/Footer.jsx
try { (() => {
function Footer() {
  const items = ["Home", "Our Story", "Our Work", "Our Expertise", "Our Originals", "Our Awards", "Contact Us"];
  const socials = ["Instagram", "Facebook", "Youtube", "Twitter", "LinkedIn", "TikTok"];
  const socialHandle = "@wearejmkstudios";
  const socialUrls = {
    Instagram: "https://instagram.com/wearejmkstudios",
    Facebook: "https://facebook.com/wearejmkstudios",
    Youtube: "https://youtube.com/@wearejmkstudios",
    Twitter: "https://twitter.com/wearejmkstudios",
    LinkedIn: "https://linkedin.com/company/wearejmkstudios",
    TikTok: "https://tiktok.com/@wearejmkstudios"
  };
  const colStyle = {
    display: "flex",
    flexDirection: "column",
    gap: 8
  };
  const labelStyle = {
    fontFamily: "var(--font-ui)",
    fontSize: "var(--text-2xs)",
    fontWeight: 600,
    letterSpacing: "var(--tracking-wide)",
    textTransform: "uppercase",
    color: "var(--ink-300)"
  };
  const valueStyle = {
    fontFamily: "var(--font-ui)",
    fontSize: "var(--text-sm)",
    color: "var(--ink-700)",
    textDecoration: "none"
  };
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: "#ffffff",
      padding: "80px clamp(20px,5vw,64px) 40px",
      borderTop: "1px solid var(--color-border)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1.4fr 1fr 1fr 1fr 1fr",
      gap: 32,
      marginBottom: 56
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-full-colour.png",
    alt: "JMK Studios",
    style: {
      height: 38
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: colStyle
  }, /*#__PURE__*/React.createElement("span", {
    style: labelStyle
  }, "Phone & WhatsApp"), /*#__PURE__*/React.createElement("a", {
    href: "tel:+447784859286",
    "data-cursor": "link",
    style: valueStyle
  }, "+44 7784 859286")), /*#__PURE__*/React.createElement("div", {
    style: colStyle
  }, /*#__PURE__*/React.createElement("span", {
    style: labelStyle
  }, "Email"), /*#__PURE__*/React.createElement("a", {
    href: "mailto:contact@wearejmkstudios.io",
    "data-cursor": "link",
    style: valueStyle
  }, "contact@wearejmkstudios.io")), /*#__PURE__*/React.createElement("div", {
    style: colStyle
  }, /*#__PURE__*/React.createElement("span", {
    style: labelStyle
  }, "Socials"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 4
    }
  }, socials.map(s => /*#__PURE__*/React.createElement("a", {
    key: s,
    href: socialUrls[s],
    target: "_blank",
    rel: "noreferrer",
    "data-cursor": "link",
    style: valueStyle
  }, s)), /*#__PURE__*/React.createElement("span", {
    style: {
      ...valueStyle,
      color: "var(--ink-300)",
      fontSize: "var(--text-2xs)"
    }
  }, socialHandle))), /*#__PURE__*/React.createElement("div", {
    style: colStyle
  }, /*#__PURE__*/React.createElement("span", {
    style: labelStyle
  }, "Studio"), /*#__PURE__*/React.createElement("span", {
    style: valueStyle
  }, "London, UK"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      gap: 24,
      paddingTop: 24,
      borderTop: "1px solid var(--color-border)"
    }
  }, /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      gap: 24,
      flexWrap: "wrap"
    }
  }, items.map(item => /*#__PURE__*/React.createElement("a", {
    key: item,
    href: "#" + item.toLowerCase().replace(/\s+/g, "-"),
    "data-cursor": "link",
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--text-xs)",
      color: "var(--ink-500)",
      textDecoration: "none"
    }
  }, item))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 24,
      alignItems: "center",
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    "data-cursor": "link",
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--text-2xs)",
      color: "var(--ink-300)",
      textDecoration: "none"
    }
  }, "Cookie Policy"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    "data-cursor": "link",
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--text-2xs)",
      color: "var(--ink-300)",
      textDecoration: "none"
    }
  }, "Privacy Policy"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--text-2xs)",
      color: "var(--ink-300)"
    }
  }, "\xA9 JMK Studios. All Rights Reserved."))));
}
window.JMK = window.JMK || {};
window.JMK.Footer = Footer;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/Footer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/HandDrawnMenuIcon.jsx
try { (() => {
// Hand-drawn style hamburger — wobbly bezier strokes + a subtle SVG turbulence filter for a sketched line quality.
function HandDrawnMenuIcon({
  open,
  size = 30
}) {
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 30 30",
    style: {
      display: "block"
    }
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("filter", {
    id: "jmk-sketch",
    x: "-20%",
    y: "-20%",
    width: "140%",
    height: "140%"
  }, /*#__PURE__*/React.createElement("feTurbulence", {
    type: "fractalNoise",
    baseFrequency: "0.9",
    numOctaves: "2",
    seed: "4",
    result: "noise"
  }), /*#__PURE__*/React.createElement("feDisplacementMap", {
    in: "SourceGraphic",
    in2: "noise",
    scale: "1.6",
    xChannelSelector: "R",
    yChannelSelector: "G"
  }))), /*#__PURE__*/React.createElement("g", {
    filter: "url(#jmk-sketch)",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.4",
    strokeLinecap: "round"
  }, open ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M6 7 L24 23.5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M24 6.5 L6.3 23"
  })) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M4.5 8.2 C10 7.4, 20 7.6, 25.3 8.6"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M4.8 15.1 C12 14.6, 18 15.4, 25.1 14.7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M4.6 21.8 C11 22.6, 19 21.5, 25.4 22.3"
  }))));
}
window.JMK = window.JMK || {};
window.JMK.HandDrawnMenuIcon = HandDrawnMenuIcon;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/HandDrawnMenuIcon.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/Hero.jsx
try { (() => {
function Hero() {
  const {
    useScrollY
  } = window.JMK;
  const {
    Button
  } = window.JMKStudiosDesignSystem_f6070b;
  const y = useScrollY();
  const stackedWords = ["Think", "Outside", "The"];
  const speeds = [0.18, 0.32, 0.24];
  return /*#__PURE__*/React.createElement("section", {
    id: "home",
    style: {
      position: "relative",
      height: "100dvh",
      minHeight: "100vh",
      background: "#111111",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      padding: "140px clamp(20px,5vw,64px) 80px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: "18%",
      right: "8%",
      width: 340,
      height: 340,
      borderRadius: "50%",
      background: "var(--color-primary)",
      opacity: 0.16,
      filter: "blur(40px)",
      animation: "heroDrift1 16s ease-in-out infinite",
      transform: `translateY(${y * 0.15}px)`
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      bottom: "10%",
      left: "6%",
      width: 220,
      height: 220,
      borderRadius: "50%",
      background: "var(--color-secondary)",
      opacity: 0.14,
      filter: "blur(40px)",
      animation: "heroDrift2 13s ease-in-out infinite",
      transform: `translateY(${-y * 0.1}px)`
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      zIndex: 2,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      gap: 24
    }
  }, /*#__PURE__*/React.createElement("div", null, stackedWords.map((w, i) => /*#__PURE__*/React.createElement("div", {
    key: w,
    style: {
      fontFamily: "var(--font-editorial)",
      fontWeight: 500,
      fontSize: "clamp(56px, 11vw, 160px)",
      lineHeight: 0.92,
      color: "var(--white)",
      transform: `translateX(${-y * speeds[i]}px)`,
      transition: "transform 60ms linear",
      whiteSpace: "nowrap"
    }
  }, w))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 400,
      fontSize: "clamp(64px, 13vw, 190px)",
      lineHeight: 1,
      color: "var(--color-primary)",
      transform: `translateX(${y * 0.3}px)`,
      transition: "transform 60ms linear",
      whiteSpace: "nowrap",
      flexShrink: 0
    }
  }, "Box.")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      zIndex: 2,
      marginTop: 56,
      display: "flex",
      alignItems: "flex-end",
      justifyContent: "space-between",
      gap: 32,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--text-lg)",
      color: "rgba(255,255,255,0.72)",
      maxWidth: 460,
      margin: 0
    }
  }, "An independent creative, strategy and digital studio. We blend art with data \u2014 creating work that resonates, not just reaches."), /*#__PURE__*/React.createElement("a", {
    href: "#contact-us",
    "data-cursor": "link",
    style: {
      textDecoration: "none"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg"
  }, "Let's Create Magic\u2026"))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      bottom: 32,
      left: "50%",
      transform: "translateX(-50%)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      width: 14,
      height: 14,
      borderRight: "2px solid rgba(255,255,255,0.6)",
      borderBottom: "2px solid rgba(255,255,255,0.6)",
      transform: "rotate(45deg)",
      animation: "heroArrowBounce 1.8s ease-in-out infinite"
    }
  })));
}
window.JMK = window.JMK || {};
window.JMK.Hero = Hero;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/Motion.jsx
try { (() => {
// Scroll-reveal wrapper: fades/rises into place once in view.
function Reveal({
  children,
  delay = 0,
  style = {}
}) {
  const ref = React.useRef(null);
  const [shown, setShown] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) setShown(true);
      });
    }, {
      threshold: 0.15
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    style: {
      opacity: shown ? 1 : 0,
      transform: shown ? "translateY(0)" : "translateY(36px)",
      transition: `opacity 700ms var(--ease-confident) ${delay}ms, transform 700ms var(--ease-confident) ${delay}ms`,
      ...style
    }
  }, children);
}

// Tracks window scrollY, returns it for parallax math.
function useScrollY() {
  const [y, setY] = React.useState(typeof window !== "undefined" ? window.scrollY : 0);
  React.useEffect(() => {
    let raf;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        setY(window.scrollY);
        raf = null;
      });
    };
    window.addEventListener("scroll", onScroll, {
      passive: true
    });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return y;
}
window.JMK = window.JMK || {};
window.JMK.Reveal = Reveal;
window.JMK.useScrollY = useScrollY;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/Motion.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/Nav.jsx
try { (() => {
function Nav() {
  const {
    HandDrawnMenuIcon
  } = window.JMK;
  const {
    Button
  } = window.JMKStudiosDesignSystem_f6070b;
  const [open, setOpen] = React.useState(false);
  const [solid, setSolid] = React.useState(false);
  const [hidden, setHidden] = React.useState(false);
  const lastY = React.useRef(0);
  const items = ["Home", "Our Story", "Our Work", "Our Expertise", "Our Originals", "Our Awards", "Contact Us"];
  React.useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 40);
      setHidden(y > lastY.current && y > 120);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, {
      passive: true
    });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 500,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "18px clamp(20px, 5vw, 64px)",
      background: solid ? "rgba(255,255,255,0.92)" : "transparent",
      backdropFilter: solid ? "blur(10px)" : "none",
      borderBottom: solid ? "1px solid var(--color-border)" : "1px solid transparent",
      transform: hidden && !open ? "translateY(-100%)" : "translateY(0)",
      transition: "background var(--duration-base) var(--ease-confident), border-color var(--duration-base) var(--ease-confident), transform var(--duration-base) var(--ease-confident)"
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#home",
    "data-cursor": "link",
    style: {
      display: "flex",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-full-colour.png",
    alt: "JMK Studios",
    style: {
      height: 42
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      color: "#111111"
    }
  }, /*#__PURE__*/React.createElement(window.JMK.AISearch, null), /*#__PURE__*/React.createElement("button", {
    "data-cursor": "link",
    onClick: () => setOpen(!open),
    style: {
      background: "none",
      border: "none",
      cursor: "pointer",
      color: "#111111",
      padding: 6
    },
    "aria-label": "Menu"
  }, /*#__PURE__*/React.createElement(HandDrawnMenuIcon, {
    open: open
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      inset: 0,
      zIndex: 490,
      background: "#111111",
      transform: open ? "translateY(0)" : "translateY(-100%)",
      transition: "transform 520ms var(--ease-confident)",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      padding: "0 clamp(24px, 8vw, 96px)"
    }
  }, /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 6
    }
  }, items.map((item, i) => /*#__PURE__*/React.createElement("a", {
    key: item,
    href: "#" + item.toLowerCase().replace(/\s+/g, "-"),
    "data-cursor": "link",
    onClick: () => setOpen(false),
    style: {
      fontFamily: "var(--font-editorial)",
      fontSize: "clamp(32px, 7vw, 72px)",
      color: "var(--white)",
      textDecoration: "none",
      lineHeight: 1.1,
      opacity: open ? 1 : 0,
      transform: open ? "translateX(0)" : "translateX(-24px)",
      transition: `opacity 420ms var(--ease-confident) ${i * 45}ms, transform 420ms var(--ease-confident) ${i * 45}ms, color 150ms`
    },
    onMouseEnter: e => e.currentTarget.style.color = "var(--color-primary)",
    onMouseLeave: e => e.currentTarget.style.color = "var(--white)"
  }, item)))));
}
window.JMK = window.JMK || {};
window.JMK.Nav = Nav;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/Nav.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/Originals.jsx
try { (() => {
// Sanity-CMS-shaped placeholder blog/editorial content ("Our Originals") — this is the site's blog section.
// Set a real YouTube video ID to show the featured video embed (the only YT embed on the site).
const FEATURED_YOUTUBE_ID = "";
function Originals() {
  const {
    Reveal
  } = window.JMK;
  return /*#__PURE__*/React.createElement("section", {
    id: "our-originals",
    style: {
      background: "#ffffff",
      padding: "140px clamp(20px,5vw,64px)"
    }
  }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-editorial)",
      fontSize: "clamp(36px,5vw,64px)",
      margin: "0 0 12px",
      color: "var(--ink-900)"
    }
  }, "Our Originals"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--text-base)",
      color: "var(--ink-500)",
      margin: "0 0 48px",
      maxWidth: 520
    }
  }, "Thinking from inside the studio \u2014 culture, strategy and craft, published as it happens.")), /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      aspectRatio: "16/9",
      background: "#111111",
      borderRadius: "var(--radius-md)",
      overflow: "hidden",
      marginBottom: 0
    }
  }, FEATURED_YOUTUBE_ID ? /*#__PURE__*/React.createElement("iframe", {
    src: `https://www.youtube-nocookie.com/embed/${FEATURED_YOUTUBE_ID}`,
    title: "Featured video",
    style: {
      position: "absolute",
      inset: 0,
      width: "100%",
      height: "100%",
      border: 0
    },
    allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
    allowFullScreen: true
  }) : /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "rgba(255,255,255,0.4)",
      fontFamily: "var(--font-ui)",
      fontSize: "var(--text-sm)",
      textAlign: "center",
      padding: 24
    }
  }, "Set FEATURED_YOUTUBE_ID in Originals.jsx to embed the studio reel here."))));
}
window.JMK = window.JMK || {};
window.JMK.Originals = Originals;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/Originals.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/Quote.jsx
try { (() => {
function Quote() {
  const {
    Reveal
  } = window.JMK;
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--color-primary)",
      padding: "120px clamp(20px,5vw,64px)"
    }
  }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 900
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-editorial)",
      fontStyle: "italic",
      fontSize: "clamp(32px,5vw,56px)",
      lineHeight: 1.08,
      color: "var(--ink-900)",
      margin: "0 0 32px"
    }
  }, "Expertise\u2026", /*#__PURE__*/React.createElement("br", null), "The compass of proficiency."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--text-lg)",
      lineHeight: "var(--leading-relaxed)",
      color: "rgba(17,17,17,0.75)",
      maxWidth: 640,
      margin: 0
    }
  }, "Whether it's infusing creativity into personal endeavours or strategically shaping business initiatives, we seamlessly navigate the delicate balance. You can call it a true mix of art and maths. Your vision \u2014 artistic or strategic \u2014 finds a home here, because we've got you covered."))));
}
window.JMK = window.JMK || {};
window.JMK.Quote = Quote;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/Quote.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/Splash.jsx
try { (() => {
// Splash / loading screen shown on first paint, animates the JMK logo, then fades to reveal the site.
function Splash() {
  const [visible, setVisible] = React.useState(true);
  const [fading, setFading] = React.useState(false);
  React.useEffect(() => {
    const MIN_MS = 1100;
    const start = Date.now();
    const finish = () => {
      const elapsed = Date.now() - start;
      const wait = Math.max(0, MIN_MS - elapsed);
      window.setTimeout(() => {
        setFading(true);
        window.setTimeout(() => setVisible(false), 480);
      }, wait);
    };
    if (document.readyState === "complete") finish();else {
      window.addEventListener("load", finish);
      return () => window.removeEventListener("load", finish);
    }
  }, []);
  if (!visible) return null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      inset: 0,
      zIndex: 9999,
      background: "#111111",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      opacity: fading ? 0 : 1,
      transition: "opacity 480ms var(--ease-confident, ease)",
      pointerEvents: fading ? "none" : "auto"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-full-colour.png",
    alt: "JMK Studios",
    style: {
      width: "clamp(160px, 22vw, 260px)",
      animation: "splashLogoIn 900ms var(--ease-confident, ease) forwards, splashPulse 1600ms ease-in-out 900ms infinite"
    }
  }));
}
window.JMK = window.JMK || {};
window.JMK.Splash = Splash;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/Splash.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/Story.jsx
try { (() => {
function Story() {
  const {
    Reveal,
    useScrollY
  } = window.JMK;
  const y = useScrollY();
  return /*#__PURE__*/React.createElement("section", {
    id: "our-story",
    style: {
      background: "#ffffff",
      padding: "140px clamp(20px,5vw,64px)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1.1fr 1fr",
      gap: 64,
      alignItems: "center",
      marginBottom: 120
    }
  }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--text-2xs)",
      letterSpacing: "var(--tracking-wider)",
      textTransform: "uppercase",
      color: "var(--color-secondary)",
      fontWeight: 600,
      marginBottom: 20
    }
  }, "Our Story"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-editorial)",
      fontSize: "clamp(36px,5vw,64px)",
      lineHeight: 1.02,
      margin: "0 0 28px",
      color: "var(--ink-900)"
    }
  }, "Our Vision"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--text-lg)",
      lineHeight: "var(--leading-relaxed)",
      color: "var(--ink-700)",
      maxWidth: 520,
      margin: "0 0 20px"
    }
  }, "Since our inception in 2015, JMK Studios has been on a relentless journey, pushing the boundaries in the pursuit of harmonizing art and data to craft visually stunning masterpieces. Our unwavering vision is to inspire and empower our clients to 'Think Outside the Box,' unlocking the full spectrum of creative possibilities."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--text-base)",
      lineHeight: "var(--leading-relaxed)",
      color: "var(--ink-500)",
      maxWidth: 520
    }
  }, "We're here to orchestrate magic through our distinctive blend of creativity and data-driven solutions. At JMK Studios, we don't just tell stories; we craft experiences that leave a lasting impact, making every project a masterpiece and every collaboration a transformative journey."))), /*#__PURE__*/React.createElement(Reveal, {
    delay: 120
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      aspectRatio: "4/5",
      overflow: "hidden",
      borderRadius: "var(--radius-md)"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/photography/photo-story-team.jpg",
    alt: "JMK Studios on set",
    style: {
      position: "absolute",
      inset: "-10% -10%",
      width: "120%",
      height: "120%",
      objectFit: "cover",
      transform: `translateY(${y * 0.06}px)`
    }
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: 40,
      borderTop: "1px solid var(--color-border)",
      paddingTop: 64
    }
  }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--text-2xs)",
      letterSpacing: "var(--tracking-wider)",
      textTransform: "uppercase",
      color: "var(--color-primary)",
      fontWeight: 600,
      marginBottom: 16
    }
  }, "Our Mission"), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: "var(--font-editorial)",
      fontSize: "var(--text-2xl)",
      margin: "0 0 16px",
      color: "var(--ink-900)"
    }
  }, "Unlocking Creativity at Scale"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--text-base)",
      lineHeight: "var(--leading-relaxed)",
      color: "var(--ink-500)"
    }
  }, "We believe creativity knows no bounds, and our mission is to unlock it on a grand scale \u2014 inspiring and guiding individuals and businesses to think outside the box, with the tools, expertise and vision to turn ideas into masterpieces.")), /*#__PURE__*/React.createElement(Reveal, {
    delay: 60
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--text-2xs)",
      letterSpacing: "var(--tracking-wider)",
      textTransform: "uppercase",
      color: "var(--color-primary)",
      fontWeight: 600,
      marginBottom: 16
    }
  }, "Purpose"), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: "var(--font-editorial)",
      fontSize: "var(--text-2xl)",
      margin: "0 0 16px",
      color: "var(--ink-900)"
    }
  }, "Stories That Matter"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--text-base)",
      lineHeight: "var(--leading-relaxed)",
      color: "var(--ink-500)"
    }
  }, "Beyond commercial services, our original projects and documentaries shine a light on overlooked issues and amplify voices that need to be heard \u2014 storytelling with the power to drive change.")), /*#__PURE__*/React.createElement(Reveal, {
    delay: 120
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--text-2xs)",
      letterSpacing: "var(--tracking-wider)",
      textTransform: "uppercase",
      color: "var(--color-primary)",
      fontWeight: 600,
      marginBottom: 16
    }
  }, "Approach"), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: "var(--font-editorial)",
      fontSize: "var(--text-2xl)",
      margin: "0 0 16px",
      color: "var(--ink-900)"
    }
  }, "When Art Meets Science"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--text-base)",
      lineHeight: "var(--leading-relaxed)",
      color: "var(--ink-500)"
    }
  }, "We reverse-engineer from the outcomes we seek \u2014 deconstructing goals and aligning them with data-driven strategy, so imaginative concepts deliver tangible results."))));
}
window.JMK = window.JMK || {};
window.JMK.Story = Story;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/Story.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/Work.jsx
try { (() => {
// Sanity-CMS-shaped placeholder data: title / excerpt / cover / tags — swap for a real Sanity query of this shape.
const WORK_ITEMS = [{
  title: "Simba & KSI \"Loose\" Activation Campaign",
  service: "Commercial",
  excerpt: "A high-energy retail activation built to launch Simba & KSI's Loose drink.",
  cover: "../../assets/photography/photo-work-01.jpg"
}, {
  title: "St. Luce Brothers",
  service: "Music Videos",
  excerpt: "A music video production capturing raw performance and energy.",
  cover: "../../assets/photography/work-music-videos.jpg"
}, {
  title: "Kickers Campaign",
  service: "Commercial",
  excerpt: "Product-led commercial work spotlighting the brand's heritage silhouette.",
  cover: "../../assets/photography/photo-work-commercial.jpg"
}, {
  title: "Behind the Scenes - Tom Bryan",
  service: "Documentary/BTS",
  excerpt: "On-location behind-the-scenes coverage of Tom Bryan's creative process.",
  cover: "../../assets/photography/work-documentary-bts.jpg"
}, {
  title: "SALT - Halloween Party 2022",
  service: "Corporate/Live Events",
  excerpt: "Full event coverage from set-up through to last dance.",
  cover: "../../assets/photography/work-corporate-events.jpg"
}, {
  title: "OG Emmy - Editorial Shoot",
  service: "Editorial",
  excerpt: "Styled editorial photography built around bold, contrast-driven visuals.",
  cover: "../../assets/photography/work-editorial.jpg"
}, {
  title: "Behind the Scenes - Mercy Worldwide 2018",
  service: "Lifestyle/Fashion",
  excerpt: "Lifestyle storytelling shot on the road with Mercy Worldwide.",
  cover: "../../assets/photography/work-lifestyle-fashion.jpg"
}, {
  title: "Wedding Photography",
  service: "Personal/Life Events",
  excerpt: "Candid, unscripted moments from a real celebration day.",
  cover: "../../assets/photography/work-personal-life-events.jpg"
}];
const CLIENT_LOGOS = [{
  name: "Shopify Partners",
  src: "../../assets/clients/shopify-partners.png"
}, {
  name: "Wix Partner — Creator",
  src: "../../assets/clients/wix-partner-creator.png"
}];
function Work() {
  const {
    Reveal
  } = window.JMK;
  const {
    Tag,
    Badge
  } = window.JMKStudiosDesignSystem_f6070b;
  const filters = ["All", "Web Design", "Music Videos", "Commercial", "Documentary/BTS", "Corporate/Live Events", "Editorial", "Lifestyle/Fashion", "Personal/Life Events"];
  const [active, setActive] = React.useState("All");
  const items = active === "All" ? WORK_ITEMS : WORK_ITEMS.filter(w => w.service === active);
  const tones = ["pink", "blue", "dark"];
  return /*#__PURE__*/React.createElement("section", {
    id: "our-work",
    style: {
      background: "var(--color-surface-sunken)",
      padding: "140px clamp(20px,5vw,64px)"
    }
  }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 48
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-editorial)",
      fontSize: "clamp(36px,5vw,64px)",
      margin: "0 0 32px",
      color: "var(--ink-900)"
    }
  }, "Our Work"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      flexWrap: "wrap"
    }
  }, filters.map(f => /*#__PURE__*/React.createElement(Tag, {
    key: f,
    active: active === f,
    onClick: () => setActive(f)
  }, f))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: 24,
      marginBottom: 96
    }
  }, items.map((item, i) => /*#__PURE__*/React.createElement(Reveal, {
    key: item.title + i,
    delay: i * 50
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    "data-cursor": "link",
    style: {
      textDecoration: "none",
      display: "block"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: "4/3",
      background: "#111111",
      borderRadius: "var(--radius-md)",
      marginBottom: 16,
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: item.cover,
    alt: item.service,
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: tones[i % tones.length]
  }, item.service)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-editorial)",
      fontSize: "var(--text-xl)",
      color: "var(--ink-900)",
      marginBottom: 4
    }
  }, item.title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--text-sm)",
      color: "var(--ink-500)"
    }
  }, item.excerpt))))), /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: "1px solid var(--color-border)",
      paddingTop: 56
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--text-2xs)",
      letterSpacing: "var(--tracking-wider)",
      textTransform: "uppercase",
      color: "var(--ink-500)",
      fontWeight: 600,
      marginBottom: 8
    }
  }, "Some of Our Clients"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--text-base)",
      color: "var(--ink-500)",
      margin: "0 0 32px"
    }
  }, "That we've helped turn ideas into magic."), /*#__PURE__*/React.createElement("div", {
    style: {
      border: "1px solid var(--color-border)",
      borderRadius: "var(--radius-md)",
      overflow: "hidden",
      marginBottom: 24
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/clients/client-logos-marquee.gif",
    alt: "Client logos",
    style: {
      display: "block",
      width: "100%",
      height: "auto"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(2, 1fr)",
      gap: 16,
      maxWidth: 420
    }
  }, CLIENT_LOGOS.map(c => /*#__PURE__*/React.createElement("div", {
    key: c.name,
    style: {
      aspectRatio: "3/1",
      background: "var(--color-surface)",
      border: "1px solid var(--color-border)",
      borderRadius: "var(--radius-md)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: 16
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: c.src,
    alt: c.name,
    style: {
      maxWidth: "100%",
      maxHeight: "100%",
      objectFit: "contain"
    }
  })))))));
}
window.JMK = window.JMK || {};
window.JMK.Work = Work;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/Work.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Tabs = __ds_scope.Tabs;

})();
