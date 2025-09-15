import { FaCalendarCheck } from "react-icons/fa";

export default function Offers({ offers }) {
  return (
    <section id="offers" className="offers">
     <div className="offers-title">
          <h2>{offers.heading}</h2>
      </div>
      <div className="offer-grid">
        {offers.items.map((o, i) => (
          <div key={i} className="offer-card">
            <img src={o.image} alt={o.title} />
            <p>{o.title}</p>
          </div>
        ))}
      </div>
      <button className="btn">{offers.buttonText}<FaCalendarCheck /></button>
    </section>
  );
}
