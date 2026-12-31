import { useState, useRef } from "react";
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Volume2,
  VolumeX,
} from "lucide-react";
import { Link } from "react-router-dom";

const specialties = [
  {
    name: "Orthopaedic Rehabilitation",
    shortName: "ORTHOPAEDICS",
    description:
      "Our orthopaedic rehabilitation programmes focus on improving joint mobility, managing muscle and joint pain, and supporting recovery after injuries and surgery.",
    procedures: ["JOINT PAIN", "BACK PAIN", "POST-SURGERY REHAB"],
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1100",
  },
  {
    name: "Sports Physiotherapy",
    shortName: "SPORTS PHYSIOTHERAPY",
    description:
      "Specialised rehabilitation programmes designed to support sports injury recovery, improve physical performance and help individuals return to their activities.",
    procedures: ["SPORTS INJURIES", "MUSCLE RECOVERY", "STRENGTH TRAINING"],
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1100",
  },
  {
    name: "Neurological Rehabilitation",
    shortName: "NEURO REHABILITATION",
    description:
      "Personalised rehabilitation focused on balance, coordination, mobility and functional independence for people experiencing neurological movement difficulties.",
    procedures: ["BALANCE TRAINING", "GAIT TRAINING", "MOBILITY"],
    image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=1100",
  },
  {
    name: "Pain Management",
    shortName: "PAIN MANAGEMENT",
    description:
      "A patient-centred approach combining therapeutic exercises and physiotherapy techniques to help manage physical discomfort and improve everyday movement.",
    procedures: ["NECK PAIN", "CHRONIC PAIN", "POSTURE CORRECTION"],
    image:
      "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=1100",
  },
  {
    name: "Post-Surgical Rehabilitation",
    shortName: "POST-SURGICAL CARE",
    description:
      "Structured rehabilitation programmes that support gradual recovery of movement, strength and function following surgical procedures.",
    procedures: ["KNEE REHAB", "HIP REHAB", "MOBILITY RECOVERY"],
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1100",
  },
];

function HomeShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);

  const activeSpecialty = specialties[activeIndex];

  const toggleVideoSound = async () => {
    if (!videoRef.current) return;

    if (isMuted) {
      try {
        await videoRef.current.play();
        videoRef.current.muted = false;
        setIsMuted(false);
      } catch (error) {
        console.error("Unable to enable video sound:", error);
      }
    } else {
      videoRef.current.muted = true;
      setIsMuted(true);
    }
  };

  const previousSlide = () => {
    setActiveIndex((current) =>
      current === 0 ? specialties.length - 1 : current - 1,
    );
  };

  const nextSlide = () => {
    setActiveIndex((current) => (current + 1) % specialties.length);
  };

  return (
    <>
      <section className="kinetiq-video-hero">
        <video
          ref={videoRef}
          className="kinetiq-hero-video"
          autoPlay
          muted
          loop
          playsInline
          poster="https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=1800"
        >
          <source src="/kinetiq.mp4" type="video/mp4" />
          Your browser does not support HTML video.
        </video>

        <div className="kinetiq-video-overlay" />

        <div className="container kinetiq-hero-content">
          <span className="kinetiq-hero-label">
            PHYSIOTHERAPY & REHABILITATION
          </span>

          <h1>
            Move Better.
            <br />
            Feel Stronger.
            <br />
            <span>Live Freely.</span>
          </h1>

          <p>
            Personalised physiotherapy and rehabilitation to help you move with
            confidence and live a healthier, more active life.
          </p>

          <div className="kinetiq-hero-buttons">
            <Link to="/contact" className="kinetiq-hero-primary">
              BOOK AN APPOINTMENT
              <ArrowUpRight size={19} />
            </Link>

            <a href="#kinetiq-intro" className="kinetiq-hero-secondary">
              DISCOVER KINETIQ
              <ArrowRight size={19} />
            </a>
          </div>
        </div>

        <button
          className="kinetiq-volume-button"
          onClick={toggleVideoSound}
          aria-label={isMuted ? "Turn sound on" : "Turn sound off"}
          aria-pressed={!isMuted}
        >
          {isMuted ? <VolumeX size={21} /> : <Volume2 size={21} />}
          <span>{isMuted ? "Sound Off" : "Sound On"}</span>
        </button>

        <div className="kinetiq-hero-bottom">
          <span>PERSONALISED CARE</span>
          <span>EXPERT GUIDANCE</span>
          <span>BETTER MOVEMENT</span>
        </div>
      </section>

      <section className="kinetiq-showcase-section" id="kinetiq-intro">
        <div className="container">
          <div className="kinetiq-intro-heading">
            <span className="kinetiq-showcase-eyebrow">WELCOME TO KINETIQ</span>

            <h2>
              Dedicated to Your Recovery.
              <br />
              <span>Committed to Your Well-being.</span>
            </h2>

            <p>
              KINETIQ Physiotherapy & Rehabilitation is a modern physiotherapy
              and rehabilitation centre dedicated to improving mobility,
              relieving pain and enhancing overall quality of life.
            </p>

            <p>
              We focus on personalised, patient-centred care through
              evidence-informed physiotherapy techniques, therapeutic exercises
              and rehabilitation programmes. Our goal is to help individuals
              recover from injuries, manage physical discomfort, regain strength
              and return to their daily activities with greater confidence.
            </p>
          </div>

          <div className="kinetiq-speciality-navigation">
            <div className="kinetiq-speciality-tabs">
              {specialties.map((specialty, index) => (
                <button
                  key={specialty.shortName}
                  className={activeIndex === index ? "active" : ""}
                  onClick={() => setActiveIndex(index)}
                  aria-pressed={activeIndex === index}
                >
                  {specialty.shortName}
                </button>
              ))}
            </div>

            <div className="kinetiq-tab-indicator">
              <span>{String(activeIndex + 1).padStart(2, "0")}</span>
              <span>/</span>
              <span>{String(specialties.length).padStart(2, "0")}</span>
            </div>
          </div>

          <div className="kinetiq-speciality-slider">
            <button
              className="kinetiq-slider-arrow left"
              onClick={previousSlide}
              aria-label="Previous speciality"
            >
              <ArrowLeft size={25} />
            </button>

            <article
              className="kinetiq-speciality-card"
              key={activeSpecialty.name}
            >
              <div className="kinetiq-speciality-image">
                <img src={activeSpecialty.image} alt={activeSpecialty.name} />
              </div>

              <div className="kinetiq-speciality-details">
                <span className="kinetiq-card-eyebrow">
                  KINETIQ CENTRE OF CARE
                </span>

                <h3>{activeSpecialty.name}</h3>

                <p>{activeSpecialty.description}</p>

                <div className="kinetiq-procedures">
                  <h4>TOP SPECIALITIES & TREATMENTS</h4>

                  <div className="kinetiq-procedure-tags">
                    {activeSpecialty.procedures.map((procedure) => (
                      <span key={procedure}>{procedure}</span>
                    ))}
                  </div>
                </div>

                <div className="kinetiq-card-actions">
                  <Link to="/contact">
                    BOOK APPOINTMENT
                    <ArrowRight size={19} />
                  </Link>

                  <Link to="/about">
                    EXPLORE MORE
                    <ArrowRight size={19} />
                  </Link>
                </div>
              </div>
            </article>

            <button
              className="kinetiq-slider-arrow right"
              onClick={nextSlide}
              aria-label="Next speciality"
            >
              <ArrowRight size={25} />
            </button>
          </div>

          <div className="kinetiq-slider-progress">
            {specialties.map((specialty, index) => (
              <button
                key={specialty.shortName}
                className={activeIndex === index ? "active" : ""}
                onClick={() => setActiveIndex(index)}
                aria-label={`Show ${specialty.name}`}
                aria-current={activeIndex === index ? "true" : undefined}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default HomeShowcase;
