import SEO from "./SEO";
import { Link } from "react-router-dom";
import drLimImg from "../assets/dr_lim.webp";

export default function AboutUsPage() {
  return (
    <div className="agamas-inner-page">
      <SEO
        title="About The Agamas | Ancient Dhamma Wisdom and Agama Teachings"
        description="Learn about The Agamas, a digital platform dedicated to preserving and sharing ancient Agama Dhamma scriptures, mindfulness teachings, Dharma wisdom, and contemplative guidance in English and Chinese."
        name="The Agamas"
        type="website"
      />

      <div className="agamas-inner-wrap">
        <Link to="/" className="agamas-inner-back">
          <svg
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
            />
          </svg>
          Back to Home
        </Link>

        {/* 1. MISSION HEADER */}
        <section className="text-center max-w-4xl mx-auto mb-14">
          <div className="agamas-inner-eyebrow">Our Mission</div>
          <h1 className="agamas-inner-title">
            Preserving Timeless Wisdom <span>for Modern Seekers.</span>
          </h1>
          <p className="agamas-inner-subtitle max-w-3xl">
            The Agamas is a dedicated digital platform created to preserve,
            organize, and share the timeless teachings of the Agama scriptures,
            making them easily accessible, readable, and entirely free for
            students and researchers worldwide.
          </p>
        </section>

        {/* 2. FEATURE CARDS */}
        <section className="grid gap-6 sm:grid-cols-2 mb-12">
          {/* Card 1: Digital Preservation — Scroll / Manuscript */}
          <div className="agamas-inner-card p-7 sm:p-8">
            <div
              className="agamas-feature-icon flex h-12 w-12 items-center justify-center rounded-xl bg-[#f7dee3] text-[#63001e] mb-5"
              style={{ ["--icon-delay"]: "0s" }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M19 17V5a2 2 0 0 0-2-2H4" />
                <path d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3" />
                <path d="M10 8h5" />
                <path d="M10 12h5" />
              </svg>
            </div>
            <h3 className="agamas-inner-card-title mb-2.5">Digital Preservation</h3>
            <p className="agamas-inner-card-body">
              Safeguarding vulnerable ancient manuscripts and translating
              Sanskrit, Pali, and Tamil palm-leaf scriptures into clean, modern
              formats to ensure they remain alive for generations to come.
            </p>
          </div>

          {/* Card 2: Accessible Study — Open Book & Insight */}
          <div className="agamas-inner-card p-7 sm:p-8">
            <div
              className="agamas-feature-icon flex h-12 w-12 items-center justify-center rounded-xl bg-[#f7dee3] text-[#63001e] mb-5"
              style={{ ["--icon-delay"]: "-0.7s" }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                <path d="M6 8h2" />
                <path d="M6 12h2" />
                <path d="M16 8h2" />
                <path d="M16 12h2" />
              </svg>
            </div>
            <h3 className="agamas-inner-card-title mb-2.5">Accessible Study</h3>
            <p className="agamas-inner-card-body">
              Providing standard translations, readable digital slides, and
              bilingual views that bridge the gap between deep academic research
              and everyday spiritual reflection.
            </p>
          </div>

          {/* Card 3: Agama Text Collection — Organized Volumes */}
          <div className="agamas-inner-card p-7 sm:p-8">
            <div
              className="agamas-feature-icon flex h-12 w-12 items-center justify-center rounded-xl bg-[#f7dee3] text-[#63001e] mb-5"
              style={{ ["--icon-delay"]: "-1.4s" }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m16 6 4 14" />
                <path d="M12 6v14" />
                <path d="M8 8v12" />
                <path d="M4 4v16" />
              </svg>
            </div>
            <h3 className="agamas-inner-card-title mb-2.5">
              Agama Text Collection
            </h3>
            <p className="agamas-inner-card-body">
              Explore a growing collection of Agama writings arranged
              chapter-wise and topic-wise for easy reading.
            </p>
          </div>

          {/* Card 4: English and Chinese Access — Bilingual Languages */}
          <div className="agamas-inner-card p-7 sm:p-8">
            <div
              className="agamas-feature-icon flex h-12 w-12 items-center justify-center rounded-xl bg-[#f7dee3] text-[#63001e] mb-5"
              style={{ ["--icon-delay"]: "-2.1s" }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m5 8 6 6" />
                <path d="m4 14 6-6 2-3" />
                <path d="M2 5h12" />
                <path d="M7 2h1" />
                <path d="m22 22-5-10-5 10" />
                <path d="M14 18h6" />
              </svg>
            </div>
            <h3 className="agamas-inner-card-title mb-2.5">
              English and Chinese Access
            </h3>
            <p className="agamas-inner-card-body">
              Read selected texts in English and Chinese, helping users from
              different backgrounds connect with the teachings.
            </p>
          </div>
        </section>

        {/* 3. TEACHER CARD */}
        <section className="mb-12">
          <div className="rounded-3xl bg-[#63001e] text-[#f6efe6] p-7 sm:p-10">
            <div className="flex flex-col items-center gap-7 sm:flex-row sm:items-start">
              <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-full ring-2 ring-[#f6efe6]/30 bg-[#491827]">
                <img
                  alt="Datuk Dr. Lim Siow Jin"
                  className="h-full w-full object-cover"
                  src={drLimImg}
                />
              </div>
              <div className="space-y-3 text-center sm:text-left">
                <div>
                  <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#f6efe6]/75">
                    The Guiding Teacher
                  </span>
                  <h2
                    className="mt-1.5 text-2xl sm:text-3xl font-normal text-white"
                    style={{ fontFamily: '"Crimson Text", Georgia, serif' }}
                  >
                    Datuk Dr Lim Siow Jin (Acharya Nagajiva)
                  </h2>
                </div>
                <p className="text-[16px] sm:text-[17px] leading-[1.6] text-[#f6efe6]/85">
                  Founder of DXN and Sunyatee International Foundation, Datuk Dr
                  Lim has devoted decades to studying, researching, and
                  preserving the timeless teachings of the Buddha and India's
                  ancient seers. This project grows out of his deep wish that the
                  timeless, peaceful wisdom of these ancient sutras remains freely
                  and widely available to everyone who seeks it.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. WHY WE ARE DOING THIS */}
        <section className="mb-12">
          <div className="agamas-inner-card p-7 sm:p-10 space-y-5">
            <h3 className="agamas-inner-card-title">Why We Are Doing This</h3>
            <p className="agamas-inner-card-body">
              Ancient manuscripts represent the peak of human reflection on
              consciousness, mindfulness, and our connection to all living
              beings. Yet, many of these texts are buried in locked archives,
              written in obsolete languages, or decaying physically on fragile
              palm leaves.
            </p>
            <p className="agamas-inner-card-body">
              By combining state-of-the-art high-resolution palm-leaf
              preservation, rigorous classical scholarly translations, and
              modern, responsive digital design, the Sunyatee International
              Foundation aims to break down these barriers. Every page on this
              platform is completely ad-free, open-access, and built to promote
              inner peace, mindfulness, and reflective learning.
            </p>
          </div>
        </section>

        {/* 5. CALL TO ACTION */}
        <section className="pt-8 border-t border-[#e4d5ca] text-center">
          <Link to="/#library" className="agamas-inner-btn">
            Explore the Agamas Library
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              aria-hidden="true"
            >
              <path d="M4.5 12h14.75m-6-6 6 6-6 6" />
            </svg>
          </Link>
        </section>
      </div>
    </div>
  );
}
