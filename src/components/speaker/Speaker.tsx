// SpeakersSection.tsx
import { useMemo, useRef } from "react";
import "./speaker.css";

type Speaker = {
  name: string;
  title: string;
  org: string;
  img: string;
};

export default function SpeakersSection() {
  // Random placeholder images (Picsum) — replace later with real headshots
  const speakers: Speaker[] = useMemo(
    () => [
      {
        name: "Jordan Williams",
        title: "Software Engineer",
        org: "MLH Mentor",
        img: "https://picsum.photos/seed/hackclaflin-s1/800/800",
      },
      {
        name: "Aaliyah Brown",
        title: "Product Designer",
        org: "Community Builder",
        img: "https://picsum.photos/seed/hackclaflin-s2/800/800",
      },
      {
        name: "Chris Patel",
        title: "Data Scientist",
        org: "Tech Speaker",
        img: "https://picsum.photos/seed/hackclaflin-s3/800/800",
      },
      {
        name: "Maya Johnson",
        title: "Founder",
        org: "Startup Coach",
        img: "https://picsum.photos/seed/hackclaflin-s4/800/800",
      },
      {
        name: "Ethan Kim",
        title: "Cloud Engineer",
        org: "Sponsor Partner",
        img: "https://picsum.photos/seed/hackclaflin-s5/800/800",
      },
      {
        name: "Sophia Garcia",
        title: "Security Engineer",
        org: "Workshop Lead",
        img: "https://picsum.photos/seed/hackclaflin-s5/800/800",
       
      },
    ],
    []
  );

  const trackRef = useRef<HTMLDivElement | null>(null);

  const scrollByCards = (dir: "left" | "right") => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>(".speakerCard");
    const step = card ? card.offsetWidth + 16 : 320;
    track.scrollBy({ left: dir === "left" ? -step : step, behavior: "smooth" });
  };

  return (
    <section className="speakersSection" id="speakers">
      <div className="speakersWrap">
        <div className="speakersHeader">
          <div className="speakersKicker">SPEAKERS</div>
          <h2 className="speakersTitle">
            Meet the <span>Speakers</span>
          </h2>
          <p className="speakersSub">
            Placeholder lineup for now — we’ll update with official speakers soon.
          </p>
        </div>

        <div className="speakersSlider">
          <button
            className="sliderBtn"
            aria-label="Previous speakers"
            onClick={() => scrollByCards("left")}
          >
            ‹
          </button>

          <div className="speakersTrack" ref={trackRef}>
            {speakers.map((s) => (
              <article className="speakerCard" key={s.name}>
                <div className="speakerImgWrap">
                  <img className="speakerImg" src={s.img} alt={s.name} />
                </div>
                <div className="speakerInfo">
                  <div className="speakerName">{s.name}</div>
                  <div className="speakerMeta">
                    {s.title} • <span>{s.org}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <button
            className="sliderBtn"
            aria-label="Next speakers"
            onClick={() => scrollByCards("right")}
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}