"use client";

export default function JoinSociety() {
  return (
    <section id="join" className="section relative z-40 bg-deep-sea">
      <div className="max-w-3xl mx-auto text-center">
        <h2
          className="display-section mb-6"
          style={{ fontSize: "clamp(3rem, 8vw, 8rem)" }}
        >
          Join the <br />
          <span className="text-accent">Society</span>
        </h2>
        <p
          className="body-large mx-auto mb-12"
        >
          Unlock exclusive flavors and priority delivery for our limited
          collection runs. Be the first to taste perfection.
        </p>
        <button className="cta-button">
          <span>Indulge Now</span>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </section>
  );
}
