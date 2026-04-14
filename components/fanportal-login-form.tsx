"use client";

import { useState } from "react";

export function FanportalLoginForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="surface-card">
      <p className="eyebrow">Login</p>
      <h2 className="mt-4 text-4xl text-white">Fanportal-Zugang vorbereiten.</h2>
      <p className="mt-5 text-base leading-8 text-white/76">
        Das ist bewusst noch ein Frontend-Stub. Der nächste technische Schritt wäre eine echte
        Authentifizierung mit Mitglieder- oder Account-System.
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
          name="email"
          placeholder="E-Mail"
          type="email"
        />
        <input
          required
          className="min-h-14 rounded-[1.5rem] border border-white/10 bg-black/20 px-5 text-base text-white placeholder:text-white/35"
          name="password"
          placeholder="Passwort"
          type="password"
        />
        <button className="cta-button border-0" type="submit">
          Einloggen
        </button>
      </form>

      {submitted ? (
        <div className="mt-4 rounded-[1.5rem] border border-[var(--color-bright)]/30 bg-[var(--color-bright)]/10 px-5 py-4 text-sm leading-7 text-white/82">
          Login-Flow vorbereitet. Für den echten Betrieb fehlt noch die Backend- und Session-Anbindung.
        </div>
      ) : null}
    </div>
  );
}
