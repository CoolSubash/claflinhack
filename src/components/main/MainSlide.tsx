import "./mainSlide.css";
import hackLogo from "../../assets/images/hacklogo.jpeg";

export default function MainSlide() {
  return (
    <section className="mainSlide" id="home">
      {/* background texture + soft circles */}
      <div className="msBg" aria-hidden="true">
        <div className="msCircle c1" />
        <div className="msCircle c2" />
        <div className="msCircle c3" />
        <div className="msGrid" />
      </div>

      {/* blended logo watermark */}
      <img src={hackLogo} alt="" className="heroLogoBg" aria-hidden="true" />

      <div className="container msInner">
        {/* LEFT CONTENT */}
        <div className="msLeft">
          <h2 className="msTitle">
           <p>Welcome to hackClaflin</p>
          <span className="msAccent">Where innovation</span>
            <br />
            meets community<span className="msDot">.</span>
          </h2>

          <p className="msDesc">
            Join us for Claflin University’s <b>single-day hackathon</b> — build
            a project, learn from mentors, and demo your solution. A full day of
            collaboration, workshops, and prizes.
          </p>

          <p className="msDate">
            <span className="msDateStrong">Date:</span> April 10, 2026
            <span className="msSep">•</span>
            <span className="msMeta">Orangeburg, SC • Claflin University</span>
          </p>

          <div className="msPartners">
            <a className="msPartnersLink" href="#sponsors">
              Trusted Partners
            </a>
            <div className="msLogos" aria-hidden="true">
              <span>Claflin CS</span>
              <span>GDSC</span>
              <span>NSBE</span>
              <span>Innovation Lab</span>
            </div>
          </div>

          <div className="msCtas">
            <a className="msBtnPrimary" href="#register">
              Register
            </a>
            <a className="msBtnSecondary" href="#schedule">
              Discover the schedule →
            </a>
          </div>
        </div>

        {/* RIGHT VISUALS */}
        <div className="msRight" aria-hidden="true">
          <div className="msPill p1" />
          <div className="msPill p2" />

          <div className="msBlob b1">
            <div className="msPhoto ph1" />
          </div>
          <div className="msBlob b2">
            <div className="msPhoto ph2" />
          </div>
          <div className="msBlob b3">
            <div className="msPhoto ph3" />
          </div>

          <div className="msStar s1" />
          <div className="msStar s2" />
          <div className="msStar s3" />

          <div className="msArrow">→</div>
        </div>
      </div>
    </section>
  );
}
