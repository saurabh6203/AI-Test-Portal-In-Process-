import React, { useEffect } from "react";
import Header from "../commons/Header.jsx";
import Navbar from "../commons/Navbar.jsx";
import Footer from "../commons/Footer.jsx";
// import AOS from "aos";
// import "aos/dist/aos.css";

export default function AboutUs() {
  // useEffect(() => {
  //   AOS.init({ duration: 1000, once: true });
  // }, []);

  return (
    <div>
      <Header />
      <Navbar />

      <div className="container my-5">
        
        <h2 className="text-center text-primary mb-5" data-aos="fade-down">
          About <strong>AI-Driven Online Examination Portal</strong>
        </h2>

    
        <div
          className="card shadow-sm border-0 p-5 bg-light rounded-4"
          data-aos="fade-up"
        >
      
          <p className="lead">
            <strong>AI-Driven Online Examination Portal</strong> is more than
            just a testing platform — it’s a smart digital environment designed
            to help students perform, analyze, and grow. We believe that every
            learner has unique potential that deserves to be evaluated
            accurately through the synergy of{" "}
            <strong>Artificial Intelligence</strong> and modern educational
            practices.
          </p>

          <p className="lead">
            By leveraging advanced technology and data-driven insights, our
            portal bridges the gap between traditional exams and future-ready
            digital assessment. We aim to transform examinations into a smooth,
            transparent, and insightful experience.
          </p>

          <p>
            Founded with a vision to improve academic integrity and efficiency,
            the system combines AI-based evaluation, automated result
            processing, and intelligent monitoring tools. Our goal is to make
            examinations secure, fair, and simple for both students and
            administrators.
          </p>

        
          <div className="mt-5" data-aos="fade-right">
            <h4 className="text-success mb-3">Our Story</h4>
            <p>
              The idea behind the{" "}
              <strong>AI-Driven Online Examination Portal</strong> was built on
              a simple belief — assessments should not be stressful or unfair.
              They should be smart, secure, and accessible to everyone. What
              started as an effort to simplify the traditional examination
              process has evolved into a fully digital, AI-supported platform
              that enables smooth exam conduction and instant evaluation.
            </p>
          </div>

      
          <div className="mt-5" data-aos="fade-left">
            <h4 className="text-warning mb-3">Our Approach</h4>
            <p>
              We focus on <strong>smart and adaptive assessment</strong>,
              allowing students to demonstrate their knowledge through a
              seamless online experience. Our AI-powered system ensures
              automatic grading, real-time monitoring, and detailed performance
              reports. This makes the entire examination process accurate,
              transparent, and easy to manage.
            </p>
          </div>

        
          <div className="mt-5" data-aos="fade-right">
            <h4 className="text-info mb-3">
              What Makes Our Portal Different?
            </h4>
            <ul className="list-group list-group-flush">
              <li className="list-group-item bg-light border-0 p-2">
                AI-powered automated evaluation system
              </li>
              <li className="list-group-item bg-light border-0 p-2">
                Secure online proctoring with real-time monitoring
              </li>
              <li className="list-group-item bg-light border-0 p-2">
                Instant result generation with performance analytics
              </li>
              <li className="list-group-item bg-light border-0 p-2">
                Simple and user-friendly interface
              </li>
              <li className="list-group-item bg-light border-0 p-2">
                Data-driven insights to improve learning outcomes
              </li>
            </ul>
          </div>

    
          <div className="mt-5 text-center" data-aos="zoom-in">
            <p className="lead">
              At <strong>AI-Driven Online Examination Portal</strong>, we don’t
              just conduct exams — we redefine the assessment experience. Our
              mission is to create a secure, transparent, and intelligent
              examination system that empowers students, supports educators, and
              ensures fair evaluation through technology.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}