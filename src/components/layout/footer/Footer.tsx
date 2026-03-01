// Footer.tsx
import "./footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footerWrap">
        <div className="footerTop">
          <div className="footerBrand">
            <div className="footerLogo" />
            <div>
              <div className="footerTitle">HackClaflin</div>
              <div className="footerSub">CLAFIN • HACKATHON</div>
            </div>
          </div>

          <div className="footerLinks">
            <a href="#about">About</a>
            <a href="#prizes">Prizes</a>
            <a href="#speakers">Speakers</a>
            <a href="#schedule">Schedule</a>
            <a href="#faq">FAQ</a>
          </div>
        </div>

        <div className="footerMid">
          <div className="footerNote">
            Built with ❤️ for creators at Claflin University and beyond.
          </div>

          <div className="footerCtas">
            <a className="footerBtn" href="#register" onClick={(e) => e.preventDefault()}>
              Register
            </a>
            <a className="footerBtnGhost" href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
              Back to Top
            </a>
          </div>
        </div>

        <div className="footerBottom">
          <div>© {new Date().getFullYear()} HackClaflin. All rights reserved.</div>
          <div className="footerSmall">
            Partner vibes: <span>Claflin</span> • <span>MLH</span> • <span>AgFirst</span>
          </div>
        </div>
      </div>
    </footer>
  );
}