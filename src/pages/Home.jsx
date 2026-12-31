import { useState, useRef } from "react";
import { Link } from "react-router-dom";

import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  ChevronLeft,
  SlidersHorizontal,
  Activity,
  HeartPulse,
  Dumbbell,
  Bone,
  Wind,
  ShieldCheck,
  Phone,
  MapPin,
  Clock,
  CheckCircle2,
  Pill,
  Apple,
  ClipboardList,
  Stethoscope,
  Syringe,
} from "lucide-react";

import HomeShowcase from "../components/HomeShowcase";
import PatientsSpeak from "../components/PatientsSpeak";
import ExpertsFacilities from "../components/ExpertsFacilities";

const packages = [
  {
    id: 1,
    title: "Physiotherapy – 7 Days Package",
    description:
      "A one-week home physiotherapy programme focused on mobility, balance and everyday movement.",
    price: "Enquire for pricing",
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=700&q=85",
    icon: Activity,
    category: "Recovery",
  },
  {
    id: 2,
    title: "Physiotherapy – 14 Days Package",
    description:
      "A structured two-week rehabilitation programme with personalised exercise guidance.",
    price: "Enquire for pricing",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=700&q=85",
    icon: HeartPulse,
    category: "Recovery",
  },
  {
    id: 3,
    title: "Chest Physiotherapy",
    description:
      "Home-based respiratory physiotherapy support and breathing exercise guidance.",
    price: "Enquire for pricing",
    image:
      "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=700&q=85",
    icon: Wind,
    category: "Specialised Care",
  },
  {
    id: 4,
    title: "Sports Physiotherapy at Home",
    description:
      "Individualised rehabilitation support for sports-related injuries and movement recovery.",
    price: "Enquire for pricing",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=700&q=85",
    icon: Dumbbell,
    category: "Specialised Care",
  },
  {
    id: 5,
    title: "Disc Physiotherapy at Home",
    description:
      "Guided movement and rehabilitation support for back and spinal mobility concerns.",
    price: "Enquire for pricing",
    image:
      "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=700&q=85",
    icon: Bone,
    category: "Specialised Care",
  },
  {
    id: 6,
    title: "Physiotherapy – 30 Days Package",
    description:
      "A longer-term home rehabilitation programme designed around individual recovery goals.",
    price: "Enquire for pricing",
    image:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=700&q=85",
    icon: ShieldCheck,
    category: "Recovery",
  },
];

const homeServices = [
  {
    title: "Medicine Delivery",
    icon: Pill,
    link: "/about",
  },
  {
    title: "Dietitian",
    icon: Apple,
    link: "/about",
  },
  {
    title: "Medical Procedure",
    icon: ClipboardList,
    link: "/about",
  },
  {
    title: "Physiotherapist at Home",
    icon: Activity,
    link: "/",
    active: true,
  },
  {
    title: "ECG at Home",
    icon: HeartPulse,
    link: "/about",
  },
  {
    title: "Doctor at Home",
    icon: Stethoscope,
    link: "/about",
  },
  {
    title: "Nurse Procedure",
    icon: Syringe,
    link: "/about",
  },
];

function Home() {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");
  const [category, setCategory] = useState("All");

  const serviceNavRef = useRef(null);

  const scrollServices = (direction) => {
    serviceNavRef.current?.scrollBy({
      left: direction * 280,
      behavior: "smooth",
    });
  };

  let filteredPackages = packages.filter((item) => {
    const matchesSearch = item.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory = category === "All" || item.category === category;

    return matchesSearch && matchesCategory;
  });

  if (sort === "az") {
    filteredPackages = [...filteredPackages].sort((a, b) =>
      a.title.localeCompare(b.title),
    );
  }

  if (sort === "za") {
    filteredPackages = [...filteredPackages].sort((a, b) =>
      b.title.localeCompare(a.title),
    );
  }

  return (
    <div className="home-page">
      <div className="top-strip">
        <div className="container top-strip-inner">
          <span>Personalised Physiotherapy. Right at Your Home.</span>

          <div>
            <span>
              <Phone size={14} />
              +91 98765 43210
            </span>

            <span>
              <Clock size={14} />
              Mon – Sat, 9 AM – 6 PM
            </span>
          </div>
        </div>
      </div>

      <HomeShowcase />

      <section className="home-service-nav">
        <button
          className="service-nav-arrow left"
          onClick={() => scrollServices(-1)}
          aria-label="Scroll services left"
        >
          <ChevronLeft size={23} />
        </button>

        <div className="service-nav-track" ref={serviceNavRef}>
          {homeServices.map((service) => {
            const Icon = service.icon;

            return (
              <Link
                to={service.link}
                key={service.title}
                className={`service-nav-item ${
                  service.active ? "selected" : ""
                }`}
              >
                <Icon size={43} strokeWidth={1.4} />
                <span>{service.title}</span>
              </Link>
            );
          })}
        </div>

        <button
          className="service-nav-arrow right"
          onClick={() => scrollServices(1)}
          aria-label="Scroll services right"
        >
          <ChevronRight size={23} />
        </button>
      </section>

      <section className="listing-heading">
        <div className="container">
          <span className="eyebrow">KINETIQ HOME SERVICES</span>

          <h1>Physiotherapist at Home</h1>

          <p>
            Expert physiotherapy and rehabilitation support, delivered to your
            doorstep. Get personalised care in the comfort and convenience of
            your home.
          </p>
        </div>
      </section>

      <section className="listing-section">
        <div className="container listing-layout">
          <aside className="filter-sidebar">
            <div className="filter-title">
              <SlidersHorizontal size={19} />
              <h2>Filters</h2>
            </div>

            <div className="filter-group">
              <h3>Quick Links</h3>

              <button onClick={() => setCategory("All")}>
                All Services <ArrowRight size={15} />
              </button>

              <button onClick={() => setCategory("Recovery")}>
                Recovery Packages <ArrowRight size={15} />
              </button>

              <button onClick={() => setCategory("Specialised Care")}>
                Specialised Care <ArrowRight size={15} />
              </button>
            </div>

            <div className="filter-group">
              <h3>Search Services</h3>

              <input
                type="text"
                placeholder="Search physiotherapy..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>

            <div className="filter-group">
              <h3>Service Category</h3>

              {["All", "Recovery", "Specialised Care"].map((item) => (
                <label className="filter-option" key={item}>
                  <input
                    type="radio"
                    name="category"
                    checked={category === item}
                    onChange={() => setCategory(item)}
                  />
                  {item}
                </label>
              ))}
            </div>

            <div className="sidebar-help">
              <HeartPulse size={26} />

              <h3>Need help choosing?</h3>

              <p>Our team can help you find a suitable service.</p>

              <Link to="/contact">
                Contact us <ArrowUpRight size={15} />
              </Link>
            </div>
          </aside>

          <div className="listing-content">
            <div className="listing-toolbar">
              <div>
                <h2>Our Physiotherapy Services</h2>
                <p>{filteredPackages.length} services available</p>
              </div>

              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                aria-label="Sort services"
              >
                <option value="default">Sort: Recommended</option>
                <option value="az">Name: A to Z</option>
                <option value="za">Name: Z to A</option>
              </select>
            </div>

            <div className="package-grid">
              {filteredPackages.map((item) => {
                const Icon = item.icon;

                return (
                  <article className="package-card" key={item.id}>
                    <div className="package-image">
                      <img src={item.image} alt={item.title} />

                      <span className="package-category">{item.category}</span>
                    </div>

                    <div className="package-body">
                      <div className="package-icon">
                        <Icon size={22} />
                      </div>

                      <h3>{item.title}</h3>

                      <p>{item.description}</p>

                      <div className="package-bottom">
                        <span>{item.price}</span>

                        <Link
                          to="/contact"
                          aria-label={`Enquire about ${item.title}`}
                        >
                          Enquire Now <ArrowUpRight size={16} />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {filteredPackages.length === 0 && (
              <div className="no-results">
                <h3>No services found</h3>

                <p>Try another search or select a different category.</p>

                <button
                  onClick={() => {
                    setSearch("");
                    setCategory("All");
                  }}
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="home-about-section">
        <div className="container home-about-grid">
          <div className="home-about-image">
            <img
              src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1000&q=85"
              alt="Modern healthcare and rehabilitation environment"
            />
          </div>

          <div className="home-about-content">
            <span className="eyebrow">CARE THAT COMES TO YOU</span>

            <h2>Professional Physiotherapy, in the Comfort of Your Home</h2>

            <p>
              Our home physiotherapy concept is designed to make rehabilitation
              more convenient and accessible. Personalised care plans focus on
              mobility, strength, flexibility and everyday independence.
            </p>

            <p>
              Our approach puts your needs first, with guided exercises and a
              focus on your individual recovery goals.
            </p>

            <Link to="/about" className="text-link">
              Discover KINETIQ <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <ExpertsFacilities />

      <section className="importance-section">
        <div className="container">
          <div className="center-heading">
            <span className="eyebrow">WHY PHYSIOTHERAPY MATTERS</span>

            <h2>The Importance of a Physiotherapist</h2>

            <p>
              Physiotherapy supports movement, physical function and recovery
              through individualised rehabilitation.
            </p>
          </div>

          <div className="importance-grid">
            <article>
              <Activity size={30} />
              <h3>Improve Mobility</h3>
              <p>
                Work towards better flexibility, balance and everyday movement.
              </p>
            </article>

            <article>
              <HeartPulse size={30} />
              <h3>Manage Pain</h3>
              <p>
                Learn movement strategies and exercises to support physical
                comfort.
              </p>
            </article>

            <article>
              <Dumbbell size={30} />
              <h3>Build Strength</h3>
              <p>
                Follow guided exercise programmes to improve strength and
                function.
              </p>
            </article>

            <article>
              <ShieldCheck size={30} />
              <h3>Support Recovery</h3>
              <p>
                Receive structured rehabilitation guidance after injury or
                surgery.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="difference-section">
        <div className="container difference-grid">
          <div>
            <span className="eyebrow">THE KINETIQ DIFFERENCE</span>

            <h2>Thoughtful Care. Personalised for You.</h2>

            <p>
              We believe better rehabilitation begins with understanding your
              goals and creating a plan that works with your lifestyle.
            </p>

            <ul>
              <li>
                <CheckCircle2 />
                Personalised care approach
              </li>

              <li>
                <CheckCircle2 />
                Convenient home-based support
              </li>

              <li>
                <CheckCircle2 />
                Goal-oriented rehabilitation
              </li>

              <li>
                <CheckCircle2 />
                Patient-focused guidance
              </li>
            </ul>
          </div>

          <div className="difference-image">
            <img
              src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1000&q=85"
              alt="Physiotherapy exercise session"
            />
          </div>
        </div>
      </section>

      <PatientsSpeak />

      <section className="callback-section" id="contact-form">
        <div className="container callback-container">
          <div>
            <span className="eyebrow">WE ARE HERE TO HELP</span>

            <h2>Let Our Team Help You</h2>

            <p>
              Share your phone number and our demo enquiry form will help you
              take the next step.
            </p>
          </div>

          <CallbackForm />
        </div>
      </section>

      <div className="container home-disclaimer">
        <MapPin size={16} />
        KINETIQ is a fictional website concept created for a development
        assignment. Services, packages and contact details are illustrative, not
        actual medical offerings.
      </div>
    </div>
  );
}

function CallbackForm() {
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    setPhone("");
  }

  return (
    <form className="callback-form" onSubmit={handleSubmit}>
      <label htmlFor="callback-phone">Enter your phone number</label>

      <div className="callback-input-row">
        <input
          id="callback-phone"
          type="tel"
          placeholder="+91 98765 43210"
          pattern="[0-9+\-\s()]{7,20}"
          value={phone}
          onChange={(event) => {
            setPhone(event.target.value);
            setSubmitted(false);
          }}
          required
        />

        <button type="submit">
          Submit <ArrowRight size={17} />
        </button>
      </div>

      {submitted && (
        <p className="callback-success" role="status">
          <CheckCircle2 size={17} />
          Demo enquiry submitted successfully.
        </p>
      )}

      <small>This demo form does not send or store your number.</small>
    </form>
  );
}

export default Home;
