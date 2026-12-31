import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Target,
  Eye,
  HeartHandshake,
  Activity,
  Bone,
  HeartPulse,
  Brain,
  ShieldCheck,
  CheckCircle2,
  Users,
  ClipboardCheck,
  CalendarCheck,
  Award,
  HandHeart,
  Accessibility,
} from "lucide-react";

const services = [
  {
    icon: Bone,
    title: "Orthopaedic Physiotherapy",
    description:
      "Rehabilitation support for joint, muscle, bone and movement-related conditions.",
  },
  {
    icon: Activity,
    title: "Sports Rehabilitation",
    description:
      "Structured exercise programmes designed to support recovery and a safe return to activity.",
  },
  {
    icon: HeartPulse,
    title: "Pain Management",
    description:
      "Individualised movement and exercise strategies to help manage physical discomfort.",
  },
  {
    icon: Brain,
    title: "Neurological Rehabilitation",
    description:
      "Movement, balance and functional rehabilitation support for neurological conditions.",
  },
  {
    icon: ShieldCheck,
    title: "Post-Surgical Rehabilitation",
    description:
      "Guided rehabilitation programmes to support recovery following surgical procedures.",
  },
  {
    icon: Accessibility,
    title: "Mobility & Posture Care",
    description:
      "Exercises and movement guidance to improve flexibility, posture and everyday mobility.",
  },
];

const methods = [
  {
    number: "01",
    title: "Initial Assessment",
    description:
      "Understanding individual concerns, movement limitations, lifestyle and rehabilitation goals.",
  },
  {
    number: "02",
    title: "Personalised Planning",
    description:
      "Developing a suitable rehabilitation approach based on assessment findings and individual needs.",
  },
  {
    number: "03",
    title: "Guided Treatment",
    description:
      "Using appropriate therapeutic exercises, movement training and hands-on techniques where indicated.",
  },
  {
    number: "04",
    title: "Progress Evaluation",
    description:
      "Reviewing progress and adapting the rehabilitation plan as needs and abilities change.",
  },
];

const team = [
  {
    name: "Dr. Aanya Mehta",
    qualification: "BPT, MPT – Orthopaedics",
    speciality: "Orthopaedic Rehabilitation",
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Dr. Rohan Kapoor",
    qualification: "BPT, MPT – Sports Physiotherapy",
    speciality: "Sports Rehabilitation",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Dr. Neha Sharma",
    qualification: "BPT, MPT – Neurology",
    speciality: "Neurological Rehabilitation",
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=700&q=85",
  },
];

const reasons = [
  "Individual-focused rehabilitation planning",
  "A holistic approach to movement and wellness",
  "Clear communication and patient education",
  "Goal-oriented treatment and progress reviews",
  "Convenient home-care enquiry options",
  "A welcoming and supportive care environment",
];

function About() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="container about-hero-grid">
          <div className="about-hero-content">
            <span className="eyebrow">GET TO KNOW KINETIQ</span>

            <h1>
              Helping You Move Better,
              <span> Every Step of the Way.</span>
            </h1>

            <p>
              At KINETIQ, we believe better movement can make a meaningful
              difference in everyday life. Our approach brings together
              personalised physiotherapy, rehabilitation guidance and
              compassionate care.
            </p>

            <div className="about-hero-buttons">
              <Link to="/contact" className="about-primary-button">
                Book an Appointment <ArrowUpRight size={18} />
              </Link>

              <a href="#our-story" className="about-secondary-button">
                Discover Our Story <ArrowRight size={18} />
              </a>
            </div>

            <div className="about-hero-note">
              <HeartHandshake size={21} />
              <span>Movement-focused care. People-first approach.</span>
            </div>
          </div>

          <div className="about-hero-image">
            <img
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1100&q=85"
              alt="Healthcare professional supporting a patient"
            />

            <div className="about-image-label">
              <Activity size={23} />
              <div>
                <strong>Move with confidence</strong>
                <span>Your journey matters.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-story-section" id="our-story">
        <div className="container about-story-grid">
          <div className="about-story-image">
            <img
              src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1000&q=85"
              alt="Modern healthcare and rehabilitation environment"
            />
          </div>

          <div className="about-story-content">
            <span className="eyebrow">OUR STORY</span>

            <h2>
              More Than Treatment.
              <span> A Journey Towards Better Living.</span>
            </h2>

            <p>
              KINETIQ Physiotherapy & Rehabilitation is a patient-focused
              healthcare website concept built around the idea that everyone
              deserves the opportunity to move comfortably and confidently.
            </p>

            <p>
              We believe rehabilitation should be personal, accessible and
              focused on the individual. Whether someone is working towards
              improved mobility, recovering after surgery or managing a movement
              concern, the right guidance can make the journey more structured
              and encouraging.
            </p>

            <p>
              Our care philosophy combines assessment, appropriate exercise,
              rehabilitation education and regular progress evaluation.
            </p>
          </div>
        </div>
      </section>

      <section className="mission-section">
        <div className="container">
          <div className="center-heading">
            <span className="eyebrow">WHAT GUIDES US</span>
            <h2>Our Mission & Vision</h2>
            <p>
              Our purpose is centred on helping people understand their
              movement, work towards their goals and feel supported throughout
              rehabilitation.
            </p>
          </div>

          <div className="mission-grid">
            <article className="mission-card">
              <div className="mission-icon">
                <Target size={31} />
              </div>

              <h3>Our Mission</h3>

              <p>
                To make personalised physiotherapy and rehabilitation guidance
                more approachable and accessible, while encouraging informed
                decisions, active participation and patient-centred care.
              </p>
            </article>

            <article className="mission-card">
              <div className="mission-icon">
                <Eye size={31} />
              </div>

              <h3>Our Vision</h3>

              <p>
                To represent a trusted and welcoming rehabilitation experience
                where people feel empowered to improve their mobility, build
                confidence and pursue a more active lifestyle.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="expertise-section">
        <div className="container expertise-grid">
          <div className="expertise-content">
            <span className="eyebrow">OUR APPROACH TO EXPERTISE</span>

            <h2>
              Care That Begins With
              <span> Understanding You.</span>
            </h2>

            <p>
              Effective physiotherapy begins with understanding the person, not
              just the physical concern. Our proposed care model places
              importance on assessment, individual treatment goals and
              continuous evaluation.
            </p>

            <div className="expertise-points">
              <div>
                <CheckCircle2 size={21} />
                <span>Assessment-led rehabilitation planning</span>
              </div>

              <div>
                <CheckCircle2 size={21} />
                <span>Movement and functional exercise guidance</span>
              </div>

              <div>
                <CheckCircle2 size={21} />
                <span>Patient education and self-care awareness</span>
              </div>

              <div>
                <CheckCircle2 size={21} />
                <span>Progress monitoring and plan adjustments</span>
              </div>
            </div>
          </div>

          <div className="expertise-image">
            <img
              src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1000&q=85"
              alt="Guided rehabilitation and exercise session"
            />
          </div>
        </div>
      </section>

      <section className="about-services-section">
        <div className="container">
          <div className="center-heading">
            <span className="eyebrow">WHAT WE FOCUS ON</span>

            <h2>Our Physiotherapy Specialisations</h2>

            <p>
              Explore different areas of physiotherapy and rehabilitation
              represented in the KINETIQ care model.
            </p>
          </div>

          <div className="about-services-grid">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article className="about-service-card" key={service.title}>
                  <div className="about-service-icon">
                    <Icon size={27} strokeWidth={1.7} />
                  </div>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <Link to="/contact">
                    Enquire now <ArrowUpRight size={16} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="treatment-section">
        <div className="container">
          <div className="center-heading">
            <span className="eyebrow">HOW WE APPROACH REHABILITATION</span>

            <h2>A Thoughtful Path Towards Recovery</h2>

            <p>
              A structured approach helps patients understand their
              rehabilitation journey and participate in their progress.
            </p>
          </div>

          <div className="treatment-grid">
            {methods.map((method) => (
              <article className="treatment-card" key={method.number}>
                <span className="treatment-number">{method.number}</span>

                <h3>{method.title}</h3>

                <p>{method.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="team-section">
        <div className="container">
          <div className="center-heading">
            <span className="eyebrow">MEET THE TEAM</span>

            <h2>People Behind the Care</h2>

            <p>
              A sample presentation of physiotherapy professionals and the
              specialist areas represented in our website concept.
            </p>
          </div>

          <div className="team-grid">
            {team.map((doctor) => (
              <article className="team-card" key={doctor.name}>
                <div className="team-image">
                  <img
                    src={doctor.image}
                    alt={`Illustrative profile for ${doctor.name}`}
                  />
                </div>

                <div className="team-content">
                  <span className="team-speciality">{doctor.speciality}</span>

                  <h3>{doctor.name}</h3>

                  <p>{doctor.qualification}</p>

                  <div className="team-qualification">
                    <Award size={17} />
                    <span>Sample profile – not a real clinician</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="team-disclaimer">
            Note: These names, photographs and qualifications are illustrative
            placeholders for the assignment. They do not represent actual
            KINETIQ employees or verified healthcare professionals.
          </p>
        </div>
      </section>

      <section className="why-kinetiq-section">
        <div className="container why-kinetiq-grid">
          <div className="why-kinetiq-image">
            <img
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=85"
              alt="Patient-centred healthcare support"
            />
          </div>

          <div className="why-kinetiq-content">
            <span className="eyebrow">WHY CHOOSE KINETIQ</span>

            <h2>
              Your Goals Deserve
              <span> Personal Attention.</span>
            </h2>

            <p>
              We believe a positive rehabilitation experience comes from
              listening, clear communication and a plan built around individual
              needs.
            </p>

            <div className="why-kinetiq-list">
              {reasons.map((reason) => (
                <div key={reason}>
                  <CheckCircle2 size={19} />
                  <span>{reason}</span>
                </div>
              ))}
            </div>

            <Link to="/contact" className="about-primary-button">
              Talk to Our Team <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="facilities-section">
        <div className="container">
          <div className="center-heading">
            <span className="eyebrow">YOUR COMFORT MATTERS</span>

            <h2>Facilities & Patient Care</h2>

            <p>
              A welcoming rehabilitation environment should encourage
              confidence, comfort and active participation in every stage of
              care.
            </p>
          </div>

          <div className="facilities-grid">
            <article>
              <Users size={29} />
              <h3>Patient-Focused Attention</h3>
              <p>
                Listening to individual concerns and understanding personal
                rehabilitation goals.
              </p>
            </article>

            <article>
              <ClipboardCheck size={29} />
              <h3>Structured Care Planning</h3>
              <p>
                Organised assessment and treatment planning based on individual
                requirements.
              </p>
            </article>

            <article>
              <HandHeart size={29} />
              <h3>Supportive Environment</h3>
              <p>
                Encouraging communication, comfort and confidence throughout the
                care journey.
              </p>
            </article>

            <article>
              <Accessibility size={29} />
              <h3>Accessible Care Concept</h3>
              <p>
                A home-care-oriented approach that considers convenience and
                everyday accessibility.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="about-cta-section">
        <div className="container about-cta-content">
          <div>
            <span className="eyebrow">LET'S TAKE THE NEXT STEP</span>

            <h2>Ready to Begin Your Movement Journey?</h2>

            <p>
              Have questions about physiotherapy or rehabilitation? Reach out
              through our enquiry page.
            </p>
          </div>

          <div className="about-cta-buttons">
            <Link to="/contact" className="about-cta-primary">
              <CalendarCheck size={19} />
              Book an Appointment
            </Link>

            <Link to="/contact" className="about-cta-secondary">
              Contact Us <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <div className="container about-demo-note">
        KINETIQ is a fictional physiotherapy website concept created for a web
        development assignment. Team profiles, services and facilities are
        illustrative and are not claims about a real operating healthcare
        centre.
      </div>
    </div>
  );
}

export default About;
