import { FaArrowRightLong } from "react-icons/fa6";

export default function About({ about }) {
  if (!about) return null;

  return (
    <section className="about" id="about">
      <div className="about-content">
        <h2>{about.title}</h2>

        {/* ✅ Handle paragraphs and bold */}
        {about?.description &&
          about.description.split("\n\n").map((para, i) => (
            <p
              key={i}
              dangerouslySetInnerHTML={{
                __html: para.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
              }}
            />
          ))}

        {about?.buttonText && (
          <button className="btn">
            {about.buttonText} <FaArrowRightLong />
          </button>
        )}
      </div>

      <div className="about-image">
        <img src={about?.image} alt="About Ekaant" />
      </div>
    </section>
  );
}
