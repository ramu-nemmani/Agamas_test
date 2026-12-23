import { useEffect, useMemo, useRef, useState } from "react";
import { collection, getDocs, limit, orderBy, query, where } from "firebase/firestore";
import { db } from "../../firebase";
import { useLanguages } from "../../context/LanguageContext";
import "./InteractiveReadingRoom.css";

const BASE_CHAPTERS = [
  {
    name: "Awareness of Breathing",
    sub: "Anapanasati",
    topic: "Mindfulness",
    sourceNote:
      "This reading is an illustrative paraphrase. These excerpts are for preview only. Use the published edition for citations.",
    rows: [
      [
        "As you breathe in, know that you are breathing in. As you breathe out, know that you are breathing out.",
        "入息時，知息入。出息時，知息出。",
      ],
      [
        "Notice a long breath as long and a short breath as short.",
        "息長知長，息短知短。",
      ],
    ],
  },
  {
    name: "Good Friendship",
    sub: "Kalyana-mitta",
    topic: "Community",
    sourceNote:
      "This reading is an illustrative paraphrase. These excerpts are for preview only. Use the published edition for citations.",
    rows: [
      [
        "Seek companions who encourage kindness and speak honestly with you.",
        "親近善友，勸人慈善，以誠相告。",
      ],
      [
        "Offer the same care when a friend needs guidance.",
        "友人求教，亦以慈心相助。",
      ],
    ],
  },
  {
    name: "The Five Precepts",
    sub: "Pañcasīla",
    topic: "Ethical Living",
    sourceNote:
      "The two passages follow the supplied Five Precepts reader preview. These excerpts are for preview only. Use the published edition for citations.",
    rows: [
      [
        "I undertake the training rule to abstain from taking life, cultivating instead kindness and protection toward all living beings.",
        "我受持不殺生學處，於一切眾生修習慈心與護念。",
      ],
      [
        "I undertake the training rule to abstain from taking what is not given, practicing contentment, honesty, and generosity in daily life.",
        "我受持不與取學處，於日常中修習知足、正直與布施。",
      ],
    ],
  },
  {
    name: "Generosity & Letting Go",
    sub: "Dana",
    topic: "Generosity",
    sourceNote:
      "This reading is an illustrative paraphrase. These excerpts are for preview only. Use the published edition for citations.",
    rows: [
      [
        "Share what you can with those who need it.",
        "隨力布施，濟有需者。",
      ],
      [
        "After giving, let go of the wish for praise.",
        "施已，放下求名之心。",
      ],
    ],
  },
  {
    name: "Right View",
    sub: "Samma-ditthi",
    topic: "Wisdom",
    sourceNote:
      "This reading is an illustrative paraphrase. These excerpts are for preview only. Use the published edition for citations.",
    rows: [
      [
        "Recognize suffering and examine the conditions that give rise to it.",
        "知苦，觀苦所生之因緣。",
      ],
      [
        "Learn what brings suffering to an end and follow the path that leads there.",
        "知苦滅，修習滅苦之道。",
      ],
    ],
  },
];

const stripReviewPrefix = (text = "") =>
  String(text)
    .replace(/^\s*[\[［]中文譯文待審校[\]］]\s*/g, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

function highlightMatches(text, term) {
  if (!term) return text;
  const lowerText = text.toLowerCase();
  const lowerTerm = term.toLowerCase();
  const parts = [];
  let cursor = 0;
  let matchIdx = lowerText.indexOf(lowerTerm, cursor);
  let key = 0;

  while (matchIdx !== -1) {
    if (matchIdx > cursor) {
      parts.push(text.slice(cursor, matchIdx));
    }
    parts.push(
      <mark key={key++}>{text.slice(matchIdx, matchIdx + term.length)}</mark>
    );
    cursor = matchIdx + term.length;
    matchIdx = lowerText.indexOf(lowerTerm, cursor);
  }

  if (cursor < text.length) {
    parts.push(text.slice(cursor));
  }

  return parts.length > 0 ? parts : text;
}

const getInitialChapterIdx = () => {
  if (typeof window === "undefined") return 2;
  const param = Number(new URLSearchParams(window.location.search).get("reading"));
  if (Number.isInteger(param) && param >= 1 && param <= BASE_CHAPTERS.length) {
    return param - 1;
  }
  return 2;
};

const InteractiveReadingRoom = () => {
  const { languages = [] } = useLanguages() || {};
  const roomRef = useRef(null);
  const passagesRef = useRef(null);
  const pagePaneRef = useRef(null);
  const tocBtnRef = useRef(null);
  const hideBtnRef = useRef(null);
  const toolsInputRef = useRef(null);
  const revokeTimersRef = useRef([]);

  const [chapters, setChapters] = useState(BASE_CHAPTERS);
  const [activeIdx, setActiveIdx] = useState(getInitialChapterIdx);
  const [langValue, setLangValue] = useState("dual");
  const [fontSize, setFontSize] = useState(() =>
    typeof window !== "undefined" &&
      window.matchMedia("(max-width:640px)").matches
      ? "16px"
      : "18px"
  );
  const [manualSize, setManualSize] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(() =>
    typeof window !== "undefined"
      ? !window.matchMedia("(max-width:1000px)").matches
      : true
  );
  const [toolsMode, setToolsMode] = useState(null); // null | "search" | "share"
  const [searchTerm, setSearchTerm] = useState("");
  const [shareUrl, setShareUrl] = useState("");
  const [shareStatus, setShareStatus] = useState("");
  const [expanded, setExpanded] = useState(false);

  // Sync initial font size on screen resize unless user manually picked one
  useEffect(() => {
    const mq = window.matchMedia("(max-width:640px)");
    const handleChange = () => {
      if (!manualSize) {
        setFontSize(mq.matches ? "16px" : "18px");
      }
    };
    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, [manualSize]);

  // Sync sidebar open state across the 1000px breakpoint
  useEffect(() => {
    const mq = window.matchMedia("(max-width:1000px)");
    const handleChange = () => {
      setSidebarOpen(!mq.matches);
    };
    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, []);

  // Lock body scroll when expanded & close on Escape
  useEffect(() => {
    if (!expanded) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setExpanded(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [expanded]);

  // Cleanup any download revoke timers on unmount
  useEffect(() => {
    const timers = revokeTimersRef.current;
    return () => {
      timers.forEach((id) => clearTimeout(id));
    };
  }, []);

  // Connect to existing Firestore chapter & language APIs when available
  useEffect(() => {
    if (!languages || languages.length === 0) return;
    let isMounted = true;

    const enLang = languages.find((l) => {
      const n = (l.name || "").toLowerCase();
      const sf = (l.shortForm || "").toLowerCase();
      return n.includes("english") || sf === "en";
    });
    const zhLang = languages.find((l) => {
      const n = (l.name || "").toLowerCase();
      const sf = (l.shortForm || "").toLowerCase();
      return n.includes("chinese") || sf === "zh";
    });

    if (!enLang && !zhLang) return;

    async function loadLiveExcerpts() {
      try {
        const chapSnap = await getDocs(
          query(collection(db, "chapters"), orderBy("position"), limit(20))
        );
        if (!isMounted || chapSnap.empty) return;

        const docByTitle = new Map();
        chapSnap.docs.forEach((d) => {
          const data = d.data();
          const key = (data.name || "").toLowerCase().trim();
          if (key) docByTitle.set(key, { id: d.id, ...data });
        });

        const updated = await Promise.all(
          BASE_CHAPTERS.map(async (base) => {
            const match =
              docByTitle.get(base.name.toLowerCase()) ||
              Array.from(docByTitle.values()).find((c) =>
                (c.name || "").toLowerCase().includes(base.name.toLowerCase())
              );
            if (!match) return base;

            const [enSnap, zhSnap] = await Promise.all([
              enLang
                ? getDocs(
                  query(
                    collection(db, "posts"),
                    where("chapterId", "==", match.id),
                    where("language", "==", enLang.id),
                    orderBy("position"),
                    limit(2)
                  )
                )
                : Promise.resolve(null),
              zhLang
                ? getDocs(
                  query(
                    collection(db, "posts"),
                    where("chapterId", "==", match.id),
                    where("language", "==", zhLang.id),
                    orderBy("position"),
                    limit(2)
                  )
                )
                : Promise.resolve(null),
            ]);

            const enPosts = enSnap?.docs.map((p) =>
              stripReviewPrefix(p.data().description || p.data().content || "")
            ) || [];
            const zhPosts = zhSnap?.docs.map((p) =>
              stripReviewPrefix(p.data().description || p.data().content || "")
            ) || [];

            if (enPosts.length === 0 && zhPosts.length === 0) return base;

            const rows = base.rows.map((fallbackRow, idx) => [
              enPosts[idx] || fallbackRow[0],
              zhPosts[idx] || fallbackRow[1],
            ]);

            return { ...base, rows };
          })
        );

        if (isMounted) {
          setChapters(updated);
        }
      } catch {
        // Keep curated preview chapters if Firestore posts are unavailable
      }
    }

    loadLiveExcerpts();
    return () => {
      isMounted = false;
    };
  }, [languages]);

  // Scroll passages to top when chapter or view changes
  useEffect(() => {
    if (passagesRef.current) passagesRef.current.scrollTop = 0;
    if (pagePaneRef.current) pagePaneRef.current.scrollTop = 0;
  }, [activeIdx, langValue]);

  const currentChapter = chapters[activeIdx] || chapters[0];
  const isSourceMode = langValue === "source";
  const isDual = langValue === "dual";
  const activeLangs = useMemo(() => {
    if (isDual) return [0, 1];
    return [langValue === "en" ? 0 : 1];
  }, [isDual, langValue]);

  const trimmedSearch = toolsMode === "search" ? searchTerm.trim() : "";

  const searchMatchCount = useMemo(() => {
    if (!trimmedSearch) return 0;
    const lower = trimmedSearch.toLowerCase();
    const texts = isSourceMode
      ? [currentChapter.sourceNote]
      : currentChapter.rows.flatMap((row) =>
        activeLangs.map((l) => `${l + 1}${row[l]}`)
      );
    let count = 0;
    for (const t of texts) {
      const lt = t.toLowerCase();
      let idx = lt.indexOf(lower);
      while (idx !== -1) {
        count++;
        idx = lt.indexOf(lower, idx + trimmedSearch.length);
      }
    }
    return count;
  }, [trimmedSearch, isSourceMode, currentChapter, activeLangs]);

  const selectChapter = (idx) => {
    if (idx < 0 || idx >= chapters.length) return;
    setActiveIdx(idx);
    if (langValue === "source") {
      setLangValue("dual");
    }
    setSearchTerm("");
    setToolsMode(null);
    if (window.matchMedia("(max-width:1000px)").matches) {
      setSidebarOpen(false);
    }
  };

  const toggleSidebar = (nextOpen) => {
    setSidebarOpen(nextOpen);
    if (
      window.matchMedia("(max-width:1000px)").matches &&
      roomRef.current?.contains(document.activeElement)
    ) {
      requestAnimationFrame(() => {
        (nextOpen ? hideBtnRef.current : tocBtnRef.current)?.focus({
          preventScroll: true,
        });
      });
    }
  };

  const handleDownload = () => {
    const lines = [
      currentChapter.topic,
      `${currentChapter.name} (${currentChapter.sub})`,
      "",
    ];
    currentChapter.rows.forEach(([en, zh], n) => {
      lines.push(`${n + 1}. ${en}`, zh, "");
    });
    lines.push("Reading Room preview");
    const blob = new Blob(["\uFEFF", lines.join("\n")], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${currentChapter.name}.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    const timerId = setTimeout(() => URL.revokeObjectURL(url), 30000);
    revokeTimersRef.current.push(timerId);
  };

  const handleFindToggle = () => {
    if (toolsMode === "search") {
      setToolsMode(null);
      setSearchTerm("");
    } else {
      setToolsMode("search");
      setSearchTerm("");
      requestAnimationFrame(() => toolsInputRef.current?.focus());
    }
  };

  const handleShare = async () => {
    const url = new URL(window.location.href);
    url.hash = "reading-room";
    url.searchParams.set("reading", String(activeIdx + 1));
    const shareText =
      window.location.protocol === "file:"
        ? `${currentChapter.name} — ${currentChapter.rows[0][0]}`
        : url.href;

    if (navigator.share) {
      try {
        await navigator.share({ text: shareText });
        return;
      } catch (err) {
        if (err?.name === "AbortError") return;
      }
    }

    setToolsMode("share");
    setShareUrl(shareText);
    try {
      await navigator.clipboard.writeText(shareText);
      setShareStatus("Copied");
    } catch {
      setShareStatus("Copy selection");
    }
    requestAnimationFrame(() => {
      toolsInputRef.current?.select();
    });
  };

  const handleExpand = () => {
    setExpanded((prev) => {
      const next = !prev;
      if (next && roomRef.current) {
        roomRef.current.scrollTop = 0;
      }
      return next;
    });
  };

  const labels = ["English", "Chinese"];

  return (
    <section
      id="reading-room"
      ref={roomRef}
      aria-labelledby="rrtitle"
      className={expanded ? "expanded" : undefined}
      style={{ "--size": fontSize }}
    >
      <div className="rrhead">
        <div>
          <small>Interactive Reading Room</small>
          <h2 id="rrtitle">
            Read a chapter <span>right now.</span>
          </h2>
        </div>
        <p>
          Switch between English and parallel classical Chinese, adjust the
          text size, or read a plain-English note, all in a calm,
          distraction-free reader.
        </p>
      </div>

      <div className="folioReader">
        <aside aria-label="Chapters" hidden={!sidebarOpen}>
          <button
            ref={hideBtnRef}
            type="button"
            data-do="hide"
            onClick={() => toggleSidebar(false)}
          >
            <svg className="action-arrow" aria-hidden="true" viewBox="0 0 24 24">
              <path d="M19.5 12H4.75m6-6-6 6 6 6" />
            </svg>
            Contents
          </button>

          <span className="chapterTag">Core chapters</span>

          <nav aria-label="Chapter list">
            {chapters.map((chap, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={chap.name}
                  type="button"
                  aria-current={isActive ? "true" : undefined}
                  onClick={() => selectChapter(idx)}
                >
                  <span>0{idx + 1}</span>
                  <span>{chap.name}</span>
                </button>
              );
            })}
          </nav>

          <div className="meter">
            <progress max={chapters.length} value={activeIdx + 1} />
            <div>
              {activeIdx + 1} of {chapters.length} chapters
            </div>
          </div>
        </aside>

        <div className="pagePane" ref={pagePaneRef}>
          <div className="landscape">
            <span className="chapterTag">{currentChapter.topic}</span>
            <h3>{currentChapter.name}</h3>
            <em>{currentChapter.sub}</em>
          </div>

          <div className="controls">
            <button
              ref={tocBtnRef}
              type="button"
              data-do="toc"
              aria-label="Toggle table of contents"
              aria-expanded={sidebarOpen}
              title="Table of contents"
              onClick={() => toggleSidebar(!sidebarOpen)}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15" />
              </svg>
            </button>

            <select
              id="rrlang"
              aria-label="Reading view"
              value={langValue}
              onChange={(e) => setLangValue(e.target.value)}
            >
              <option value="dual" hidden={langValue === "dual"}>
                Parallel View
              </option>
              <option value="en" hidden={langValue === "en"}>
                English
              </option>
              <option value="source" hidden={langValue === "source"}>
                Source
              </option>
            </select>

            <label className="sizePick" title="Text size">
              Aa
              <select
                id="rrsize"
                aria-label="Text size"
                value={fontSize}
                onChange={(e) => {
                  setManualSize(true);
                  setFontSize(e.target.value);
                }}
              >
                <option value="16px">Small</option>
                <option value="18px">Medium</option>
                <option value="22px">Large</option>
                <option value="26px">Extra large</option>
              </select>
            </label>

            <button
              type="button"
              data-do="download"
              aria-label="Download this chapter"
              title="Download this chapter"
              onClick={handleDownload}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5" />
              </svg>
            </button>

            <button
              type="button"
              data-do="find"
              aria-label="Search this chapter"
              aria-pressed={toolsMode === "search"}
              title="Search this chapter"
              onClick={handleFindToggle}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6" />
              </svg>
            </button>

            <button
              type="button"
              data-do="share"
              aria-label="Share this passage"
              title="Share this passage"
              onClick={handleShare}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M8 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0 M21 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M21 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0M8 11l7-5M8 13l7 5" />
              </svg>
            </button>

            <button
              type="button"
              data-do="expand"
              aria-label={expanded ? "Exit expanded view" : "Expand reader"}
              aria-pressed={expanded}
              title={expanded ? "Exit expanded view" : "Expand reader"}
              onClick={handleExpand}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M14 3h7v7M21 3l-7 7M3 14v7h7M3 21l7-7" />
              </svg>
            </button>
          </div>

          <div className="rrtools" hidden={!toolsMode}>
            <input
              ref={toolsInputRef}
              type={toolsMode === "share" ? "text" : "search"}
              readOnly={toolsMode === "share"}
              aria-label={
                toolsMode === "share" ? "Share link" : "Search inside chapter"
              }
              placeholder="Search words in this chapter..."
              value={toolsMode === "share" ? shareUrl : searchTerm}
              onChange={(e) => {
                if (toolsMode === "search") setSearchTerm(e.target.value);
              }}
            />
            <output>
              {toolsMode === "share"
                ? shareStatus
                : trimmedSearch
                  ? `${searchMatchCount} found`
                  : ""}
            </output>
          </div>

          <div className="passages" tabIndex={0} ref={passagesRef}>
            <div
              className={
                isDual && !isSourceMode ? "parallel dual" : "parallel"
              }
            >
              {isSourceMode ? (
                highlightMatches(currentChapter.sourceNote, trimmedSearch)
              ) : (
                <>
                  <div className="verse">
                    {activeLangs.map((l) => (
                      <label key={l}>{labels[l]}</label>
                    ))}
                  </div>
                  {currentChapter.rows.map((row, n) => (
                    <div className="verse" key={n}>
                      {activeLangs.map((l) => (
                        <p
                          key={l}
                          data-label={labels[l]}
                          lang={l ? "zh-Hant" : "en"}
                        >
                          <b>{n + 1}</b>
                          {highlightMatches(row[l], trimmedSearch)}
                        </p>
                      ))}
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>

          <div className="pageNav">
            <button
              type="button"
              data-do="prev"
              disabled={activeIdx === 0}
              onClick={() => selectChapter(activeIdx - 1)}
            >
              <svg
                className="action-arrow"
                aria-hidden="true"
                viewBox="0 0 24 24"
              >
                <path d="M19.5 12H4.75m6-6-6 6 6 6" />
              </svg>
              Previous
            </button>

            <span>
              {activeIdx + 1} of {chapters.length} chapters
            </span>

            <button
              type="button"
              data-do="next"
              disabled={activeIdx === chapters.length - 1}
              onClick={() => selectChapter(activeIdx + 1)}
            >
              {activeIdx < chapters.length - 1 ? (
                <>
                  Next chapter{" "}
                  <svg
                    className="action-arrow"
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                  >
                    <path d="M4.5 12h14.75m-6-6 6 6-6 6" />
                  </svg>
                </>
              ) : (
                "End"
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveReadingRoom;
