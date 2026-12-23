"use client";

import Image from "next/image";
import PaymentScene from "./PaymentScene";
import { isKeyboardFocus, shouldSuspendPlayback } from './playbackPolicy';
import { useCallback, useEffect, useRef, useState } from "react";

type Scene = "assistant" | "website" | "booking" | "payments" | "team";
// Total active time per scene, including the final result hold.
const sceneTiming: Record<Scene, { total: number; story: number }> = {
  assistant: { total: 5500, story: 4500 }, website: { total: 6000, story: 5000 },
  booking: { total: 5000, story: 4000 }, payments: { total: 6500, story: 5500 },
  team: { total: 5000, story: 4000 },
};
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
    title: "Just ask AI.",
    body: "Want to add a service, update your website or schedule your team? Ask your AI assistant to do it for you. You’re always in control.",
    href: "/en/ai-assistant",
  },
  {
    id: "website",
    label: "Website Builder",
    title: "Describe your business. See your website come to life.",
    body: "Create a professional website with AI, showcase your services, sell products and accept bookings online. Make changes anytime, simply by asking.",
    href: "/en/website-builder",
  },
  {
    id: "booking",
    label: "Online booking",
    title: "Turn website visitors into bookings.",
    body: "Make it easy for clients to find the right service, choose a time and book with the people they trust.",
    href: "/en/booking",
  },
  {
    id: "payments",
    label: "Payments & Invoicing",
    title: "Get paid faster.",
    body: "Turn estimates into invoices, send payment links and collect payments online or in person with Tap to Pay. Track every payment in one place.",
    href: "/en/business-finance/invoices",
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
  if (name === "website") {
    return <svg viewBox="0 0 28 28" fill="none" aria-hidden="true"><rect x="4" y="5" width="20" height="17" rx="3" stroke="currentColor" strokeWidth="1.6"/><path d="M4 10h20M8 7.5h.1M11 7.5h.1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>;
  }
  if (name === "payments") {
    return <svg viewBox="0 0 28 28" fill="none" aria-hidden="true"><rect x="4" y="7" width="20" height="15" rx="3" stroke="currentColor" strokeWidth="1.6"/><path d="M4 12h20M8 17h5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>;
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

export function AssistantScene() {
  return (
    <div className="muse-art" role="img" aria-label="A fictional service is prepared and approved for activation">
      <div className="muse-ring muse-ring-one" /><div className="muse-ring muse-ring-two" />
      <div className="muse-message"><Image src="/images/marketing/muse-preview/owner.webp" alt="" width={92} height={92} /><span>Add a 60-minute hydrating facial for $120 and activate it.</span></div>
      <div className="muse-processing"><span><Icon name="assistant" /></span> Preparing your service <b>•••</b></div>
      <div className="muse-service">
        <div className="muse-photo"><Image src="/images/marketing/muse-preview/facial.webp" alt="" fill sizes="(max-width: 700px) 80vw, 38vw" /><span className="showcase-active">● &nbsp; Active</span></div>
        <div className="muse-details">
          <div className="muse-title"><strong>Hydrating Facial</strong><b>$120</b></div>
          <p>Deep hydration &amp; glow treatment</p>
          <div className="muse-meta"><span><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>60 min</span></div>
          <div className="muse-approve"><span>Approve</span><b>Approved ✓</b></div>
        </div>
      </div>
      <svg className="muse-cursor" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3l14 7-6.2 1.6L9.5 18z" fill="#17203a" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" /></svg>
      <div className="muse-success"><span><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 12 4.5 4.5L19 7"/></svg></span><strong>Service created</strong></div>
    </div>
  );
}

function WebsiteScene() {
  return <div className="website-art" role="img" aria-label="Illustration of a landscaping website prepared for review">
    <div className="website-request"><Image src="/images/marketing/muse-website-preview/owner-male.webp" alt="" width={88} height={88}/><span>Create a modern website for my landscaping business.</span></div>
    <div className="website-processing">✦ &nbsp; Preparing your website <b>•••</b></div>
    <div className="website-browser">
      <div className="website-bar"><i/><i/><i/><span>evergreen.example</span></div>
      <div className="website-header"><strong>◈ &nbsp; Evergreen Landscaping</strong><span>Home &nbsp; Services &nbsp; Contact</span></div>
      <div className="website-hero"><Image src="/images/marketing/muse-website-preview/landscaping.webp" alt="" fill sizes="(max-width: 700px) 70vw, 35vw"/><div><strong>Beautiful landscapes.<br/>Built to last.</strong><span>Request a Quote</span></div></div>
      <div className="website-services"><span>Landscape Design<small>Custom plans</small></span><span>Lawn Care<small>Weekly service</small></span><span>Garden Care<small>Year-round care</small></span></div>
    </div>
    <div className="website-phone"><div><Image src="/images/marketing/muse-website-preview/landscaping.webp" alt="" width={180} height={110}/><strong>Evergreen Landscaping</strong><b>Beautiful landscapes.</b><span>Request a Quote</span></div></div>
    <div className="website-success">✓ &nbsp; Website ready for review</div>
  </div>;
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
            <strong>Northstar Yoga</strong>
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
          <strong>Maya Chen</strong>
          <small>Yoga instructor</small>
        </div>
        <span>✦</span>
      </div>
      <div className="oc-toast oc-book-done">
        <span className="oc-check">✓</span>
        <div>
          <strong>You’re booked!</strong>
          <small>Yoga session · Thu at 10:30 AM</small>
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
            <span className="oc-tiny-label">BRIGHT HOME CLEANING</span>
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
            role: "Cleaner",
            shifts: ["9 – 5", "10 – 6", "9 – 5"],
          },
          {
            n: 8,
            name: "Jordan",
            role: "Cleaner",
            shifts: ["10 – 6", "9 – 5", "11 – 7"],
          },
          {
            n: 5,
            name: "Riley",
            role: "Cleaner",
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
                {row === 1 && col === 1 ? <><span className="shift-open">Open shift</span><span className="shift-filled">{shift}</span></> : shift}
                <small>{row === 1 && col === 1 ? "" : "Scheduled"}</small>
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
          <small>Your cleaning team is ready</small>
        </div>
      </div>
    </div>
  );
}

// Add future approved scenes to this registry and the ordered scene list.
const sceneComponents: Record<Scene, typeof AssistantScene> = {
  assistant: AssistantScene,
  website: WebsiteScene,
  payments: PaymentScene,
  booking: BookingScene,
  team: TeamScene,
};

export default function B2Showcase({ compact = false }: { compact?: boolean }) {
  const [selected, setSelected] = useState<Scene>("assistant");
  const [previous, setPrevious] = useState<Scene | null>(null);
  const [visible, setVisible] = useState(false);
  const [seen, setSeen] = useState(false);
  const [enhanced, setEnhanced] = useState(false);
  const [paused, setPaused] = useState(false);
  const [run, setRun] = useState(0);
  const [focused, setFocused] = useState(false);
  const [touching, setTouching] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [reduced, setReduced] = useState(false);
  const progress = useRef<HTMLSpanElement>(null);
  const timer = useRef<Animation | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const touchStart = useRef<number | null>(null);
  const index = scenes.findIndex((scene) => scene.id === selected);
  const current = scenes[index];
  const CurrentScene = sceneComponents[selected];
  const PreviousScene = previous ? sceneComponents[previous] : null;
  const select = useCallback((next: number) => {
    const target = scenes[(next + scenes.length) % scenes.length].id;
    setPrevious(selected === target ? null : selected);
    setSelected(target);
    setRun((value) => value + 1);
  }, [selected]);

  useEffect(() => {
    setEnhanced(true);
    const element = stage.current;
    if (!element) {
      return undefined;
    }
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      setSeen(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => { setVisible(entry.isIntersecting); if (entry.isIntersecting) { setSeen(true); } },
      { threshold: 0.05 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    const visibility = () => setHidden(document.hidden);
    sync(); visibility();
    media.addEventListener("change", sync);
    document.addEventListener("visibilitychange", visibility);
    return () => { media.removeEventListener("change", sync); document.removeEventListener("visibilitychange", visibility); };
  }, []);

  useEffect(() => {
    const element = progress.current;
    if (!element || reduced) {return undefined;}
    const animation = element.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], {
      duration: sceneTiming[selected].total,
      fill: "forwards",
    });
    timer.current = animation;
    animation.pause();
    animation.onfinish = () => {
      setPrevious(selected);
      setSelected(previous => scenes[(scenes.findIndex(scene => scene.id === previous) + 1) % scenes.length].id);
      setRun(value => value + 1);
    };
    return () => { animation.onfinish = null; animation.cancel(); timer.current = null; };
  }, [selected, run, reduced]);

  const suspended = shouldSuspendPlayback({ paused, keyboardFocused: focused, touching, hidden, visible, reduced });
  useEffect(() => {
    if (!timer.current) {return;}
    if (suspended) {timer.current.pause();} else {timer.current.play();}
  }, [suspended, selected, run]);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      if (!target?.closest('a[href="#ai-preview"]')) {return;}
      event.preventDefault();
      setPrevious(null); setSelected("assistant"); setRun(value => value + 1);
      document.getElementById("ai-preview")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return (
    <div className={`oc-page homepage-showcase placement-showcase b2-showcase ${compact ? "placement-compact" : ""}`}>
      <section
        id="ai-preview"
        className={`oc-section od2 oc-${selected}`}
        data-visible={visible}
        data-seen={seen}
        data-enhanced={enhanced}
        data-paused={suspended}
        style={{ '--story-duration': `${sceneTiming[selected].story}ms` } as React.CSSProperties}
        onFocusCapture={(event) => setFocused(isKeyboardFocus(event.target))}
        onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) {setFocused(false);} }}
        aria-label="Explore Schedulaa workflows"
        onTouchStart={(event) => {
          setTouching(true);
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
          setTouching(false);
        }}
        onTouchCancel={() => { touchStart.current = null; setTouching(false); }}
      >
        <div className="oc-shell">
          {!compact && <div className="oc-intro">
            <h1>One platform. Your entire business.</h1>
            <p>
              Get online, take bookings, sell products and manage your team with the help of AI.
            </p>
          </div>}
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
                <span>{scene.label}</span>{selected === scene.id && <span className="placement-progress"><span ref={progress} /></span>}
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
                  ? "Explore AI Assistant"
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
                    setPrevious(null);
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
              {PreviousScene && <div className="placement-prev" key={`previous-${selected}-${run}`} aria-hidden="true"><PreviousScene /></div>}
              <div className="oc-stage-inner" key={`${selected}-${run}`}>
                <CurrentScene />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
