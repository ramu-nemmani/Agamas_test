import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import {
  DEFAULT_VOLUMES,
  EKOTARA_PAGES,
  HERO_CUES,
  SAMYUKTA_PAGES,
} from "./HeroLibraryData";
import { cancelAllPageCurls, cancelPageCurl, preparePageCurl } from "./pageCurl";
import "./HeroSection.css";

function TocPage({ masthead, page }) {
  return (
    <div className="printed-page">
      <div className="toc-masthead">{masthead}</div>
      <div className="toc-page-heading">Contents</div>
      <div className="toc-chapter-range">{page.range}</div>
      <ol className="toc-list">
        {page.items.map((item) => (
          <li key={item.num}>
            <span className="toc-chapter-number" aria-hidden="true">
              {item.num}
            </span>
            <span className="toc-chapter-title">
              {item.title}{" "}
              {item.sutras && (
                <span className="toc-sutra-count">{item.sutras}</span>
              )}
            </span>
          </li>
        ))}
      </ol>
      <div className="toc-folio">{page.folio}</div>
    </div>
  );
}

function VolumeBookSheets({ volumeKey, chapterCount }) {
  if (volumeKey === "ekotara") {
    return (
      <>
        <div className="book-turning-page" data-sheet="0" aria-hidden="true">
          <div className="leaf-face leaf-front toc-paper">
            <div className="volume-title">
              <span>THE AGAMAS</span>
              <i>✧</i>
              <strong>
                Ekotara
                <br />
                Agama
              </strong>
              <span>{chapterCount} CHAPTERS</span>
            </div>
          </div>
          <div className="leaf-face leaf-back toc-paper">
            <TocPage masthead="EKOTTARA AGAMA" page={EKOTARA_PAGES[0]} />
          </div>
        </div>
        <div className="book-turning-page" data-sheet="1" aria-hidden="true">
          <div className="leaf-face leaf-front toc-paper">
            <TocPage masthead="EKOTTARA AGAMA" page={EKOTARA_PAGES[1]} />
          </div>
          <div className="leaf-face leaf-back toc-paper">
            <TocPage masthead="EKOTTARA AGAMA" page={EKOTARA_PAGES[2]} />
          </div>
        </div>
        <div className="book-turning-page" data-sheet="2" aria-hidden="true">
          <div className="leaf-face leaf-front toc-paper">
            <TocPage masthead="EKOTTARA AGAMA" page={EKOTARA_PAGES[3]} />
          </div>
          <div className="leaf-face leaf-back toc-paper">
            <TocPage masthead="EKOTTARA AGAMA" page={EKOTARA_PAGES[4]} />
          </div>
        </div>
        <div className="book-turning-page" data-sheet="3" aria-hidden="true">
          <div className="leaf-face leaf-front toc-paper">
            <TocPage masthead="EKOTTARA AGAMA" page={EKOTARA_PAGES[5]} />
          </div>
          <div className="leaf-face leaf-back toc-paper">
            <TocPage masthead="EKOTTARA AGAMA" page={EKOTARA_PAGES[6]} />
          </div>
        </div>
        <div className="book-turning-page" data-sheet="4" aria-hidden="true">
          <div className="leaf-face leaf-front toc-paper">
            <TocPage masthead="EKOTTARA AGAMA" page={EKOTARA_PAGES[7]} />
          </div>
          <div className="leaf-face leaf-back toc-paper">
            <TocPage masthead="EKOTTARA AGAMA" page={EKOTARA_PAGES[8]} />
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="book-turning-page" data-sheet="0" aria-hidden="true">
        <div className="leaf-face leaf-front toc-paper">
          <div className="volume-title">
            <span>THE AGAMAS</span>
            <i>✧</i>
            <strong>
              Samyukta
              <br />
              Agama
            </strong>
            <span>{chapterCount} CHAPTERS</span>
          </div>
        </div>
        <div className="leaf-face leaf-back toc-paper">
          <TocPage masthead="SAMYUKTA AGAMA" page={SAMYUKTA_PAGES[0]} />
        </div>
      </div>
      <div className="book-turning-page" data-sheet="1" aria-hidden="true">
        <div className="leaf-face leaf-front toc-paper">
          <TocPage masthead="SAMYUKTA AGAMA" page={SAMYUKTA_PAGES[1]} />
        </div>
        <div className="leaf-face leaf-back toc-paper">
          <TocPage masthead="SAMYUKTA AGAMA" page={SAMYUKTA_PAGES[2]} />
        </div>
      </div>
    </>
  );
}

export default function HeroSection({ lessons = [] }) {
  const navigate = useNavigate();

  const mainRef = useRef(null);
  const heroRef = useRef(null);
  const stageRef = useRef(null);
  const vol0Ref = useRef(null);
  const vol1Ref = useRef(null);
  const introRef = useRef(null);
  const cueRef = useRef(null);
  const headlineRef = useRef(null);
  const folioLeftLabelRef = useRef(null);
  const folioRightLabelRef = useRef(null);
  const folioNoteRef = useRef(null);
  const copy0Ref = useRef(null);
  const copy1Ref = useRef(null);

  const volumes = useMemo(() => {
    const matchLesson = (keyword) =>
      lessons.find((l) => (l.name || "").toLowerCase().includes(keyword));

    return DEFAULT_VOLUMES.map((def, idx) => {
      const found =
        idx === 0
          ? matchLesson("ekot") || lessons[0]
          : matchLesson("samy") || lessons[1];

      const chapterCount =
        found && found.chapterCount > 0 ? found.chapterCount : def.chapters;

      return {
        ...def,
        lessonId: found?.id || null,
        title: found?.name || def.title,
        chapters: chapterCount,
      };
    });
  }, [lessons]);

  useEffect(() => {
    const main = mainRef.current;
    const hero = heroRef.current;
    const stage = stageRef.current;
    const intro = introRef.current;
    const cue = cueRef.current;
    const headline = headlineRef.current;
    const volEls = [vol0Ref.current, vol1Ref.current];
    const copyEls = [copy0Ref.current, copy1Ref.current];

    if (
      !main ||
      !hero ||
      !stage ||
      !intro ||
      !cue ||
      !headline ||
      volEls.some((v) => !v) ||
      copyEls.some((c) => !c)
    ) {
      return;
    }

    const headerEl = document.getElementById("header");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compactHero = window.matchMedia(
      "(max-width: 800px), (max-aspect-ratio: 9/10), (max-height: 540px) and (max-width: 1020px)"
    );
    const motionOff = () =>
      reduced.matches || document.body.classList.contains("motion-paused");

    const clamp = (x, min = 0, max = 1) => Math.max(min, Math.min(max, x));
    const ease = (x) => x * x * (3 - 2 * x);

    // Prepare dual volume models and stacks
    const volumeData = volEls.map((root, idx) => {
      const model = root.querySelector(".book-3d");
      const stack = Array.from(root.querySelectorAll(".book-turning-page"));
      return { root, model, stack, copy: copyEls[idx] };
    });

    const steps = Math.max(...volumeData.map((v) => v.stack.length));
    const completed = new Set();
    let pairRunning = false;
    let pairDone = false;
    let pairTimer = 0;

    let position = null;
    let active = -1;
    let chapter = 0;
    let light = 0;
    let cycleTimer = 0;
    let swapTimer = 0;
    let raf = 0;
    let last = 0;

    let landing = false;
    let fastForward = false;
    let fastCombine = false;
    let previousY = window.scrollY;
    let armed = window.scrollY < 2;
    let touchStart = null;
    let lastWheel = -Infinity;
    let tail = false;
    let tailUntil = 0;

    const getNavHeight = () => (headerEl ? headerEl.offsetHeight : 78);

    const fitMobileTitle = () => {
      headline.style.removeProperty("--fitted-size");
      if (!compactHero.matches || !headline.clientWidth) return;
      const line = document.createRange();
      line.selectNodeContents(headline);
      const measured = line.getBoundingClientRect().width;
      const limit = headline.clientWidth - 5;
      if (measured > limit) {
        const px = parseFloat(getComputedStyle(headline).fontSize);
        headline.style.setProperty(
          "--fitted-size",
          `${Math.floor((px * limit) / measured * 10) / 10}px`
        );
      }
    };

    const paintCaption = (index) => {
      const item = HERO_CUES[index];
      if (!item) return;
      if (folioLeftLabelRef.current) {
        folioLeftLabelRef.current.textContent = item.tag;
      }
      headline.textContent = "";
      headline.appendChild(document.createTextNode(item.titleTop + " "));
      headline.appendChild(document.createElement("br"));
      if (item.titleMid) {
        headline.appendChild(document.createTextNode(item.titleMid + " "));
        headline.appendChild(document.createElement("br"));
      }
      const emEl = document.createElement("em");
      emEl.textContent = item.titleEm;
      headline.appendChild(emEl);
      fitMobileTitle();

      if (folioRightLabelRef.current) {
        folioRightLabelRef.current.textContent = item.label;
      }
      if (folioNoteRef.current) {
        folioNoteRef.current.textContent = item.note;
        if (item.noteEm) {
          folioNoteRef.current.classList.add("has-em");
          const noteEm = document.createElement("em");
          noteEm.textContent = item.noteEm;
          folioNoteRef.current.appendChild(noteEm);
        } else {
          folioNoteRef.current.classList.remove("has-em");
        }
      }
    };

    const panels = Array.from(intro.querySelectorAll(":scope > div"));
    const caption = (index, animate = true) => {
      clearTimeout(swapTimer);
      chapter = index;
      panels.forEach((el) => el.getAnimations?.().forEach((a) => a.cancel()));
      if (!animate || motionOff() || !panels[0]?.animate) {
        paintCaption(index);
        return;
      }
      panels.forEach((el) =>
        el.animate(
          [
            { opacity: 1, translate: "0 0" },
            { opacity: 0, translate: "0 -10px" },
          ],
          { duration: 200, fill: "forwards" }
        )
      );
      swapTimer = setTimeout(() => {
        paintCaption(index);
        panels.forEach((el) => {
          el.getAnimations?.().forEach((a) => a.cancel());
          el.animate(
            [
              { opacity: 0, translate: "0 16px" },
              { opacity: 1, translate: "0 0" },
            ],
            { duration: 540, easing: "cubic-bezier(.2,.65,.3,1)" }
          );
        });
      }, 200);
    };

    const finishPair = () => {
      if (!pairRunning || pairDone) return;
      clearTimeout(pairTimer);
      pairDone = true;
      request();
    };

    const onVolumeAnimEnd = (e) => {
      const target = e.target;
      if (
        e.animationName === "agBookRotate" &&
        target.closest?.(".book-showpiece")?.classList.contains("is-rotating")
      ) {
        completed.add(target);
        if (completed.size === volumeData.length) {
          finishPair();
        }
      }
    };

    volumeData.forEach(({ model }) => {
      model?.addEventListener("animationend", onVolumeAnimEnd);
    });

    const runPair = (on) => {
      if (on === pairRunning) return;
      pairRunning = on;
      pairDone = false;
      completed.clear();
      clearTimeout(pairTimer);
      for (const { root, model, stack } of volumeData) {
        if (model) cancelPageCurl(model);
        root.classList.remove("is-open", "is-rotating");
        stack.forEach((l) => l.classList.remove("is-turned"));
      }
      if (!on) return;

      const after = (ms, fn) => {
        pairTimer = setTimeout(fn, ms);
      };
      let step = 0;

      const turn = () => {
        if (step === steps) {
          for (const { root, stack } of volumeData) {
            root.classList.remove("is-open");
            stack.forEach((l) => l.classList.remove("is-turned"));
          }
          after(1450, () => {
            volumeData.forEach((v) => v.root.classList.add("is-rotating"));
            after(3050, finishPair);
          });
          return;
        }
        for (const { stack } of volumeData) {
          const leaf = stack.find(
            (_, n) =>
              Math.round((n * (steps - 1)) / Math.max(1, stack.length - 1)) ===
              step
          );
          if (!leaf) continue;
          const curl = preparePageCurl(leaf, 1);
          leaf.classList.add("is-turned");
          curl?.finish(true);
        }
        step++;
        after(2100, turn);
      };

      after(650, () => {
        volumeData.forEach((v) => v.root.classList.add("is-open"));
        after(1850, turn);
      });
    };

    const landAtBooks = () => {
      const y = Math.round(
        window.scrollY + main.getBoundingClientRect().top + hero.clientHeight
      );
      previousY = y;
      if (Math.abs(window.scrollY - y) > 0.5) {
        window.scrollTo({ top: y, behavior: "instant" });
      }
    };

    const beginLanding = () => {
      if (!armed || landing || document.hidden) return;
      armed = false;
      landing = true;
      fastForward = false;
      fastCombine = false;
      tail = false;
      if (position === null) position = 0;
      landAtBooks();
      request();
    };

    const forceGoLibrary = () => {
      if (window.scrollY <= 1) {
        armed = true;
        beginLanding();
      } else {
        landAtBooks();
        position = 1;
        landing = false;
        request();
      }
    };

    const cancelLanding = () => {
      landing = false;
      fastForward = false;
      armed = false;
      tail = false;
      touchStart = null;
      previousY = window.scrollY;
    };

    const onHeroScroll = () => {
      if (performance.now() < (window.__agamasProgrammaticScrollUntil || 0)) {
        armed = false;
        landing = false;
        previousY = window.scrollY;
        return;
      }
      if (landing) {
        landAtBooks();
        return;
      }
      const y = window.scrollY;
      if (y <= 1) armed = true;
      else if (armed && y > previousY && y > 3) beginLanding();
      previousY = window.scrollY;
    };

    const outsidePage = (e) =>
      e.target?.closest?.("dialog,#mobile-menu,[contenteditable],input,textarea,select");

    const onWheel = (e) => {
      if (e.ctrlKey || outsidePage(e) || Math.abs(e.deltaX) > Math.abs(e.deltaY))
        return;
      const now = performance.now();
      if (now > tailUntil || now - lastWheel > 140 || e.deltaY < 0) tail = false;
      lastWheel = now;
      if (e.deltaY < 0) {
        if (landing) cancelLanding();
        if (position !== null && position > 0.001) {
          fastCombine = true;
          request();
        }
        return;
      }
      if (e.deltaY > 0 && (armed || landing || tail)) {
        if (e.cancelable) e.preventDefault();
        if (landing) {
          fastForward = true;
          request();
        } else {
          beginLanding();
        }
      }
    };

    const onTouchStart = (e) => {
      tail = false;
      touchStart =
        e.touches.length === 1 && !outsidePage(e)
          ? e.touches[0].clientY
          : null;
    };

    const onTouchMove = (e) => {
      if (touchStart === null || e.touches.length !== 1) return;
      const d = touchStart - e.touches[0].clientY;
      if (d < -8) {
        if (landing) cancelLanding();
        if (position !== null && position > 0.001) {
          fastCombine = true;
          request();
        }
        return;
      }
      if (d > 8 && (armed || landing)) {
        if (e.cancelable) e.preventDefault();
        if (landing) {
          fastForward = true;
          request();
        } else {
          beginLanding();
        }
      }
    };

    const onKeyDown = (e) => {
      if (e.defaultPrevented || outsidePage(e) || e.ctrlKey || e.altKey || e.metaKey)
        return;
      if (["Escape", "Home", "End", "ArrowUp", "PageUp", "Tab"].includes(e.key)) {
        cancelLanding();
        if (["Home", "ArrowUp", "PageUp"].includes(e.key) && position !== null && position > 0.001) {
          fastCombine = true;
          request();
        }
        return;
      }
      if (e.key === " " && (e.shiftKey || e.target?.closest?.("button,summary")))
        return;
      if ((armed || landing) && ["ArrowDown", "PageDown", " "].includes(e.key)) {
        e.preventDefault();
        if (landing) {
          fastForward = true;
          request();
        } else {
          beginLanding();
        }
      }
    };

    const onPageShow = () => {
      armed = window.scrollY <= 1;
      previousY = window.scrollY;
      request();
    };

    const cycle = () => {
      caption((chapter + 1) % HERO_CUES.length);
      hero.classList.toggle("clay-slide");
      request();
      cycleTimer = setTimeout(cycle, 3000);
    };

    const render = (now) => {
      raf = 0;
      const w = hero.clientWidth;
      const h = hero.clientHeight;
      const nav = getNavHeight();
      if (!w || !h) return;

      const rows = copyEls.map((c) => Math.max(c.offsetHeight + 46, (h - nav) / 2));
      const extra = rows[0] + rows[1] + nav - h;
      if (main.style.getPropertyValue("--extra") !== `${extra}px`) {
        main.style.setProperty("--extra", `${extra}px`);
      }

      if (landing) landAtBooks();

      const scroll = -main.getBoundingClientRect().top;
      const edge = Math.max(
        0,
        Math.floor(main.getBoundingClientRect().bottom + window.scrollY - window.innerHeight)
      );
      const shift = Math.max(0, Math.min(extra, scroll - h));
      hero.style.clipPath = shift > 0 ? `inset(${nav}px 0 0)` : "none";
      main.style.background = shift > 0 ? "#ffffff" : "";

      const target = landing
        ? 1
        : clamp(scroll / Math.max(1, Math.min(h, edge + scroll - window.scrollY)));
      const dt = Math.min(40, now - last);
      last = now;

      const isCombiningFast = fastCombine && !landing && target < position;
      const useFast = fastForward || isCombiningFast;
      const stepCap = useFast ? dt / 260 : dt / 1250;
      const stepDecay = useFast ? 45 : 145;
      position =
        position === null || motionOff() || Math.abs(position - target) < 0.0005
          ? target
          : position +
            Math.sign(target - position) *
              Math.min(
                stepCap,
                Math.abs(target - position) * (1 - Math.exp(-dt / stepDecay))
              );

      if (Math.abs(position - target) < 0.0005) {
        fastCombine = false;
      }

      if (landing && position >= 0.999) {
        const wasFast = fastForward;
        position = 1;
        landing = false;
        fastForward = false;
        tailUntil = performance.now() + 220;
        tail = !wasFast && performance.now() - lastWheel < 140;
      }

      if (position !== target) request();

      const p = position;
      const arrive = ease(clamp(p / 0.47));
      const split = ease(clamp((p - 0.47) / 0.53));
      const blend = ease(clamp((p - 0.44) / 0.14));

      const home = p < 0.27 && !motionOff() && !document.hidden;
      if (home !== (active === 0)) {
        clearTimeout(cycleTimer);
        active = home ? 0 : 1;
        if (home) {
          cycleTimer = setTimeout(cycle, performance.now() < 1700 ? 4550 : 3000);
        } else {
          hero.classList.remove("clay-slide");
          light = 0;
          caption(0, false);
        }
      }

      if (!stage.classList.contains("is-rotating") && !motionOff() && p < 0.6) {
        stage.style.setProperty("--intro-delay", "0ms");
      }
      stage.classList.toggle("is-rotating", !motionOff() && p < 0.6);

      const fade = 1 - ease(clamp(p / 0.24));
      intro.style.setProperty("--visible", String(fade));
      cue.style.opacity = String(fade);
      intro.inert = cue.inert = p > 0.18;
      cue.style.pointerEvents = p > 0.18 ? "none" : "";

      hero.style.setProperty("--light", String(light + (1 - light) * arrive));
      hero.style.setProperty("--mint", String(split));

      const landscape = h <= 540 && w / h >= 1.2;
      const narrow = !landscape && (w <= 800 || w / h <= 0.9);
      const bw = narrow
        ? Math.min(0.46 * w, (h < 620 ? 0.212 : 0.255) * (h - nav))
        : Math.min(0.19 * w, 0.32 * h, 435);
      const modelWidth = `${bw}px`;
      if (hero.style.getPropertyValue("--model-width") !== modelWidth) {
        hero.style.setProperty("--model-width", modelWidth);
      }
      if (hero.style.getPropertyValue("--bar") !== `${nav}px`) {
        hero.style.setProperty("--bar", `${nav}px`);
      }

      const bookWidth = Math.min(0.5 * Math.min(...rows), w * 0.19, 435);
      const size = bookWidth / bw;
      const center = nav / 2;
      const compactWide = landscape && w <= 1020;
      const start = narrow
        ? 1.04
        : compactWide
        ? Math.min(1.12, (0.32 * (h - nav)) / bw)
        : 1.12;
      const scale = start + (size - start) * arrive;

      const place = (root, x, y, angle, opacity) => {
        root.style.visibility = opacity < 0.001 ? "hidden" : "visible";
        root.style.opacity = String(opacity);
        root.style.transform = `translate3d(${x}px,${
          y - 0.02 * h
        }px,0) translate(-50%,-50%) rotate(${angle}deg) scale(${scale})`;
      };

      place(
        stage,
        0,
        (narrow
          ? 0.53 * nav + 0.015 * h
          : compactWide
          ? 0.5 * nav + 0.06 * (h - nav)
          : 0.01 * h) *
          (1 - arrive) +
          center * arrive +
          0.105 * h * Math.sin(Math.PI * arrive),
        0,
        1 - blend
      );

      runPair(split > 0.94 && !motionOff() && !document.hidden);

      volumeData.forEach(({ root, copy }, k) => {
        const sign = k ? 1 : -1;
        const mid = nav + (k ? rows[0] : 0) + rows[k] / 2 - shift;
        copy.style.top = `${mid}px`;
        place(
          root,
          sign * split * (w <= 600 ? w * 0.265 : w * 0.25),
          center + split * (mid - h / 2 - center),
          0,
          blend
        );
        const shown = split > 0.77;
        copy.inert = !shown;
        copy.classList.toggle("show", shown);
      });
    };

    const request = () => {
      if (!raf) raf = requestAnimationFrame(render);
    };

    const onGoLibraryEvent = () => forceGoLibrary();
    const onResize = () => {
      fitMobileTitle();
      request();
    };

    paintCaption(0);

    const layoutObserver = new ResizeObserver(onResize);
    layoutObserver.observe(hero);
    if (headerEl) layoutObserver.observe(headerEl);
    copyEls.forEach((node) => layoutObserver.observe(node));

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onHeroScroll, { passive: true });
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("pageshow", onPageShow);
    window.addEventListener("agamas:go-library", onGoLibraryEvent);
    document.addEventListener("visibilitychange", request);
    reduced.addEventListener("change", request);

    document.fonts?.ready?.then(() => {
      fitMobileTitle();
      request();
    });

    request();

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(cycleTimer);
      clearTimeout(swapTimer);
      clearTimeout(pairTimer);
      cancelAllPageCurls();
      layoutObserver.disconnect();
      volumeData.forEach(({ model }) => {
        model?.removeEventListener("animationend", onVolumeAnimEnd);
      });
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onHeroScroll);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pageshow", onPageShow);
      window.removeEventListener("agamas:go-library", onGoLibraryEvent);
      document.removeEventListener("visibilitychange", request);
      reduced.removeEventListener("change", request);
    };
  }, []);

  const handleExploreClick = (e) => {
    e.preventDefault();
    window.dispatchEvent(new CustomEvent("agamas:go-library"));
  };

  const handleReadBook = (vol) => {
    if (vol.lessonId) {
      navigate(`/chapters/${vol.lessonId}`);
    } else {
      navigate("/agama-sutras");
    }
  };

  return (
    <>
      <main id="main" className="ag-hero-main" ref={mainRef}>
        <div className="stop" id="top" />
        <div className="stop" id="library" />

        <section className="hero" id="home" ref={heroRef} aria-label="The Agamas">
          {/* Center Hero Book */}
          <div ref={stageRef} className="book-showpiece" id="book-showpiece" aria-label="The Agamas">
            <div className="book-universe" id="book-universe">
              <div className="book-cast-shadow" />
              <div className="book-float">
                <div
                  className="book-3d"
                  id="book-3d"
                  role="img"
                  aria-label="The Agamas. Ekotara Agama and Samyukta Agama."
                >
                  <div className="book-bound-back">
                    <span>The Agamas</span>
                    <span>✦</span>
                    <span>Ancient Buddhist teachings</span>
                  </div>
                  <div className="book-bound-spine">
                    <span>THE AGAMAS</span>
                  </div>
                  <div className="book-paper-edge edge-right" />
                  <div className="book-paper-edge edge-top" />
                  <div className="book-paper-edge edge-bottom" />
                  <div className="book-fixed-page toc-paper" aria-hidden="true">
                    <div className="volume-title">
                      <i>✧</i>
                    </div>
                  </div>
                  <div className="book-hinged-cover">
                    <div className="cover-face cover-outer">
                      <div className="cover-frame">
                        <strong>
                          The
                          <br />
                          Agamas
                        </strong>
                        <span className="credit">
                          by Datuk Dr Lim Siow Jin
                          <br />
                          (Acharya Nagajiva)
                        </span>
                      </div>
                    </div>
                    <div className="cover-face cover-inner">
                      <div className="inner-frame">
                        <span>THE AGAMAS</span>
                        <span className="inner-ornament">✦</span>
                        <strong>
                          Table of
                          <br />
                          contents.
                        </strong>
                        <span>Two collections</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Split Volume 1: Ekotara Agama */}
          <div ref={vol0Ref} className="book-showpiece split first" aria-label={volumes[0].title}>
            <div className="book-universe">
              <div className="book-cast-shadow" />
              <div className="book-float">
                <div className="book-3d" role="img" aria-label={volumes[0].title}>
                  <div className="book-bound-back">
                    <span>{volumes[0].title}</span>
                    <span>✦</span>
                    <span>Ancient Buddhist teachings</span>
                  </div>
                  <div className="book-bound-spine">
                    <span>{volumes[0].title.toUpperCase()}</span>
                  </div>
                  <div className="book-paper-edge edge-right" />
                  <div className="book-paper-edge edge-top" />
                  <div className="book-paper-edge edge-bottom" />
                  <div className="book-fixed-page toc-paper" aria-hidden="true">
                    <div className="volume-title">
                      <i>✧</i>
                    </div>
                  </div>
                  <VolumeBookSheets volumeKey="ekotara" chapterCount={volumes[0].chapters} />
                  <div className="book-hinged-cover">
                    <div className="cover-face cover-outer">
                      <div className="cover-frame">
                        <strong>
                          {volumes[0].shortName}
                          <br />
                          Agama
                        </strong>
                        <span className="credit">
                          by Datuk Dr Lim Siow Jin
                          <br />
                          (Acharya Nagajiva)
                        </span>
                      </div>
                    </div>
                    <div className="cover-face cover-inner">
                      <div className="inner-frame">
                        <span>THE AGAMAS</span>
                        <span className="inner-ornament">✦</span>
                        <strong>
                          Table of
                          <br />
                          contents.
                        </strong>
                        <span>{volumes[0].title}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Split Volume 2: Samyukta Agama */}
          <div ref={vol1Ref} className="book-showpiece split second" aria-label={volumes[1].title}>
            <div className="book-universe">
              <div className="book-cast-shadow" />
              <div className="book-float">
                <div className="book-3d" role="img" aria-label={volumes[1].title}>
                  <div className="book-bound-back">
                    <span>{volumes[1].title}</span>
                    <span>✦</span>
                    <span>Ancient Buddhist teachings</span>
                  </div>
                  <div className="book-bound-spine">
                    <span>{volumes[1].title.toUpperCase()}</span>
                  </div>
                  <div className="book-paper-edge edge-right" />
                  <div className="book-paper-edge edge-top" />
                  <div className="book-paper-edge edge-bottom" />
                  <div className="book-fixed-page toc-paper" aria-hidden="true">
                    <div className="volume-title">
                      <i>✧</i>
                    </div>
                  </div>
                  <VolumeBookSheets volumeKey="samyukta" chapterCount={volumes[1].chapters} />
                  <div className="book-hinged-cover">
                    <div className="cover-face cover-outer">
                      <div className="cover-frame">
                        <strong>
                          {volumes[1].shortName}
                          <br />
                          Agama
                        </strong>
                        <span className="credit">
                          by Datuk Dr Lim Siow Jin
                          <br />
                          (Acharya Nagajiva)
                        </span>
                      </div>
                    </div>
                    <div className="cover-face cover-inner">
                      <div className="inner-frame">
                        <span>THE AGAMAS</span>
                        <span className="inner-ornament">✦</span>
                        <strong>
                          Table of
                          <br />
                          contents.
                        </strong>
                        <span>{volumes[1].title}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Intro Copy Panels */}
          <div id="intro" ref={introRef}>
            <div className="folio-left">
              <div className="folio-label" ref={folioLeftLabelRef}>
                {HERO_CUES[0].tag}
              </div>
              <h1 id="folio-heading" ref={headlineRef}>
                Reviving <br />
                2,500 years of <br />
                <em>ancient wisdom.</em>
              </h1>
              <a className="folio-link" href="#library" onClick={handleExploreClick}>
                Explore the Sutras{" "}
                <ArrowRight className="ag-action-arrow" aria-hidden="true" />
              </a>
            </div>
            <div className="folio-right">
              <div className="folio-label" id="folio-label" ref={folioRightLabelRef}>
                {HERO_CUES[0].label}
              </div>
              <div id="folio-note" className="has-em" ref={folioNoteRef}>
                {HERO_CUES[0].note} <em>{HERO_CUES[0].noteEm}</em>
              </div>
            </div>
          </div>

          <a className="cue" href="#library" ref={cueRef} onClick={handleExploreClick}>
            Discover the library{" "}
            <svg
              aria-hidden="true"
              width="1em"
              height="1em"
              viewBox="0 0 18 22"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 1v19M2 13l7 7 7-7" />
            </svg>
          </a>

          {/* Library Copy Card 1: Ekotara Agama */}
          <article className="copy" ref={copy0Ref} inert={true}>
            <small>{volumes[0].chapters} chapters</small>
            <h2>{volumes[0].title}</h2>
            <div className="byline">
              {volumes[0].bylinePrimary} <span>{volumes[0].bylineSub}</span>
            </div>
            <p>{volumes[0].description}</p>
            <button
              type="button"
              className="btn btn-primary"
              aria-label={`Read Book — ${volumes[0].title}`}
              onClick={() => handleReadBook(volumes[0])}
            >
              Read Book <ArrowRight className="ag-action-arrow" aria-hidden="true" />
            </button>
          </article>

          {/* Library Copy Card 2: Samyukta Agama */}
          <article className="copy" ref={copy1Ref} inert={true}>
            <small>{volumes[1].chapters} chapters</small>
            <h2>{volumes[1].title}</h2>
            <div className="byline">
              {volumes[1].bylinePrimary} <span>{volumes[1].bylineSub}</span>
            </div>
            <p>{volumes[1].description}</p>
            <button
              type="button"
              className="btn btn-primary"
              aria-label={`Read Book — ${volumes[1].title}`}
              onClick={() => handleReadBook(volumes[1])}
            >
              Read Book <ArrowRight className="ag-action-arrow" aria-hidden="true" />
            </button>
          </article>
        </section>
      </main>
    </>
  );
}
