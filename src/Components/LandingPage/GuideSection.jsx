import drLimImg from "../../assets/dr_lim.webp";
import drRajeshImg from "../../assets/dr_savera.webp";
import "./LandingSections.css";

const GUIDES = [
  {
    name: "Datuk Dr. Lim Siow Jin",
    role: "Acharya Nagajiva",
    detail: "Founder of DXN & Sunyatee International Foundation",
    quote:
      "By preserving these ancient Agama scriptures, we keep the eternal flame of the Buddha’s wisdom alive for the generations yet to come.",
    img: drLimImg,
  },
  {
    name: "Dr. Rajesh Savera",
    role: "Teacher & Contributor",
    detail: "Editorial & Contemplative Study Guide",
    quote:
      "Translation is more than converting words; it is the sacred act of carrying ancient spiritual light into the modern mind.",
    img: drRajeshImg,
  },
];

const GuideSection = () => {
  return (
    <div className="agamas-study">
      <section id="teachers" aria-labelledby="guide-title">
        <div className="guide-label">Guiding Voices</div>
        <h2 id="guide-title">
          Our Teachers <span>&amp; Translators</span>
        </h2>

        <div className="guides">
          {GUIDES.map((guide) => (
            <figure key={guide.name} className="guide">
              <div className="portrait">
                <img src={guide.img} alt={guide.name} loading="lazy" />
              </div>
              <figcaption>
                <div className="quote-mark" aria-hidden="true">
                  “
                </div>
                <blockquote>{guide.quote}</blockquote>
                <div className="attribution">
                  <h3>{guide.name}</h3>
                  <span className="guide-role">{guide.role}</span>
                  <p className="guide-detail">{guide.detail}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
};

export default GuideSection;
