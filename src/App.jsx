import { useState } from "react";
import profile from "./assets/avatar.png";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    alert(
      `Name: ${name}
      Email: ${email}
      Message: ${message}`
    );

    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-300 via-white to-purple-700">

      {/* Navbar */}
      <nav className="flex flex-col md:flex-row justify-between items-center p-6">

        <h1 className="text-3xl font-bold text-purple-900">
          Akhila J Puttanani
        </h1>

        <ul className="flex flex-wrap justify-center gap-6 mt-4 md:mt-0 font-semibold">
          <li>
            <a href="#home" className="hover:text-purple-700">
              Home
            </a>
          </li>

          <li>
            <a href="#about" className="hover:text-purple-700">
              About
            </a>
          </li>

          <li>
            <a href="#projects" className="hover:text-purple-700">
              Projects
            </a>
          </li>

          <li>
            <a href="#contact" className="hover:text-purple-700">
              Contact
            </a>
          </li>
        </ul>
      </nav>

      {/* Home */}
      <section
        id="home"
        className="flex flex-col items-center text-center mt-10 px-4"
      >
        <img
          src={profile}
          alt="Akhila"
          className="w-40 h-40 rounded-full border-4 border-purple-700 shadow-lg object-cover"
        />

        <h2 className="text-4xl md:text-6xl font-bold text-purple-900 mt-6">
          Hi, I'm Akhila
        </h2>

        <p className="mt-4 text-lg md:text-2xl">
          Computer Science Engineering Student
        </p>
      </section>

      {/* About */}
      <section
        id="about"
        className="mt-24 text-center px-6"
      >
        <h2 className="text-4xl font-bold mb-6">
          About Me
        </h2>

        <p className="max-w-3xl mx-auto text-lg">
          I am a Computer Science Engineering student with
          interests in Software Development, Java, SQL,
          Artificial Intelligence and Web Development.
        </p>
      </section>

      {/* Skills */}
      <section className="mt-24 px-6">
        <h2 className="text-center text-4xl font-bold mb-10">
          Skills
        </h2>

        <div className="flex flex-wrap justify-center gap-5">

          <div className="bg-white p-4 rounded-xl shadow-lg hover:scale-110 duration-300">
            Java
          </div>

          <div className="bg-white p-4 rounded-xl shadow-lg hover:scale-110 duration-300">
            Python
          </div>

          <div className="bg-white p-4 rounded-xl shadow-lg hover:scale-110 duration-300">
            SQL
          </div>

          <div className="bg-white p-4 rounded-xl shadow-lg hover:scale-110 duration-300">
            HTML
          </div>

          <div className="bg-white p-4 rounded-xl shadow-lg hover:scale-110 duration-300">
            CSS
          </div>

          <div className="bg-white p-4 rounded-xl shadow-lg hover:scale-110 duration-300">
            JavaScript
          </div>

          <div className="bg-white p-4 rounded-xl shadow-lg hover:scale-110 duration-300">
            React
          </div>

          <div className="bg-white p-4 rounded-xl shadow-lg hover:scale-110 duration-300">
            Tailwind CSS
          </div>

        </div>
      </section>

      {/* Projects */}
      <section
        id="projects"
        className="mt-24 px-6"
      >
        <h2 className="text-center text-4xl font-bold mb-10">
          Projects
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white p-6 rounded-xl shadow-lg hover:scale-105 duration-300">
            <h3 className="text-2xl font-bold mb-3">
              MEDICLOCK
            </h3>

            <p>
              Smart Medicine Reminder App with patient,
              caregiver and doctor modules.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg hover:scale-105 duration-300">
            <h3 className="text-2xl font-bold mb-3">
              Heart Disease Prediction
            </h3>

            <p>
              Machine Learning project to predict
              heart disease risk.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg hover:scale-105 duration-300">
            <h3 className="text-2xl font-bold mb-3">
              Preventive Health Checker
            </h3>

            <p>
              Health monitoring system with BMI,
              habits and lifestyle tracking.
            </p>
          </div>

        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="mt-24 pb-20 px-6"
      >
        <h2 className="text-center text-4xl font-bold mb-10">
          Contact Me
        </h2>

        <form
          onSubmit={handleSubmit}
          className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-lg"
        >

          <input
            type="text"
            placeholder="Enter Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-3 border rounded-lg mb-4"
            required
          />

          <input
            type="email"
            placeholder="Enter Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 border rounded-lg mb-4"
            required
          />

          <textarea
            placeholder="Enter Your Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full p-3 border rounded-lg mb-4"
            rows="5"
            required
          />

          <button
            type="submit"
            className="w-full bg-purple-700 text-white p-3 rounded-lg hover:bg-purple-900"
          >
            Submit
          </button>

        </form>
      </section>

    </div>
  );
}

export default App;

