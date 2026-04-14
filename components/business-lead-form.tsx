"use client";

import { useState } from "react";

export function BusinessLeadForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="surface-card">
      <p className="eyebrow">Leadformular</p>
      <h2 className="mt-4 text-4xl text-white">Interesse direkt aufnehmen.</h2>
      <p className="mt-5 text-base leading-8 text-white/76">
        Dieses Formular ist als erste Conversion-Strecke eingebaut. Im nächsten Schritt kann es an
        CRM, E-Mail oder CMS-Workflows angebunden werden.
      </p>

      <form
        className="mt-8 grid gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(true);
        }}
      >
        <input
          required
          className="min-h-14 rounded-[1.5rem] border border-white/10 bg-black/20 px-5 text-base text-white placeholder:text-white/35"
          name="company"
          placeholder="Unternehmen"
          type="text"
        />
        <input
          required
          className="min-h-14 rounded-[1.5rem] border border-white/10 bg-black/20 px-5 text-base text-white placeholder:text-white/35"
          name="contact"
          placeholder="Ansprechpartner"
          type="text"
        />
        <input
          required
          className="min-h-14 rounded-[1.5rem] border border-white/10 bg-black/20 px-5 text-base text-white placeholder:text-white/35"
          name="email"
          placeholder="E-Mail"
          type="email"
        />
        <textarea
          className="min-h-32 rounded-[1.5rem] border border-white/10 bg-black/20 px-5 py-4 text-base text-white placeholder:text-white/35"
          name="message"
          placeholder="Wofür interessieren Sie sich? Sponsoring, Hospitality, Business Club oder Presenting?"
        />
        <button className="cta-button border-0" type="submit">
          Anfrage senden
        </button>
      </form>

      {submitted ? (
        <div className="mt-4 rounded-[1.5rem] border border-[var(--color-bright)]/30 bg-[var(--color-bright)]/10 px-5 py-4 text-sm leading-7 text-white/82">
          Anfrage vorgemerkt. Für die nächste Ausbaustufe sollte dieses Formular an ein echtes
          Backend oder CRM angebunden werden.
        </div>
      ) : null}
    </div>
  );
}
