// PrizesSection.tsx
import "./prize.css";

export default function PrizesSection() {
  return (
    <section className="prizesSection" id="prizes">
      <div className="prizesContainer">

        {/* Header */}
        <div className="prizesHeader">
          <div className="prizesKicker">PRIZES</div>
          <h2 className="prizesTitle">
            Win Big at <span>HackClaflin</span>
          </h2>
          <p className="prizesSub">
            Build something amazing. Compete. Win cash, swag, and recognition.
          </p>
        </div>

        {/* Prize Cards */}
        <div className="prizeGrid">

          {/* First Place */}
          <div className="prizeCard first">
            <div className="prizeBadge">🥇 First Place</div>
            <div className="prizeAmount">$1000</div>
            <p>Grand Prize for the most innovative and impactful project.</p>
          </div>

          {/* Second Place */}
          <div className="prizeCard second">
            <div className="prizeBadge">🥈 Second Place</div>
            <div className="prizeAmount">$500</div>
            <p>Awarded for creativity, execution, and strong presentation.</p>
          </div>

          {/* Third Place */}
          <div className="prizeCard third">
            <div className="prizeBadge">🥉 Third Place</div>
            <div className="prizeAmount">$250</div>
            <p>Recognizing promising ideas and technical excellence.</p>
          </div>

        </div>

        {/* Goodies Section */}
       

      </div>
    </section>
  );
}