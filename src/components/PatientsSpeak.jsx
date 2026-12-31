import { useEffect, useRef, useState } from "react";
import { Play, ChevronLeft, ChevronRight, X } from "lucide-react";

const firstRow = [
  {
    type: "review",
    title: "A Journey to Recovery",
    description:
      "The support and guidance throughout my rehabilitation helped me regain confidence and return to my daily activities.",
    name: "Illustrative Patient 01",
    treatment: "Sports Rehabilitation",
  },
  {
    type: "video",
    title: "My Recovery Story",
    name: "Illustrative Patient 02",
    treatment: "Knee Rehabilitation",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=700",
    videoUrl: "/patient1.mp4",
  },
  {
    type: "review",
    title: "Moving Without Fear",
    description:
      "The treatment plan was easy to follow, and every session helped me make progress towards better mobility.",
    name: "Illustrative Patient 03",
    treatment: "Back Pain Therapy",
  },
  {
    type: "video",
    title: "A New Beginning",
    name: "Illustrative Patient 04",
    treatment: "Post-Surgery Recovery",
    image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=700",
    videoUrl: "/patient2.mp4",
  },
];

const secondRow = [
  {
    type: "review",
    title: "Stories of Healing",
    description:
      "I felt supported throughout my rehabilitation. The exercises and guidance helped me work towards a healthier, more active lifestyle.",
    name: "Illustrative Patient 05",
    treatment: "Physiotherapy",
  },
  {
    type: "video",
    title: "Stronger Every Day",
    name: "Illustrative Patient 06",
    treatment: "Mobility Rehabilitation",
    image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=700",
    videoUrl: "/story1.mp4",
  },
  {
    type: "video",
    title: "My Physiotherapy Experience",
    name: "Illustrative Patient 07",
    treatment: "Pain Management",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=700",
    videoUrl: "/story2.mp4",
  },
  {
    type: "review",
    title: "Care That Makes a Difference",
    description:
      "The sessions gave me a better understanding of my body and helped me build strength one step at a time.",
    name: "Illustrative Patient 08",
    treatment: "Strength & Conditioning",
  },
];

function PatientCard({ item, onPlay }) {
  if (item.type === "video") {
    return (
      <article className="patient-video-card">
        <img src={item.image} alt="Illustrative healthcare video thumbnail" />
        <div className="patient-video-overlay">
          <button
            className="patient-play-button"
            onClick={() => onPlay(item)}
            aria-label={`Play ${item.title}`}
          >
            <Play size={25} fill="currentColor" />
          </button>
          <div className="patient-video-caption">
            <h3>{item.title}</h3>
            <p>{item.name}</p>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="patient-review-card">
      <span className="patient-review-label">PATIENT EXPERIENCE</span>
      <h3>{item.title}</h3>
      <p className="patient-review-description">{item.description}</p>
      <div className="patient-review-footer">
        <div>
          <strong>{item.name}</strong>
          <span>{item.treatment}</span>
        </div>
        <span className="patient-quote-mark">“</span>
      </div>
    </article>
  );
}

function PatientsSpeak() {
  const firstRowRef = useRef(null);
  const secondRowRef = useRef(null);
  const [activeVideo, setActiveVideo] = useState(null);

  const slide = (ref, direction) => {
    if (!ref.current) return;

    ref.current.scrollBy({
      left: direction * 360,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const rows = [firstRowRef.current, secondRowRef.current];

    const interval = setInterval(() => {
      rows.forEach((row) => {
        if (!row) return;

        const atEnd = row.scrollLeft + row.clientWidth >= row.scrollWidth - 10;

        if (atEnd) {
          row.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          row.scrollBy({ left: 320, behavior: "smooth" });
        }
      });
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  const handlePlay = (item) => {
    if (!item.videoUrl) {
      setActiveVideo({
        title: item.title,
        missing: true,
      });
      return;
    }

    setActiveVideo(item);
  };

  return (
    <section className="patients-speak-section" id="patient-stories">
      <div className="container">
        <div className="patients-speak-heading">
          <div>
            <span className="patients-eyebrow">REAL EXPERIENCES</span>
            <h2>Patients Speak</h2>
            <p>
              Every recovery has a story. Discover experiences that inspire
              hope, strength and movement.
            </p>
          </div>

          <div className="patient-slider-controls">
            <button
              onClick={() => slide(firstRowRef, -1)}
              aria-label="Slide first row left"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              onClick={() => slide(firstRowRef, 1)}
              aria-label="Slide first row right"
            >
              <ChevronRight size={22} />
            </button>
          </div>
        </div>

        <div className="patient-slider-row" ref={firstRowRef}>
          {firstRow.map((item, index) => (
            <PatientCard
              key={`first-${index}`}
              item={item}
              onPlay={handlePlay}
            />
          ))}
        </div>

        <div className="patients-second-row-heading">
          <h3>Stories of Healing</h3>
          <div className="patient-slider-controls">
            <button
              onClick={() => slide(secondRowRef, -1)}
              aria-label="Slide second row left"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              onClick={() => slide(secondRowRef, 1)}
              aria-label="Slide second row right"
            >
              <ChevronRight size={22} />
            </button>
          </div>
        </div>

        <div
          className="patient-slider-row patient-slider-row-second"
          ref={secondRowRef}
        >
          {secondRow.map((item, index) => (
            <PatientCard
              key={`second-${index}`}
              item={item}
              onPlay={handlePlay}
            />
          ))}
        </div>

        <p className="patients-demo-note">
          Demonstration content only. Patient names and reviews are
          illustrative. Replace them with verified patient stories and consented
          videos before publishing.
        </p>
      </div>

      {activeVideo && (
        <div
          className="patient-video-modal"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="patient-video-modal-content"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="patient-modal-close"
              onClick={() => setActiveVideo(null)}
              aria-label="Close video"
            >
              <X size={24} />
            </button>

            <h3>{activeVideo.title}</h3>

            {activeVideo.missing ? (
              <p>
                Add the patient's YouTube embed URL or video URL in the videoUrl
                field in PatientsSpeak.jsx to enable playback.
              </p>
            ) : (
              <iframe
                src={activeVideo.videoUrl}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export default PatientsSpeak;
