
/// src/components/Slider/LandingSlider.jsx
import React from "react";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";

import img1 from "../../../public/images/1.jpg";
import img2 from "../../../public/images/2.jpg";
import img3 from "../../../public/images/3.jpg";
import { Link } from "react-router-dom";
const slides = [
  {
    id: 1,
    title: "Welcome to Our Store",
    subtitle: "Shop Smart, Live Better",
    bg: img3,
  },
  {
    id: 2,
    title: "New Arrivals",
    subtitle: "Check Out the Latest Trends",
    bg: img2,
  },
  {
    id: 3,
    title: "Best Deals Today",
    subtitle: "Don't Miss Out!",
    bg: img1,
  },
];

export default function LandingSlider() {
  const [sliderRef] = useKeenSlider({
    loop: true,
    slides: {
      perView: 1,
    },
    created(s) {
      setInterval(() => {
        s.next();
      }, 3000);
    },
  });

  return (
    <div ref={sliderRef} className="keen-slider ">
      {slides.map((slide) => (
        <div
          key={slide.id}
          className="keen-slider__slide h-[120vh] relative bg-cover bg-center"
          style={{ backgroundImage: `url(${slide.bg})` }}
        >
         <div
  className="absolute inset-0 flex items-center justify-center text-center text-white px-4"
  style={{ backgroundColor: "rgba(0, 0, 0, 0.4)" }}
>
            <div>
              <h1 className="text-4xl md:text-6xl font-bold mb-4">{slide.title}</h1>
              <p className="text-xl mb-6">{slide.subtitle}</p>
              <Link to={"/signup"} className="bg-amber-500 hover:bg-amber-600 px-6 py-2 rounded">
                Shop Now
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
