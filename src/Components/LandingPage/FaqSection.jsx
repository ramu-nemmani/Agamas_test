import { useState } from "react";
import { Link } from "react-router-dom";
import "./LandingSections.css";

const REFERENCE_FAQS = [
  {
    q: "What are the Agamas?",
    a: "The Agamas are collections of early Buddhist discourses. This library brings together translations and recorded talks so you can read a teaching and hear it discussed.",
  },
  {
    q: "I’m new to Buddhist texts. Where should I start?",
    a: "Choose a topic that interests you, such as mindfulness. Read one short discourse, then return to a passage that caught your attention. If you prefer listening, start with a guided reading.",
  },
  {
    q: "What’s the difference between the two collections?",
    a: "The Ekotara Agama groups teachings by number. The Samyukta Agama groups them by theme, so you can follow one subject across several discourses.",
  },
  {
    q: "How do I find a particular chapter?",
    a: "Open the Reading Room and select Read Book beside either collection. The table of contents lists 52 chapters for the Ekotara Agama and 14 for the Samyukta Agama.",
  },
  {
    q: "Which languages can I listen to?",
    a: "The recorded talks include sessions in Hindi and English. Look for the language and date below each video thumbnail to find a session.",
  },
  {
    q: "How can I use a discourse in my meditation practice?",
    a: "Before you sit, read a few lines and choose one idea to observe, such as how your attention moves. Afterwards, revisit the passage and reflect on what you noticed.",
  },
  {
    q: "How should I cite a passage in my research?",
    a: "Include the collection title, chapter or discourse number, translator, and page link. If your citation style calls for it, add the date you accessed the text.",
  },
];

const FaqSection = () => {
  const [openIdx, setOpenIdx] = useState(0);

  const handleToggle = (e, idx) => {
    e.preventDefault();
    setOpenIdx((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <div className="agamas-study">
      <section id="faq" aria-labelledby="faq-heading">
        <div className="faq-layout">
          <div className="faq-heading-block">
            <div className="faq-label">FAQ</div>
            <h2 id="faq-heading">
              Frequently Asked <span>Questions</span>
            </h2>
          </div>

          <div className="faq-list">
            {REFERENCE_FAQS.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <details
                  key={faq.q}
                  open={isOpen}
                  name="agamas-questions"
                >
                  <summary onClick={(e) => handleToggle(e, idx)}>
                    <span className="faq-num" aria-hidden="true">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{faq.q}</span>
                    <i aria-hidden="true" />
                  </summary>
                  <p>{faq.a}</p>
                </details>
              );
            })}
          </div>

          <div className="faq-help">
            <h3>Still have a question?</h3>
            <p>
              Ask our team about a translation or get help finding a teaching.
            </p>
            <Link className="faq-contact" to="/contact">
              Contact Us{" "}
              <svg
                className="action-arrow"
                aria-hidden="true"
                viewBox="0 0 24 24"
              >
                <path d="M4.5 12h14.75m-6-6 6 6-6 6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FaqSection;
