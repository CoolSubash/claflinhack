// SponsorshipSection.tsx
import "./sponsor.css";

export default function SponsorshipSection() {
  return (
    <section className="sponsorSection" id="sponsorship">
      <div className="sponsorWrap">
        <div className="sponsorHeader">
          <div className="sponsorKicker">SPONSORSHIP</div>
          <h2 className="sponsorTitle">
            Sponsorship <span>Coming Soon</span>
          </h2>
          <p className="sponsorSub">
            We’re finalizing sponsor packages and partner opportunities.
            Check back soon for updates.
          </p>
        </div>

        <div className="sponsorCard">
          <div className="sponsorBadge">🚀 Want to sponsor HackClaflin?</div>
          <p className="sponsorText">
            We’d love to partner with organizations that support innovation,
            student builders, and diversity in tech.
          </p>

          <div className="sponsorActions">
            <a
              className="sponsorBtnPrimary"
              href="mailto:hackclaflin@gmail.com"
            >
              Email Us
            </a>

            <a
              className="sponsorBtnSecondary"
              href="#prizes"
              onClick={(e) => {
                e.preventDefault();
                const el = document.querySelector("#prizes");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
            >
              View Prizes
            </a>
          </div>

          <div className="sponsorNote">
            <span className="dot" />
            Sponsor deck + tiers will be published soon.
          </div>
        </div>
      </div>
    </section>
  );
}