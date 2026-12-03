"use client";

import { useState } from "react";

const TurnIcon = ({ back }) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
    <path d={back ? "M3 8a5 5 0 1 0 1.5-3.6M3 2.5v2.2h2.2" : "M13 8a5 5 0 1 1-1.5-3.6M13 2.5v2.2h-2.2"} />
  </svg>
);

export default function Card({ character: c, index }) {
  const [turned, setTurned] = useState(false);

  function toggle(event) {
    if (String(window.getSelection()).length > 0) return; // não vira ao selecionar texto
    const card = event.currentTarget;
    const fromButton = event.target.closest("button");
    setTurned(!turned);
    if (fromButton) {
      requestAnimationFrame(() => card.querySelector(turned ? ".front .turn" : ".back .turn")?.focus());
    }
  }

  return (
    <article
      className={`card reveal${turned ? " is-turned" : ""}`}
      data-kind={c.kind}
      style={{ "--i": index % 3 }}
      onClick={toggle}
    >
      <div className="card-inner">
        <div className="face front" inert={turned} aria-hidden={turned}>
          <div className="meta">
            <span className="animus">{c.animus}</span>
            <span>{c.chapter}</span>
          </div>
          <div className="portrait" aria-hidden="true">
            <svg className="emblem" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              {c.emblem}
            </svg>
            <span className="portrait-cap">{c.caption}</span>
          </div>
          <h3 className="name">
            {c.name} {c.alias && <span className="alias">{c.alias}</span>}
          </h3>
          <p className="desc">{c.desc}</p>
          <blockquote className="remark">
            <p>{c.remark}</p>
          </blockquote>
          <button className="turn" type="button" aria-expanded={turned}>
            Nota de margem <TurnIcon />
          </button>
        </div>

        <div className="face back" inert={!turned} aria-hidden={!turned}>
          <p className="eyebrow">Nota de margem</p>
          <p className="note">{c.note}</p>
          <p className="sign">{c.sign}</p>
          <button className="turn" type="button" aria-expanded={turned}>
            Voltar à página <TurnIcon back />
          </button>
        </div>
      </div>
    </article>
  );
}
