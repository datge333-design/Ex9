import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import fptLogo from "./assets/Logo-FPT.webp";

function Hello() {
  return <h1>Hello, World!</h1>;
}

function AboutMe() {
  return (
    <div className="p-3 bg-light rounded mb-3">
      <h3>Nguyễn Hoàng Đạt</h3>
      <p>Sinh viên chuyên ngành Công nghệ thông tin.</p>
    </div>
  );
}

function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div
      className="p-3 border rounded mb-3 text-center"
      style={{ maxWidth: "300px" }}
    >
      <h3>Count: {count}</h3>
      <button
        className="btn btn-success me-2"
        onClick={() => setCount(count + 1)}
      >
        Increment
      </button>
      <button className="btn btn-danger" onClick={() => setCount(count - 1)}>
        Decrement
      </button>
    </div>
  );
}

function Title({ text }) {
  return <h4 className="fw-bold m-0 text-dark">{text}</h4>;
}

function Description({ text }) {
  return <p className="text-secondary m-0">{text}</p>;
}

function Image({ url }) {
  return (
    <img
      src={url}
      alt="Card Graphic"
      style={{ width: "180px", height: "auto", objectFit: "contain" }}
    />
  );
}

function SimpleCard({ item }) {
  return (
    <div
      className="d-flex align-items-center border rounded p-3 shadow-sm bg-white mb-4"
      style={{ maxWidth: "650px" }}
    >
      <div className="me-4 p-2 border-end">
        <Image url={item.imageUrl} />
      </div>
      <div>
        <Title text={item.title} />
        <Description text={item.description} />
      </div>
    </div>
  );
}

function SimpleWebsite() {
  return (
    <div className="w-100 border rounded overflow-hidden shadow-sm">
      <header
        className="text-center p-4 text-white"
        style={{ backgroundColor: "#e67e22" }}
      >
        <div className="bg-white d-inline-block p-2 rounded mb-2">
          <img src={fptLogo} alt="FPT Logo" style={{ height: "50px" }} />
        </div>
        <nav className="d-flex justify-content-center gap-4 mt-2">
          <a
            href="#home"
            className="text-white text-decoration-none fw-semibold"
          >
            Home
          </a>
          <a
            href="#about"
            className="text-white text-decoration-none fw-semibold"
          >
            About
          </a>
          <a
            href="#contact"
            className="text-white text-decoration-none fw-semibold"
          >
            Contact
          </a>
        </nav>
      </header>

      <main className="container text-center py-5 bg-white">
        <section id="about" className="mb-5">
          <h2 className="fw-bold text-dark">About</h2>
          <p className="text-muted fs-5">
            This is the about section of the website.
          </p>
        </section>

        <section id="contact" className="mb-4">
          <h2 className="fw-bold text-dark">Contact</h2>
          <p className="text-muted fs-5">
            For any inquiries, please contact us at example@example.com.
          </p>
        </section>
      </main>

      <footer
        className="text-center p-3 text-secondary"
        style={{ backgroundColor: "#f5d6a7", fontSize: "0.95rem" }}
      >
        © 2023 Website. All rights reserved.
      </footer>
    </div>
  );
}

export default function App() {
  const cardItem = {
    title: "Hoàng Đạt - FPT Hola",
    description: "Mobile: 0982827763",
    imageUrl: fptLogo,
  };

  return (
    <div className="container my-5">
      <h2 className="text-primary border-bottom pb-2 mb-4 fw-bold">
        Exercise 9: React Component
      </h2>

      <div className="row g-4">
        <div className="col-12">
          <h4 className="text-secondary fw-bold mb-3">
            1 & 2. Hello World & About Me
          </h4>
          <Hello />
          <AboutMe />
        </div>

        <div className="col-12">
          <h4 className="text-secondary fw-bold mb-3">
            3. Counter Application
          </h4>
          <Counter />
        </div>

        <div className="col-12">
          <h4 className="text-secondary fw-bold mb-3">4. Create Simple Card</h4>
          <SimpleCard item={cardItem} />
        </div>

        <div className="col-12 mt-5">
          <h4 className="text-secondary fw-bold mb-3">
            5. Create Simple Website
          </h4>
          <SimpleWebsite />
        </div>
      </div>
    </div>
  );
}
