// ScheduleSection.tsx
import { useState } from "react";
import "./schedule.css";

type Tag = "BUILD" | "WORKSHOP" | "JUDGING" | "CEREMONY" | "SPEAKER";

type Item = {
  time: string;
  title: string;
  note?: string;
  tag?: Tag;
};

/**
 * Summary schedule (what you show on the page)
 * Full schedule (what you show in the modal)
 */
const SUMMARY_SCHEDULE: Item[] = [
  {
    time: "8:30 AM",
    title: "Check-in & Breakfast",
    note: "Registration, badge pickup, light breakfast",
    tag: "CEREMONY",
  },
  {
    time: "9:00 AM",
    title: "Opening Ceremony",
    note: "Welcome remarks, rules, sponsor intro",
    tag: "CEREMONY",
  },
  {
    time: "9:15 AM",
    title: "Speaker: Jordan Williams",
    note: "How to Think Like a Hackathon Winner",
    tag: "SPEAKER",
  },
  {
    time: "10:00 AM – 3:00 PM",
    title: "Build Time (Working Block)",
    note: "Coding, designing, mentors available",
    tag: "BUILD",
  },
  {
    time: "3:00 PM – 4:00 PM",
    title: "Judging",
    note: "Team demos + evaluation",
    tag: "JUDGING",
  },
  {
    time: "4:30 PM – 5:00 PM",
    title: "Winners + Closing",
    note: "Awards, shoutouts, group photo",
    tag: "CEREMONY",
  },
];

const FULL_SCHEDULE: Item[] = [
  {
    time: "8:30 AM",
    title: "Check-in & Breakfast",
    note: "Registration, badge pickup, light breakfast",
    tag: "CEREMONY",
  },
  {
    time: "9:00 AM",
    title: "Opening Ceremony",
    note: "Welcome remarks, rules, sponsor introduction",
    tag: "CEREMONY",
  },
  {
    time: "9:15 AM",
    title: "Speaker: Jordan Williams",
    note: "How to Think Like a Hackathon Winner",
    tag: "SPEAKER",
  },
  {
    time: "9:35 AM",
    title: "Team Formation",
    note: "Find teammates, finalize idea, pick a track",
    tag: "BUILD",
  },
  {
    time: "10:00 AM",
    title: "Build Time Starts (Working Block)",
    note: "Start building — mentors available all day",
    tag: "BUILD",
  },
  {
    time: "10:30 AM",
    title: "Workshop: GitHub + Deployment Basics",
    note: "Push code, deploy fast, collaborate smoothly",
    tag: "WORKSHOP",
  },
  {
    time: "11:15 AM",
    title: "Mentor Office Hours (Drop-in)",
    note: "Get help with debugging, ideas, UI, pitching",
    tag: "BUILD",
  },
  {
    time: "12:00 PM",
    title: "Lunch Break",
    note: "Food + networking",
    tag: "CEREMONY",
  },
  {
    time: "12:45 PM",
    title: "Speaker: Maya Johnson",
    note: "Turning Hackathon Projects Into Startups",
    tag: "SPEAKER",
  },
  {
    time: "1:30 PM",
    title: "Workshop: AI Tools for Builders",
    note: "Use AI for prototyping, content, and testing",
    tag: "WORKSHOP",
  },
  {
    time: "2:15 PM",
    title: "Submission Prep",
    note: "Polish demo, finalize slides, practice pitch",
    tag: "BUILD",
  },
  {
    time: "2:45 PM",
    title: "Hard Stop: Submit Projects",
    note: "Upload repo link + demo link + short description",
    tag: "CEREMONY",
  },
  {
    time: "3:00 PM – 4:00 PM",
    title: "Judging",
    note: "Team presentations + evaluation",
    tag: "JUDGING",
  },
  {
    time: "4:00 PM",
    title: "Speaker: Chris Patel",
    note: "Careers in Tech & Breaking Into Industry",
    tag: "SPEAKER",
  },
  {
    time: "4:30 PM",
    title: "Winners Announcement",
    note: "Top 3 teams + shoutouts + photos",
    tag: "CEREMONY",
  },
  {
    time: "5:00 PM",
    title: "Closing + Group Photo",
    note: "Thank you + what’s next",
    tag: "CEREMONY",
  },
];

export default function ScheduleSection() {
  const [showFull, setShowFull] = useState(false);

  const close = () => setShowFull(false);

  return (
    <section className="scheduleSection" id="schedule">
      <div className="scheduleWrap">
        <div className="scheduleHeader">
          <div className="scheduleKicker">SCHEDULE</div>
          <h2 className="scheduleTitle">
            Day Flow <span>Starts 9:00 AM</span>
          </h2>
          <p className="scheduleSub">
            One-day sample schedule — times shown in Eastern Time (ET).
          </p>
        </div>

        {/* Summary Card */}
        <div className="scheduleCard">
          {SUMMARY_SCHEDULE.map((it) => (
            <div className="scheduleRow" key={`${it.time}-${it.title}`}>
              <div className="scheduleTime">{it.time}</div>

              <div className="scheduleBody">
                <div className="scheduleTop">
                  <div className="scheduleItemTitle">{it.title}</div>
                  {it.tag && (
                    <div className={`scheduleTag tag${it.tag}`}>{it.tag}</div>
                  )}
                </div>
                {it.note && <div className="scheduleNote">{it.note}</div>}
              </div>
            </div>
          ))}
        </div>

        {/* ✅ Center button */}
        <div className="scheduleBtnRow">
          <button className="scheduleFullBtn" onClick={() => setShowFull(true)}>
            See Full Schedule
          </button>
        </div>
      </div>

      {/* Modal */}
      {showFull && (
        <div
          className="scheduleModal"
          role="dialog"
          aria-modal="true"
          aria-label="Full Schedule"
          onClick={close}
        >
          <div className="scheduleModalContent" onClick={(e) => e.stopPropagation()}>
            <button className="closeBtn" onClick={close} aria-label="Close">
              ✕
            </button>

            <div className="modalHeader">
              <div className="modalKicker">FULL SCHEDULE</div>
              <h3 className="modalTitle">HackClaflin Day Plan</h3>
              <p className="modalSub">Times shown in Eastern Time (ET).</p>
            </div>

            <div className="modalList">
              {FULL_SCHEDULE.map((it, idx) => (
                <div className="modalRow" key={`${idx}-${it.time}-${it.title}`}>
                  <div className="modalTime">{it.time}</div>
                  <div className="modalBody">
                    <div className="modalTop">
                      <div className="modalItemTitle">{it.title}</div>
                      {it.tag && <div className={`scheduleTag tag${it.tag}`}>{it.tag}</div>}
                    </div>
                    {it.note && <div className="modalNote">{it.note}</div>}
                  </div>
                </div>
              ))}
            </div>

            <div className="modalFooter">
              <button className="modalCloseBottom" onClick={close}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}