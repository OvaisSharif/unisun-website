import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import "./UnisunRevealHero.css";

// How long the finished UNISUN wordmark with initial circle is held
// before the circle expands outward to reveal the full hero image.
const SHOWCASE_HOLD_MS = 600;

// Starts sliding the navbar in as the circle expands so both settle together
// before the hero text finishes appearing.
const NAV_IN_MS = 350;

export default function UnisunRevealHero({
  copy,
  isArabic,
  onExplore,
  onQuote,
  onProductQuote,
}) {
  const rootRef = useRef(null);
  const pillRef = useRef(null);
  const wordRef = useRef(null);
  const paperRef = useRef(null);
  const footerRef = useRef(null);
  const ruleRef = useRef(null);
  const hairlineRef = useRef(null);
  const showRef = useRef(null);
  const pillImgRef = useRef(null);
  const holdRef = useRef(null);
  const navTimerRef = useRef(null);
  const busyRef = useRef(false);
  const [busy, setBusy] = useState(false);
  const [showcase, setShowcase] = useState(false);

  const reducedMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Site header: hidden during the intro while .topline stays visible; hero is
  // pulled up over .site-header's space. Shown again via setChrome(false).
  const setChrome = useCallback((hidden, instant = false) => {
    const root = rootRef.current;
    const html = document.documentElement;
    if (!root) return;
    const h = document.querySelector(".site-header")?.offsetHeight || 0;
    if (instant) {
      html.classList.add("unisun-intro-instant");
      root.style.transition = "none";
    }
    html.classList.toggle("unisun-intro", hidden);
    root.style.marginTop = hidden ? `-${h}px` : "0px";
    if (instant) {
      root.getBoundingClientRect(); // flush so nothing animates on first paint
      requestAnimationFrame(() => {
        html.classList.remove("unisun-intro-instant");
        root.style.transition = "";
      });
    }
  }, []);

  useLayoutEffect(() => {
    setChrome(true, true);
    return () => {
      clearTimeout(navTimerRef.current);
      document.documentElement.classList.remove(
        "unisun-intro",
        "unisun-intro-instant",
      );
    };
  }, [setChrome]);

  // Measure the initial circle between UNI and SUN:
  // 1) --ur-r-start: starting circle radius (from 1.81em / 160px)
  // 2) --ur-cx, --ur-cy: center coordinates for the circle expansion
  const setFromClip = useCallback(() => {
    const root = rootRef.current;
    const pill = pillRef.current;
    const show = showRef.current;
    if (!root || !pill || !show) return;
    const r = root.getBoundingClientRect();
    const p = pill.getBoundingClientRect();
    const radius = Math.max(10, Math.round(p.width / 2)) || 90;
    const cx =
      Math.round(p.left + p.width / 2 - r.left) || Math.round(r.width / 2);
    const cy =
      Math.round(p.top + p.height / 2 - r.top) || Math.round(r.height * 0.43);

    root.style.setProperty("--ur-r-start", `${radius}px`);
    root.style.setProperty("--ur-cx", `${cx}px`);
    root.style.setProperty("--ur-cy", `${cy}px`);

    show.style.setProperty("--ur-r-start", `${radius}px`);
    show.style.setProperty("--ur-cx", `${cx}px`);
    show.style.setProperty("--ur-cy", `${cy}px`);
  }, []);

  const openShowcase = useCallback(() => {
    setFromClip();
    showRef.current?.getBoundingClientRect(); // flush styles
    setShowcase(true);
    // navbar comes in smoothly as the hero image opens
    clearTimeout(navTimerRef.current);
    navTimerRef.current = setTimeout(() => setChrome(false), NAV_IN_MS);
  }, [setFromClip, setChrome]);

  const setInitial = useCallback(() => {
    const mobile = window.matchMedia("(max-width: 720px)").matches;
    if (!pillRef.current) return;
    pillRef.current.style.width = mobile ? "2px" : "0.012em";
    pillRef.current.style.height = mobile ? "160px" : "1.81em";
    pillRef.current.style.clipPath = mobile ? "inset(0 50%)" : "inset(50% 0)";
    pillRef.current.style.setProperty("--pill-progress", "0");
    if (wordRef.current) wordRef.current.style.gap = "0.026em";
    if (paperRef.current) paperRef.current.style.opacity = "0";
    if (footerRef.current)
      footerRef.current.style.transform = "translateY(160%)";
    if (ruleRef.current) ruleRef.current.style.transform = "scaleX(0)";
    if (hairlineRef.current) hairlineRef.current.style.opacity = "1";
  }, []);

  const setFinal = useCallback(() => {
    const mobile = window.matchMedia("(max-width: 720px)").matches;
    if (!pillRef.current) return;
    pillRef.current.style.width = mobile ? "160px" : "1.81em";
    pillRef.current.style.height = mobile ? "160px" : "1.81em";
    pillRef.current.style.clipPath = "inset(0)";
    if (wordRef.current)
      wordRef.current.style.gap = mobile ? "0.1em" : "0.085em";
    if (paperRef.current) paperRef.current.style.opacity = "1";
    if (footerRef.current) footerRef.current.style.transform = "translateY(0)";
    if (ruleRef.current) ruleRef.current.style.transform = "scaleX(1)";
    if (hairlineRef.current) hairlineRef.current.style.opacity = "0";
  }, []);

  const playReveal = useCallback(
    async (reverse = false) => {
      const pill = pillRef.current;
      const word = wordRef.current;
      if (!pill || !word) return;
      if (reducedMotion()) {
        setFinal();
        return;
      }

      const mobile = window.matchMedia("(max-width: 720px)").matches;
      const fullSize = mobile ? "160px" : "1.81em";
      const duration = 2100;
      const ease = "cubic-bezier(0.4, 0, 0.2, 1)";

      // Synchronized keyframes: pill width and word gap share the exact same
      // timestamps and easing to eliminate subpixel flex fighting (no shaking).
      const sizeFrames = mobile
        ? [
            { width: "2px", offset: 0 },
            { width: "2px", offset: 0.14 },
            { width: "32px", offset: 0.32 },
            { width: "96px", offset: 0.58 },
            { width: fullSize, offset: 1 },
          ]
        : [
            { width: "0.012em", offset: 0 },
            { width: "0.012em", offset: 0.14 },
            { width: "0.28em", offset: 0.32 },
            { width: "1.05em", offset: 0.58 },
            { width: fullSize, offset: 1 },
          ];

      const gapFrames = [
        { gap: "0.026em", offset: 0 },
        { gap: "0.026em", offset: 0.14 },
        { gap: "0.038em", offset: 0.32 },
        { gap: "0.06em", offset: 0.58 },
        { gap: mobile ? "0.1em" : "0.085em", offset: 1 },
      ];

      const animations = [
        pill.animate(sizeFrames, {
          duration,
          easing: ease,
          fill: "forwards",
        }),
        pill.animate(
          mobile
            ? [{ clipPath: "inset(0 50%)" }, { clipPath: "inset(0)" }]
            : [{ clipPath: "inset(50% 0)" }, { clipPath: "inset(0)" }],
          {
            duration: duration * 0.45,
            easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
            fill: "forwards",
          },
        ),
        word.animate(gapFrames, {
          duration,
          easing: ease,
          fill: "forwards",
        }),
        paperRef.current?.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: duration * 0.33,
          delay: duration * 0.45,
          fill: "forwards",
        }),
        footerRef.current?.animate(
          [{ transform: "translateY(160%)" }, { transform: "translateY(0)" }],
          {
            duration: duration * 0.38,
            delay: duration * 0.52,
            easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
            fill: "forwards",
          },
        ),
        ruleRef.current?.animate(
          [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
          {
            duration: duration * 0.55,
            delay: duration * 0.4,
            easing: "ease-out",
            fill: "forwards",
          },
        ),
        hairlineRef.current?.animate([{ opacity: 0.8 }, { opacity: 0 }], {
          duration: duration * 0.22,
          delay: duration * 0.14,
          easing: "ease-out",
          fill: "forwards",
        }),
      ].filter(Boolean);

      if (reverse) animations.forEach((animation) => animation.reverse());
      await Promise.all(
        animations.map((animation) => animation.finished.catch(() => {})),
      );
      if (reverse) {
        animations.forEach((animation) => animation.cancel());
        setInitial();
      } else {
        setFinal();
      }
    },
    [setFinal, setInitial],
  );

  useEffect(() => {
    let cancelled = false;
    const start = async () => {
      if (document.fonts?.ready) await document.fonts.ready;
      if (cancelled) return;
      if (reducedMotion()) {
        setFinal();
        setChrome(false);
        setShowcase(true);
        return;
      }
      await playReveal(false);
      if (cancelled || busyRef.current) return;
      setFromClip();
      holdRef.current = setTimeout(openShowcase, SHOWCASE_HOLD_MS);
    };
    start();

    const onResize = () => {
      document.getAnimations().forEach((animation) => animation.cancel());
      setFinal();
      setFromClip();
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelled = true;
      clearTimeout(holdRef.current);
      window.removeEventListener("resize", onResize);
      document.getAnimations().forEach((animation) => animation.cancel());
    };
  }, [playReveal, setFinal, openShowcase, setFromClip, setChrome]);

  const replay = async () => {
    if (busyRef.current) return;
    busyRef.current = true;
    setBusy(true);
    clearTimeout(holdRef.current);
    clearTimeout(navTimerRef.current);
    setChrome(true); // navbar leaves again for the replay
    if (showcase) {
      setFromClip(); // closes back into the initial circle
      setShowcase(false);
      await new Promise((resolve) => setTimeout(resolve, 1500));
    }
    await playReveal(true);
    await playReveal(false);
    busyRef.current = false;
    setBusy(false);
    setFromClip();
    holdRef.current = setTimeout(openShowcase, SHOWCASE_HOLD_MS);
  };

  return (
    <section
      className={`unisun-reveal-hero ${showcase ? "is-showcase" : ""}`}
      id="home"
      ref={rootRef}
    >
      <div className="ur-paper" ref={paperRef} aria-hidden="true">
        <svg viewBox="0 0 1440 960" preserveAspectRatio="none">
          {Array.from({ length: 15 }, (_, i) => (
            <path
              key={i}
              d={`M ${-100 + i * 105} 1000 C ${200 + i * 65} 750, ${300 + i * 55} 420, ${850 + i * 60} -100`}
              fill="none"
              stroke="#fff"
              strokeWidth={1.2 + (i % 4) * 0.7}
              opacity={0.55 + (i % 3) * 0.12}
            />
          ))}
        </svg>
      </div>

      {/* Intro alphabet reveal: initial circle framing the hero image */}
      <div className={`ur-center ${isArabic ? "ur-ar" : ""}`}>
        <div className="ur-word" ref={wordRef} aria-label="UNISUN">
          <span>UNI</span>
          <div className="ur-pill" ref={pillRef}>
            <img
              ref={pillImgRef}
              src="/images/hero-image.jpeg"
              alt="UNISUN automotive workshop equipment"
              fetchPriority="high"
            />
            <span className="ur-pill-hairline" ref={hairlineRef} />
          </div>
          <span>SUN</span>
        </div>
        <div className="ur-subtitle">
          <span>
            {isArabic
              ? "معدات وحلول ورش السيارات"
              : "AUTOMOTIVE WORKSHOP EQUIPMENT"}
          </span>
          <i />
          <span>
            {isArabic ? "حلول عملية للأعمال" : "BUILT AROUND YOUR BUSINESS"}
          </span>
        </div>
      </div>

      <footer className="ur-footer" ref={footerRef}>
        <p>
          <b className="ur-dropcap">{isArabic ? "ن" : "E"}</b>
          {isArabic
            ? "وفر معدات وحلولاً عملية لورش السيارات ومراكز الخدمة، مع التركيز على احتياجات عملك اليومية."
            : "quipping automotive workshops with practical equipment and solutions. Explore products designed to support precision, productivity and everyday workshop performance."}
        </p>
        <div className="ur-footer-rule" ref={ruleRef} />
        <div className="ur-footer-action">
          <span>
            {isArabic
              ? "معدات • حلول • دعم"
              : "EQUIPMENT • SOLUTIONS • SUPPORT"}
          </span>
          <div>
            <button className="ur-secondary-button" onClick={onExplore}>
              {copy.explore} ↗
            </button>
            <button
              className="ur-primary-button"
              onClick={replay}
              disabled={busy}
            >
              {isArabic ? "استكشف يونيسن" : "Explore UNISUN"} <span>↗</span>
            </button>
          </div>
        </div>
      </footer>

      <button className="ur-product-enquiry" onClick={onProductQuote}>
        {isArabic ? "استفسر عن المنتج" : "Enquire about featured equipment"} ↗
      </button>

      {/* ---- Photo hero: initial circle gets bigger until whole hero image is visible ---- */}
      <div className={`ur-show ${isArabic ? "ur-show-ar" : ""}`} ref={showRef}>
        <div className="ur-show-photo">
          <img
            src="/images/hero-image.jpeg"
            alt="Modern automotive workshop with four-post lifts and wheel alignment equipment"
            width="1584"
            height="672"
            decoding="async"
          />
        </div>
        <div className="ur-show-shade" aria-hidden="true" />

        {/* Text panel: no card box, full hero image space, feathered radial shadow behind text only */}
        <div className="ur-show-panel">
          <span className="ur-show-eyebrow">
            <i /> {copy.eyebrow}
          </span>
          <h1>
            {copy.heroA} <em>{copy.heroB}</em>
          </h1>
          <p>{copy.heroText}</p>
          <div className="ur-show-actions">
            <button className="ur-show-btn is-primary" onClick={onQuote}>
              {copy.quote} <span>↗</span>
            </button>
            <button className="ur-show-btn is-ghost" onClick={onExplore}>
              {copy.explore} <span>↗</span>
            </button>
          </div>
          <small className="ur-show-note">{copy.heroNote}</small>
        </div>

        <button className="ur-show-replay" onClick={replay} disabled={busy}>
          ↺ {isArabic ? "إعادة العرض" : "Replay intro"}
        </button>
      </div>
    </section>
  );
}
