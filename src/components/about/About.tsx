// AboutSection.tsx
import "./about.css";

export default function AboutSection() {
  return (
    <section className="aboutSection" id="about">
      <div className="aboutWrap">
        {/* Header */}
        <div className="aboutHeader">
        
          <h2 className="aboutTitle">
            What is <span>HackClaflin</span>?
          </h2>
          <p className="aboutLead">
            A student-led hackathon built to inspire innovation, empower builders, and
            bring creative problem-solving to our campus and community.
          </p>
        </div>

        {/* FLEX CARDS */}
        <div className="aboutContainer">
          {/* Mission */}
          <div className="aboutCard">
            <h3>Mission Statement</h3>
            <p>
              HackClaflin is Claflin University's premiere student-led hackathon created
              to inspire innovation, empower student builders, and bring creative
              problem-solving to our campus and community.
            </p>
            <p>We exist to help students of all backgrounds turn ideas into reality.</p>
          </div>

          {/* Story */}
          <div className="aboutCard">
            <h3>Our Story</h3>
            <p>
              HackClaflin was born from a vision to show that talent, creativity, and
              innovation thrive everywhere — especially HBCUs. Started by passionate
              students in 2026, HackClaflin aims to give aspiring developers, designers,
              and creators a platform to learn, explore new technologies, and build
              meaningful solutions.
            </p>
          </div>

          {/* Different */}
          <div className="aboutCard">
            <h3>What Makes Us Different</h3>
            <p>
              HackClaflin stands out as one of the only large-scale hackathons hosted at
              an HBCU in South Carolina, with a focus on creativity, community impact,
              diversity in tech, and real-world problem solving.
            </p>
            <p>We emphasize mentorship, collaboration, and beginner-friendly support.</p>
          </div>

          {/* Values */}
          <div className="aboutCard aboutValuesCard">
            <h3>Our Values</h3>

            <div className="valuesGrid">
              <div className="valueCard">
                <div className="valueEmoji">🚀</div>
                <h4>Innovation</h4>
                <p>We believe creativity and technology can solve real problems.</p>
              </div>

              <div className="valueCard">
                <div className="valueEmoji">🤝</div>
                <h4>Collaboration</h4>
                <p>Teams grow faster when they build together.</p>
              </div>

              <div className="valueCard">
                <div className="valueEmoji">🌍</div>
                <h4>Inclusion</h4>
                <p>Beginners welcome. All majors welcome. Everyone belongs.</p>
              </div>

              <div className="valueCard">
                <div className="valueEmoji">💡</div>
                <h4>Learning</h4>
                <p>Workshops, mentors, and hands-on building for all skill levels.</p>
              </div>

              <div className="valueCard">
                <div className="valueEmoji">🔥</div>
                <h4>Impact</h4>
                <p>We encourage projects that uplift communities and change lives.</p>
              </div>
            </div>
          </div>

          {/* What Happens */}
          <div className="aboutCard">
            <h3>What Happens at HackClaflin</h3>
            <ul className="aboutList">
              <li>⏰ 8 hours of building</li>
              <li>🤝 Networking with mentors</li>
              <li>🎓 Hands-on workshops</li>
              <li>🍕 Free food + snacks</li>
              <li>🏆 Prizes & swag</li>
              <li>🎤 Pitching to judges</li>
              <li>🎉 Closing ceremony</li>
            </ul>
          </div>

          {/* Who Can Join */}
          <div className="aboutCard">
            <h3>Who Can Join?</h3>
            <ul className="aboutList">
              <li>✓ Students from any school</li>
              <li>✓ All majors and disciplines</li>
              <li>✓ Beginners with zero coding experience</li>
              <li>✓ Developers, designers, entrepreneurs, and creators</li>
            </ul>
          </div>

          {/* Why */}
          <div className="aboutCard highlight">
            <h3>Why We Do This</h3>
            <p>
              We believe every student deserves the opportunity to explore technology,
              express their creativity, and discover their potential.
            </p>
            <p>
              HackClaflin is more than a competition — it’s a movement to build the next
              generation of innovators at Claflin University and beyond.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}