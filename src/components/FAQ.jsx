import { useState } from "react";

export default function FAQ({ faq }) {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (i) => {
    setActiveIndex(activeIndex === i ? null : i);
  };

  return (
    <section className="faq" id="faq">
      <h2>FREQUENTLY ASKED QUESTIONS (FAQS)</h2>
      <div className="faq-grid">
        {faq.map((item, i) => (
          <div
            key={i}
            className={`faq-card ${activeIndex === i ? "open" : ""}`}
            onClick={() => toggleFAQ(i)}
          >
            <div className="faq-question">
              <span>Q. {item.q}</span>
              <span>{activeIndex === i ? "▲" : "▼"}</span>
            </div>
            <div className="faq-answer">
              {activeIndex === i && <p>{item.a}</p>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
