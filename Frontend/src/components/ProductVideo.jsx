
import React, { useEffect, useRef, useState } from "react";
import useReveal from "../hooks/useReveal";

const SCENES = [
  {
    id: "intro",
    duration: 2800,
    bg: "radial-gradient(circle at 50% 45%, #28231a 0%, #0a0a0a 65%)",
    lines: [
      {
        text: "ROUTINE LABZ",
        gold: false,
        size: "clamp(1.7rem, 5vw, 3.7rem)",
      },
      {
        text: "FOUR FORMULAS. ONE GOAL.",
        gold: true,
        size: "clamp(0.9rem, 2.2vw, 1.3rem)",
      },
    ],
  },

  // PRODUCT 01 - MASS GAINER
  {
    id: "mass",
    duration: 3000,
    bg: "radial-gradient(circle at 72% 45%, #3a2415 0%, #0c0907 66%)",
    img: "/products/mass-gainer/massgainer1.jpeg",
    title: "MASS GAINER",
    sub: "CHOCOLATE FLAVOUR",
    accent: "#b0713f",
    stats: [
      ["63g", "CARBS"],
      ["1200mg", "CREATINE"],
      ["20g", "PROTEIN"],
      ["30", "SERVINGS"],
    ],
    bullets: [
      "High-Calorie Mass Formula",
      "Strength & Weight Support",
      "Training Fuel & Recovery",
    ],
  },

  // PRODUCT 02 - LEAN MASS GAINER
  {
    id: "lean",
    duration: 6200,
    bg: "radial-gradient(circle at 72% 45%, #12283f 0%, #060a0f 66%)",
    img: "/products/lean-mass/leangainer1.jpeg",
    title: "LEAN MASS GAINER",
    sub: "CHOCOLATE FLAVOUR",
    accent: "#4b8fc1",
    stats: [
      ["50g", "PROTEIN"],
      ["3g", "HEALTHY FATS"],
      ["75g", "CARBS"],
      ["20", "SERVINGS"],
    ],
    bullets: [
      "Lean Muscle Support",
      "Balanced Macronutrients",
      "Strength & Recovery",
    ],
  },

  // PRODUCT 03 - ESSENTIAL WHEY
  {
    id: "essential-whey",
    duration: 6200,
    bg: "radial-gradient(circle at 72% 45%, #30251b 0%, #090909 66%)",
    img: "/products/essential-whey/essentialwhey1.jpeg",
    title: "ESSENTIAL WHEY",
    sub: "CHOCOLATE FLAVOUR",
    accent: "#c58b48",
    stats: [
      ["24g", "PROTEIN"],
      ["8.5g", "EAA"],
      ["2.0g", "BCAA"],
      ["50", "SERVINGS"],
    ],
    bullets: [
      "Premium Whey Protein",
      "Essential Amino Acids",
      "Daily Protein Support",
    ],
  },

  // PRODUCT 04 - WHEY PROTEIN
  {
    id: "whey-protein",
    duration: 6200,
    bg: "radial-gradient(circle at 72% 45%, #292929 0%, #080808 66%)",
    img: "/products/whey/whey1.jpeg",
    title: "WHEY PROTEIN",
    sub: "CHOCOLATE FLAVOUR",
    accent: "#d5ad48",
    stats: [
      ["24g", "PROTEIN"],
      ["3g", "CARBS"],
      ["11.31g", "EAA"],
      ["0g", "ADDED SUGAR"],
    ],
    bullets: [
      "Performance Whey Protein",
      "Essential Amino Acids",
      "Everyday Protein Nutrition",
    ],
  },
];

export default function ProductVideo() {
  useReveal();

  const [scene, setScene] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  const startRef = useRef(null);
  const current = SCENES[scene];

  useEffect(() => {
    if (!playing) return;

    startRef.current = null;
    let raf;

    const tick = (time) => {
      if (startRef.current === null) {
        startRef.current = time;
      }

      const p = Math.min(
        (time - startRef.current) / current.duration,
        1
      );

      setProgress(p);

      if (p >= 1) {
        setScene((s) => (s + 1) % SCENES.length);
        setProgress(0);
        return;
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(raf);
  }, [scene, playing, current.duration]);

  const selectScene = (index) => {
    setScene(index);
    setProgress(0);
    startRef.current = null;
  };

  return (
    <section id="showcase" className="film-section reveal">

      <div className="section-kicker">
        — PRODUCT FILM / IMAGE MOTION —
      </div>

      <h2 className="section-heading">
        SEE THE <span>FORMULA.</span>
      </h2>

      <p className="section-intro">
        A cinematic product showcase built from the actual
        Routine Labz product artwork.
        No stock packaging. No placeholder bottles.
      </p>

      <div
        className="film-frame"
        style={{ background: current.bg }}
      >

        {current.id === "intro" ? (

          <div className="film-intro">
            {current.lines.map((line, i) => (
              <div
                key={line.text}
                className={
                  line.gold ? "text-gold" : "text-chrome"
                }
                style={{
                  "--delay": `${0.25 + i * 0.4}s`,
                  fontSize: line.size,
                }}
              >
                {line.text}
              </div>
            ))}
          </div>

        ) : (

          <div className="film-scene" key={current.id}>

            <div
              className="film-product-glow"
              style={{ background: current.accent }}
            />

            <img
              className="film-product"
              src={current.img}
              alt={`Routine Labz ${current.title}`}
              loading="eager"
            />

            <div className="film-copy">

              <span className="film-index">
                ROUTINE / {String(scene).padStart(2, "0")}
              </span>

              <h3>{current.title}</h3>

              <p
                className="film-sub"
                style={{ color: current.accent }}
              >
                — {current.sub} —
              </p>

              <div className="film-stats">
                {current.stats.map(([value, label]) => (
                  <div key={label}>
                    <b style={{ color: current.accent }}>
                      {value}
                    </b>
                    <small>{label}</small>
                  </div>
                ))}
              </div>

              <div className="film-bullets">
                {current.bullets.map((item) => (
                  <span key={item}>▸ {item}</span>
                ))}
              </div>

            </div>
          </div>

        )}

        <div className="film-vignette" />

        <div className="film-controls">

          <button
            type="button"
            aria-label={playing ? "Pause film" : "Play film"}
            onClick={() => setPlaying((v) => !v)}
          >
            {playing ? "❚❚" : "▶"}
          </button>

          <div className="film-progress">
            {SCENES.map((s, i) => (
              <button
                type="button"
                key={s.id}
                aria-label={`Show ${s.id}`}
                aria-current={i === scene ? "step" : undefined}
                onClick={() => selectScene(i)}
              >
                <span
                  style={{
                    width:
                      i < scene
                        ? "100%"
                        : i === scene
                          ? `${progress * 100}%`
                          : "0%",
                  }}
                />
              </button>
            ))}
          </div>

          <span className="film-scene-count">
            {scene + 1} / {SCENES.length}
          </span>

        </div>
      </div>
    </section>
  );
}
