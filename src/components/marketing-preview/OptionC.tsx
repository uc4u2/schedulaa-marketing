"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

type Scene = "assistant" | "booking" | "team";
const scenes: {
  id: Scene;
  label: string;
  title: string;
  body: string;
  href: string;
}[] = [
  {
    id: "assistant",
    label: "AI Assistant",
    title: "Manage your business simply by asking.",
    body: "Connect your AI assistant to Schedulaa and turn everyday requests into real progress, with you in control.",
    href: "/en/features",
  },
  {
    id: "booking",
    label: "Online booking",
    title: "Turn website visitors into bookings.",
    body: "Make it easy for clients to find the right service, choose a time and book with the people they trust.",
    href: "/en/booking",
  },
  {
    id: "team",
    label: "Team scheduling",
    title: "Get your whole team in sync.",
    body: "Bring shifts, people and availability together so everyone knows what the week has in store.",
    href: "/en/workforce",
  },
];

function Icon({ name }: { name: Scene }) {
  if (name === "assistant") {
    return (
      <svg viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path
          d="M14 3.5l1.8 6.2L22 11.5l-6.2 1.8L14 19.5l-1.8-6.2L6 11.5l6.2-1.8L14 3.5zM21 18l.9 2.6 2.6.9-2.6.9L21 25l-.9-2.6-2.6-.9 2.6-.9L21 18z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (name === "booking") {
    return (
      <svg viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <rect
          x="4.5"
          y="6.5"
          width="19"
          height="17"
          rx="3"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M9 4v5M19 4v5M5 11.5h18M9 16h3M16 16h3M9 20h3"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <circle
        cx="10"
        cy="9.5"
        r="3.5"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M3.5 22v-1.5a6.5 6.5 0 0113 0V22M18 7a3.3 3.3 0 010 6.5M19 16a5.5 5.5 0 015.5 5.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Avatar({ number, name }: { number: number; name: string }) {
  return (
    <span className="oc-avatar">
      <Image
        src={`/images/marketing/avatars/ns-avatar-${number}.png`}
        alt={name}
        width={88}
        height={88}
      />
    </span>
  );
}

function AssistantScene() {
  return (
    <div
      className="oc-art oc-ai-art"
      role="img"
      aria-label="Illustration of an assistant preparing a service for manager approval"
    >
      <div className="oc-ai-orbit oc-orbit-one" />
      <div className="oc-ai-orbit oc-orbit-two" />
      <div className="oc-request oc-arrive">
        <span className="oc-tiny-label">YOU ASKED</span>
        <p>“Add a new facial treatment for $120.”</p>
      </div>
      <div className="oc-processing">✦ &nbsp; Preparing your service</div>
      <div className="oc-assistant-card oc-ai-card">
        <div className="oc-card-top">
          <span className="oc-mark">
            <Icon name="assistant" />
          </span>
          <div>
            <strong>Service ready to review</strong>
            <small>Prepared by your assistant</small>
          </div>
          <span className="oc-dots">•••</span>
        </div>
        <div className="oc-service">
          <div className="oc-service-photo">
            <Image
              src="/images/marketing/salon-services.webp"
              alt=""
              fill
              sizes="120px"
            />
          </div>
          <div>
            <span className="oc-service-label">NEW SERVICE</span>
            <strong>Signature facial</strong>
            <small>60 minutes · Draft</small>
          </div>
          <b>$120</b>
        </div>
        <div className="oc-approval">
          <span>Manager approval</span>
          <span className="oc-approval-status">
            <span className="oc-approval-wait">Review requested</span>
            <b className="oc-approved">✓ &nbsp; Approved</b>
          </span>
        </div>
      </div>
      <div className="oc-toast oc-ai-done">
        <span className="oc-check">✓</span>
        <div>
          <strong>Service created</strong>
          <small>Ready for your next step</small>
        </div>
      </div>
    </div>
  );
}

function BookingScene() {
  return (
    <div
      className="oc-art oc-book-art"
      role="img"
      aria-label="Illustration of choosing an appointment and receiving a booking confirmation"
    >
      <div className="oc-orb oc-orb-blue" />
      <div className="oc-booking-card">
        <div className="oc-booking-head">
          <span className="oc-mini-logo">✳</span>
          <div>
            <strong>Maple & Bloom</strong>
            <small>Choose your appointment</small>
          </div>
        </div>
        <div className="oc-calendar-title">
          <strong>October 2027</strong>
          <span>‹ &nbsp; ›</span>
        </div>
        <div className="oc-weekdays">
          <span>M</span>
          <span>T</span>
          <span>W</span>
          <span>T</span>
          <span>F</span>
          <span>S</span>
          <span>S</span>
        </div>
        <div className="oc-days">
          {[4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17].map((day) => (
            <span key={day} className={day === 14 ? "oc-selected-date" : ""}>
              {day}
            </span>
          ))}
        </div>
        <div className="oc-time-heading">
          Available times <span>Thursday, Oct 14</span>
        </div>
        <div className="oc-times">
          <span>9:00</span>
          <span className="oc-chosen-time">10:30</span>
          <span>1:00</span>
        </div>
      </div>
      <div className="oc-provider oc-provider-in">
        <Avatar number={6} name="" />
        <div>
          <strong>Alex Morgan</strong>
          <small>Your provider</small>
        </div>
        <span>✦</span>
      </div>
      <div className="oc-toast oc-book-done">
        <span className="oc-check">✓</span>
        <div>
          <strong>You’re booked!</strong>
          <small>Thursday at 10:30 AM</small>
        </div>
      </div>
    </div>
  );
}

function TeamScene() {
  return (
    <div
      className="oc-art oc-team-art"
      role="img"
      aria-label="Illustration of assigning a shift and publishing a team schedule"
    >
      <div className="oc-orb oc-orb-mint" />
      <div className="oc-team-card">
        <div className="oc-team-head">
          <div>
            <span className="oc-tiny-label">TEAM SCHEDULE</span>
            <strong>October 11 – 17</strong>
          </div>
          <span className="oc-team-published">● Published</span>
        </div>
        <div className="oc-team-grid oc-team-days">
          <span>TEAM</span>
          <span>MON 11</span>
          <span>TUE 12</span>
          <span>WED 13</span>
        </div>
        {[
          {
            n: 6,
            name: "Alex",
            role: "Stylist",
            shifts: ["9 – 5", "10 – 6", "9 – 5"],
          },
          {
            n: 8,
            name: "Jordan",
            role: "Stylist",
            shifts: ["10 – 6", "9 – 5", "11 – 7"],
          },
          {
            n: 5,
            name: "Riley",
            role: "Front desk",
            shifts: ["8 – 4", "8 – 4", "9 – 5"],
          },
        ].map((person, row) => (
          <div className="oc-team-grid oc-team-row" key={person.name}>
            <div className="oc-team-person">
              <Avatar number={person.n} name="" />
              <span>
                <strong>{person.name}</strong>
                <small>{person.role}</small>
              </span>
            </div>
            {person.shifts.map((shift, col) => (
              <span
                key={col}
                className={`oc-shift oc-shift-${col} ${row === 1 && col === 1 ? "oc-shift-assign" : ""}`}
              >
                {shift}
                <small>Scheduled</small>
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className="oc-team-assignment">
        <Avatar number={8} name="" />
        <div>
          <strong>Jordan assigned</strong>
          <small>Tuesday · 9 AM – 5 PM</small>
        </div>
        <span>✓</span>
      </div>
      <div className="oc-toast oc-team-done">
        <span className="oc-check">✓</span>
        <div>
          <strong>Schedule published</strong>
          <small>Your team is in the loop</small>
        </div>
      </div>
    </div>
  );
}

export default function OptionC() {
  const [selected, setSelected] = useState<Scene>("assistant");
  const [visible, setVisible] = useState(false);
  const [enhanced, setEnhanced] = useState(false);
  const [paused, setPaused] = useState(false);
  const [run, setRun] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const touchStart = useRef<number | null>(null);
  const index = scenes.findIndex((scene) => scene.id === selected);
  const current = scenes[index];
  const select = useCallback((next: number) => {
    setPaused(false);
    setSelected(scenes[(next + scenes.length) % scenes.length].id);
    setRun((value) => value + 1);
  }, []);

  useEffect(() => {
    setEnhanced(true);
    const element = stage.current;
    if (!element) {
      return undefined;
    }
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.12 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <main className="oc-page">
      <section
        className={`oc-section oc-${selected}`}
        data-visible={visible}
        data-enhanced={enhanced}
        data-paused={paused}
        aria-label="Explore Schedulaa workflows"
        onTouchStart={(event) => {
          touchStart.current = event.touches[0].clientX;
        }}
        onTouchEnd={(event) => {
          if (touchStart.current !== null) {
            const distance =
              event.changedTouches[0].clientX - touchStart.current;
            if (Math.abs(distance) > 80) {
              select(index + (distance < 0 ? 1 : -1));
            }
            touchStart.current = null;
          }
        }}
      >
        <div className="oc-shell">
          <div className="oc-intro">
            <span>ONE CONNECTED PLATFORM</span>
            <h1>Your business, in motion.</h1>
            <p>
              See how the pieces come together, from the first request to a full
              calendar.
            </p>
          </div>
          <div
            className="oc-nav"
            role="group"
            aria-label="Select a product workflow"
            onKeyDown={(event) => {
              if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                event.preventDefault();
                const next =
                  (index +
                    (event.key === "ArrowRight" ? 1 : -1) +
                    scenes.length) %
                  scenes.length;
                select(next);
                (
                  event.currentTarget.querySelectorAll("button")[next] as
                    | HTMLButtonElement
                    | undefined
                )?.focus();
              }
            }}
          >
            {scenes.map((scene) => (
              <button
                key={scene.id}
                type="button"
                aria-pressed={selected === scene.id}
                className={
                  selected === scene.id ? "oc-nav-item active" : "oc-nav-item"
                }
                onClick={() =>
                  select(scenes.findIndex((item) => item.id === scene.id))
                }
              >
                <span className="oc-nav-icon">
                  <Icon name={scene.id} />
                </span>
                <span>{scene.label}</span>
              </button>
            ))}
          </div>
          <div className="oc-panel">
            <div className="oc-copy" key={`copy-${selected}`}>
              <div className="oc-capability">
                <span className="oc-cap-icon">
                  <Icon name={selected} />
                </span>
                {current.label}
              </div>
              <h2>{current.title}</h2>
              <p>{current.body}</p>
              <a href={current.href} className="oc-learn">
                {selected === "assistant"
                  ? "Explore platform features"
                  : `Explore ${current.label.toLowerCase()}`}{" "}
                <span aria-hidden="true">↗</span>
              </a>
              <div className="oc-controls">
                <button
                  type="button"
                  onClick={() => select(index - 1)}
                  aria-label="Previous workflow"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => select(index + 1)}
                  aria-label="Next workflow"
                >
                  →
                </button>
                <button
                  type="button"
                  className="oc-replay"
                  onClick={() => {
                    setPaused(false);
                    setRun((value) => value + 1);
                  }}
                >
                  ↻ <span>Replay</span>
                </button>
                <button
                  type="button"
                  className="oc-replay"
                  aria-pressed={paused}
                  onClick={() => setPaused((value) => !value)}
                >
                  {paused ? "▶" : "Ⅱ"}{" "}
                  <span>{paused ? "Resume" : "Pause"}</span>
                </button>
              </div>
            </div>
            <div className="oc-stage" ref={stage}>
              <div className="oc-stage-inner" key={`${selected}-${run}`}>
                {selected === "assistant" ? (
                  <AssistantScene />
                ) : selected === "booking" ? (
                  <BookingScene />
                ) : (
                  <TeamScene />
                )}
              </div>
            </div>
          </div>
          <p className="oc-caption">
            Illustrative product experience · Fictional business details
          </p>
        </div>
      </section>
    </main>
  );
}
