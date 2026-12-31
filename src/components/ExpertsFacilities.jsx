import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const experts = [
  {
    name: "Dr. Ananya Sharma",
    role: "Senior Physiotherapist",
    speciality: "ORTHOPAEDIC REHABILITATION",
    description:
      "Helping patients overcome joint pain, muscle injuries and movement difficulties through personalised physiotherapy and rehabilitation programmes.",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=1000",
  },
  {
    name: "Dr. Rahul Mehta",
    role: "Sports Rehabilitation Specialist",
    speciality: "SPORTS PHYSIOTHERAPY",
    description:
      "Focused on sports injury recovery, strength improvement and helping individuals return to their everyday activities with confidence.",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=1000",
  },
  {
    name: "Dr. Priya Verma",
    role: "Neurological Physiotherapist",
    speciality: "NEURO REHABILITATION",
    description:
      "Supporting patients with personalised rehabilitation plans that focus on balance, coordination, mobility and functional independence.",
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=1000",
  },
];

const facilities = [
  {
    name: "Advanced Rehabilitation Studio",
    role: "Modern rehabilitation environment",
    speciality: "ADVANCED EQUIPMENT",
    description:
      "A thoughtfully designed rehabilitation space with specialised equipment to support strength, mobility and functional recovery.",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1000",
  },
  {
    name: "Personalised Therapy Rooms",
    role: "Comfortable patient care",
    speciality: "PRIVATE TREATMENT ROOMS",
    description:
      "Comfortable treatment spaces designed to provide focused, individual attention during physiotherapy and rehabilitation sessions.",
    image:
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1000",
  },
  {
    name: "Exercise & Recovery Zone",
    role: "Movement and strength training",
    speciality: "FUNCTIONAL TRAINING",
    description:
      "A dedicated space for guided therapeutic exercises, movement training and progressive rehabilitation activities.",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1000",
  },
];

function FeatureCarousel({ title, subtitle, items, sectionId }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const current = items[activeIndex];

  const previous = () => {
    setActiveIndex((index) => (index - 1 + items.length) % items.length);
  };

  const next = () => {
    setActiveIndex((index) => (index + 1) % items.length);
  };

  return (
    <section className="feature-carousel-section" id={sectionId}>
      <div className="container">
        <div className="feature-section-heading">
          <div>
            <span className="feature-eyebrow">KINETIQ PHYSIOTHERAPY</span>
            <h2>{title}</h2>
            <p>{subtitle}</p>
          </div>

          <div className="feature-counter">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(items.length).padStart(2, "0")}
          </div>
        </div>

        <div className="feature-carousel">
          <button
            className="feature-arrow feature-arrow-left"
            onClick={previous}
            aria-label={`Previous ${title} card`}
          >
            <ArrowLeft size={25} />
          </button>

          <article className="feature-slide" key={current.name}>
            <div className="feature-slide-content">
              <span className="feature-tag">{current.speciality}</span>

              <h3>{current.name}</h3>
              <h4>{current.role}</h4>

              <p>{current.description}</p>

              <div className="feature-slide-divider" />

              <div className="feature-actions">
                <Link to="/contact" className="feature-outline-button">
                  ENQUIRE NOW <ArrowRight size={19} />
                </Link>

                <Link to="/about" className="feature-outline-button">
                  EXPLORE MORE <ArrowRight size={19} />
                </Link>
              </div>
            </div>

            <div className="feature-slide-image">
              <img src={current.image} alt={current.name} />
              <div className="feature-image-overlay">
                <span>CARE THAT MOVES YOU FORWARD</span>
              </div>
            </div>
          </article>

          <button
            className="feature-arrow feature-arrow-right"
            onClick={next}
            aria-label={`Next ${title} card`}
          >
            <ArrowRight size={25} />
          </button>
        </div>

        <div className="feature-dots">
          {items.map((item, index) => (
            <button
              key={item.name}
              className={`feature-dot ${activeIndex === index ? "active" : ""}`}
              onClick={() => setActiveIndex(index)}
              aria-label={`Show ${item.name}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ExpertsFacilities() {
  return (
    <>
      <FeatureCarousel
        title="Meet Our Experts"
        subtitle="Experienced professionals dedicated to helping you move better and live stronger."
        items={experts}
        sectionId="experts"
      />

      <FeatureCarousel
        title="Our Facilities & Infrastructure"
        subtitle="A welcoming environment with modern spaces designed around your rehabilitation journey."
        items={facilities}
        sectionId="facilities"
      />
    </>
  );
}

export default ExpertsFacilities;
