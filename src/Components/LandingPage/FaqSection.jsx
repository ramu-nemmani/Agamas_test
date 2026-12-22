import "./LandingSections.css";

const FaqSection = ({ faqs = [] }) => {
  return (
    <div className="agamas-study">
      <section id="faq" aria-labelledby="faq-heading">
        <div className="faq-label">Questions &amp; Answers</div>
        <h2 id="faq-heading">
          Frequently Asked <span>Questions</span>
        </h2>

        <div className="faq-list">
          {faqs.map((faq, idx) => (
            <details key={faq.q ?? idx}>
              <summary>
                {faq.q}
                <i aria-hidden="true" />
              </summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
};

export default FaqSection;
