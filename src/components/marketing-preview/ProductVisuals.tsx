"use client";

import { useState } from "react";

type Workflow = "schedule" | "invoice" | "client";

const workflows: {
  id: Workflow;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
}[] = [
  {
    id: "schedule",
    label: "Team scheduling",
    eyebrow: "YOUR TEAM, IN SYNC",
    title: "A better view of the week.",
    description:
      "Plan shifts, see availability and keep your team on the same page.",
  },
  {
    id: "invoice",
    label: "Estimates & payments",
    eyebrow: "FROM WORK TO PAYMENT",
    title: "Keep every payment moving.",
    description:
      "Turn an approved estimate into an invoice and keep its payment status in view.",
  },
  {
    id: "client",
    label: "Client 360",
    eyebrow: "EVERY CUSTOMER, CONNECTED",
    title: "Know the people behind your business.",
    description:
      "Bring appointments, purchases and financial activity together in one client record.",
  },
];

function Schedule() {
  const people = [
    {
      initials: "AM",
      name: "Alex Morgan",
      role: "Stylist",
      color: "#d8e6ff",
      shifts: ["9:00 – 5:00", "10:00 – 6:00", "9:00 – 5:00"],
    },
    {
      initials: "JC",
      name: "Jamie Chen",
      role: "Stylist",
      color: "#fce5d8",
      shifts: ["10:00 – 6:00", "9:00 – 5:00", "11:00 – 7:00"],
    },
    {
      initials: "RP",
      name: "Riley Patel",
      role: "Front desk",
      color: "#e6ddf9",
      shifts: ["8:30 – 4:30", "8:30 – 4:30", "9:00 – 5:00"],
    },
  ];
  return (
    <div className="pv-window">
      <div className="pv-window-top">
        <div>
          <span className="pv-overline">TEAM SCHEDULE</span>
          <h3>October 12 – 18</h3>
        </div>
        <span className="pv-pill pv-green">● Published</span>
      </div>
      <div className="pv-table">
        <div className="pv-table-head">
          <span>Team member</span>
          <span>MON 12</span>
          <span>TUE 13</span>
          <span>WED 14</span>
        </div>
        {people.map((person) => (
          <div className="pv-table-row" key={person.name}>
            <div className="pv-person">
              <span className="pv-avatar" style={{ background: person.color }}>
                {person.initials}
              </span>
              <span>
                <b>{person.name}</b>
                <small>{person.role}</small>
              </span>
            </div>
            {person.shifts.map((shift, i) => (
              <span className={`pv-shift pv-shift-${i}`} key={i}>
                {shift}
                <small>Scheduled</small>
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className="pv-foot">
        <span>✓ &nbsp; Schedule shared with your team</span>
        <b>View full week →</b>
      </div>
    </div>
  );
}

function Invoice() {
  return (
    <div className="pv-window">
      <div className="pv-window-top">
        <div>
          <span className="pv-overline">INVOICE · INV-1042</span>
          <h3>Payment received</h3>
        </div>
        <span className="pv-pill pv-green">✓ Paid</span>
      </div>
      <div className="pv-invoice">
        <div className="pv-invoice-person">
          <span className="pv-avatar pv-avatar-lg">JL</span>
          <span>
            <b>Jordan Lee</b>
            <small>Client · Maple & Bloom Studio</small>
          </span>
        </div>
        <div className="pv-invoice-line">
          <span>Brand consultation</span>
          <b>$180.00</b>
        </div>
        <div className="pv-invoice-line">
          <span>Creative services</span>
          <b>$320.00</b>
        </div>
        <div className="pv-invoice-line pv-total">
          <span>Total paid</span>
          <strong>$500.00</strong>
        </div>
        <div className="pv-confirm">
          <span className="pv-check">✓</span>
          <span>
            <b>Payment confirmed</b>
            <small>Invoice settled · October 15</small>
          </span>
        </div>
      </div>
      <div className="pv-foot">
        <span>Estimate approved → Invoice paid</span>
        <b>View invoice →</b>
      </div>
    </div>
  );
}

function Client() {
  return (
    <div className="pv-window">
      <div className="pv-window-top">
        <div>
          <span className="pv-overline">CLIENT PROFILE</span>
          <h3>Everything in one place</h3>
        </div>
        <span className="pv-pill pv-blue">Client 360</span>
      </div>
      <div className="pv-client">
        <div className="pv-invoice-person">
          <span className="pv-avatar pv-avatar-lg pv-lavender">JL</span>
          <span>
            <b>Jordan Lee</b>
            <small>Client since March 2024</small>
          </span>
        </div>
        <div className="pv-stats">
          <div>
            <small>Appointments</small>
            <b>12</b>
          </div>
          <div>
            <small>Purchases</small>
            <b>4</b>
          </div>
          <div>
            <small>Lifetime value</small>
            <b>$1,840</b>
          </div>
        </div>
        <div className="pv-activity">
          <span className="pv-activity-icon">◷</span>
          <span>
            <b>Next appointment</b>
            <small>Signature service · Oct 21, 10:30 AM</small>
          </span>
          <span className="pv-pill pv-blue">Booked</span>
        </div>
        <div className="pv-activity">
          <span className="pv-activity-icon">✓</span>
          <span>
            <b>Invoice #1042</b>
            <small>Paid · October 15</small>
          </span>
          <strong>$500</strong>
        </div>
      </div>
    </div>
  );
}

function Visual({ id }: { id: Workflow }) {
  if (id === "schedule") {
    return <Schedule />;
  }
  if (id === "invoice") {
    return <Invoice />;
  }
  return <Client />;
}

export default function ProductVisuals({ variant }: { variant: "a" | "b" }) {
  const [selected, setSelected] = useState<Workflow>("schedule");
  const active = workflows.find((item) => item.id === selected) || workflows[0];
  return (
    <main className="pv-page">
      <div className="pv-shell">
        <div className="pv-heading">
          <span className="pv-kicker">
            DESIGN PREVIEW · OPTION {variant.toUpperCase()}
          </span>
          <h1>See Schedulaa in action.</h1>
          <p>
            From the first booking to the final payment, see how everything
            works together.
          </p>
          <span className="pv-fictional">
            Illustrative product concepts · fictional business data
          </span>
        </div>
        {variant === "a" ? (
          <div className="pv-cards">
            {workflows.map((item) => (
              <article className="pv-card" key={item.id}>
                <div className="pv-card-copy">
                  <span className="pv-overline">{item.eyebrow}</span>
                  <h2>{item.title}</h2>
                  <p>{item.description}</p>
                </div>
                <div className="pv-card-visual">
                  <Visual id={item.id} />
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="pv-showcase">
            <div className="pv-showcase-copy">
              <span className="pv-overline">ONE CONNECTED PLATFORM</span>
              <h2>
                Less switching.
                <br />
                More doing.
              </h2>
              <p>
                Explore the everyday workflows that keep your business moving.
              </p>
              <div
                className="pv-tabs"
                role="group"
                aria-label="Product workflows"
              >
                {workflows.map((item) => (
                  <button
                    type="button"
                    aria-pressed={selected === item.id}
                    key={item.id}
                    onClick={() => setSelected(item.id)}
                    className={
                      selected === item.id ? "pv-tab active" : "pv-tab"
                    }
                  >
                    <span>{item.label}</span>
                    <span aria-hidden="true">↗</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="pv-showcase-stage" aria-live="polite">
              <span className="pv-overline">{active.eyebrow}</span>
              <h2>{active.title}</h2>
              <p>{active.description}</p>
              <Visual id={selected} />
            </div>
          </div>
        )}
        <div className="pv-preview-nav">
          <a href="/en/internal-preview/a">Option A</a>
          <a href="/en/internal-preview/b">Option B</a>
          <a href="/en/internal-preview/hero">Hero copy preview</a>
        </div>
      </div>
    </main>
  );
}
