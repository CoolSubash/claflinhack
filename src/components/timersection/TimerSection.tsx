// TimerSection.tsx
import { useEffect, useMemo, useState } from "react";
import "./timersection.css";

/**
 * HackClaflin Countdown
 * Target: March 18, 2026 @ 9:00 AM Eastern Time (ET)
 *
 * If you want a different year, change the date string below.
 */
const TARGET_ET_ISO = "2026-03-18T09:00:00-04:00"; // ET (EDT) on March 18, 2026

type TimeLeft = {
  totalMs: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function getTimeLeft(targetMs: number): TimeLeft {
  const now = Date.now();
  const diff = Math.max(0, targetMs - now);

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / (24 * 3600));
  const hours = Math.floor((totalSeconds % (24 * 3600)) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { totalMs: diff, days, hours, minutes, seconds };
}

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

export default function TimerSection() {
  const targetMs = useMemo(() => new Date(TARGET_ET_ISO).getTime(), []);
  const [left, setLeft] = useState<TimeLeft>(() => getTimeLeft(targetMs));

  useEffect(() => {
    const id = window.setInterval(() => setLeft(getTimeLeft(targetMs)), 1000);
    return () => window.clearInterval(id);
  }, [targetMs]);

  const isLive = left.totalMs === 0;

  return (
    <section className="timerSection" id="countdown" aria-label="Hackathon countdown">
      <div className="timerContainer">
        <div className="timerHeader">
          <div className="timerKicker">HACKCLAFIN 2026</div>
          <h2 className="timerTitle">
            {isLive ? "We’re Live!" : "Countdown to Kickoff"}
          </h2>
          <p className="timerSub">
            Starts <strong>March 18, 2026</strong> at <strong>9:00 AM ET</strong>
          </p>
        </div>

        <div className="timerGrid" role="timer" aria-live="polite">
          <div className="timeCard">
            <div className="timeNum">{left.days}</div>
            <div className="timeLabel">Days</div>
          </div>

          <div className="timeCard">
            <div className="timeNum">{pad2(left.hours)}</div>
            <div className="timeLabel">Hours</div>
          </div>

          <div className="timeCard">
            <div className="timeNum">{pad2(left.minutes)}</div>
            <div className="timeLabel">Minutes</div>
          </div>

          <div className="timeCard">
            <div className="timeNum">{pad2(left.seconds)}</div>
            <div className="timeLabel">Seconds</div>
          </div>
        </div>

       
      </div>
    </section>
  );
}