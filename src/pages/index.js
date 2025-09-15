import { useEffect, useState } from "react";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Offers from "@/components/Offers";
import Carousel from "@/components/Carousel";
import Reach from "@/components/Reach";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export default function Home() {
  const [data, setData] = useState(null);

  // Fetch dynamic data from /public/content.json
  useEffect(() => {
    fetch("/content.json")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to load content.json");
        }
        return res.json();
      })
      .then((json) => setData(json))
      .catch((err) => console.error("Error fetching JSON:", err));
  }, []);


  if (!data) {
    return (
      <p style={{ textAlign: "center", marginTop: "2rem", fontSize: "1.2rem" }}>
        Welcome to  EKAANT...
      </p>
    );
  }

  return (
    <>
         
      <Hero hero={data.hero} nav={data.nav} />
      <About about={data.about} />
      <Offers offers={data.offers} />
      <Reach reach={data.reach} />
      <Carousel slides={data.gallery} />
      <FAQ faq={data.faq} />
      <Footer footer={data.footer} /> 
    </>
  );
}
