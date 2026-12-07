import { Carousel } from "react-bootstrap";

const slides = [
  {
    image: "/banner1.jpg",
    title: "DISCOVER YOUR MOVIE",
    desc: "Enjoy the latest movies and exciting cinema experiences.",
  },
  {
    image: "/banner2.jpg",
    title: "SPECIAL MOVIE TICKET",
    desc: "Get special offers when you buy movie tickets and concessions.",
  },
  {
    image: "/banner3.jpg",
    title: "BOOK YOUR TICKET NOW",
    desc: "Choose your favorite movie and book your ticket online for a hassle-free experience.",
  },
];

export const Banner = () => (
  <Carousel id="home" interval={3000} pause="hover">
    {slides.map((s) => (
      <Carousel.Item key={s.image}>
        <img
          className="d-block w-100"
          src={s.image}
          alt={s.title}
          style={{ height: "clamp(220px, 45vw, 520px)", objectFit: "cover" }}
        />
        <Carousel.Caption
          className="rounded px-3"
          style={{ background: "rgba(0, 0, 0, 0.55)" }}
        >
          <h3 className="fs-4 fw-bold">{s.title}</h3>
          <p className="d-none d-sm-block mb-0">{s.desc}</p>
        </Carousel.Caption>
      </Carousel.Item>
    ))}
  </Carousel>
);
