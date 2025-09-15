import Navbar from "@/components/Navbar";

export default function Hero({ hero, nav }) {
  return (
    <section
      id="hero"
      className="hero"
      style={{ backgroundImage: `url(${hero.image})` }}
    >
      {/* ✅ Navbar now receives nav props */}
      <Navbar nav={nav} />

      {/* Overlay text */}
      <div className="overlay">
        <h1>{hero.title}</h1>
        <p>{hero.subtitle}</p>
      </div>
    </section>
  );
}
