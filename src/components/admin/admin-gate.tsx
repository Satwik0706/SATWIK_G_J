"use client";

import { useEffect, useState, FormEvent } from "react";
import { FiLock } from "react-icons/fi";
import { JsonEditor } from "./json-editor";

// NOTE: This is a client-side-only gate meant for convenience while there is
// no backend. It is NOT secure — anyone who reads the bundle can find the
// password. Replace with real auth (NextAuth, Clerk, a server-checked
// password, etc.) before storing anything sensitive here.
const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "satwik-admin";
const SESSION_KEY = "portfolio_admin_authed";

export function AdminGate() {
  const [authed, setAuthed] = useState(false);
  const [input, setInput] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    setAuthed(window.sessionStorage.getItem(SESSION_KEY) === "true");
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (input === ADMIN_PASSWORD) {
      window.sessionStorage.setItem(SESSION_KEY, "true");
      setAuthed(true);
      setError(false);
    } else {
      setError(true);
    }
  };

  if (!authed) {
    return (
      <div className="min-h-[70vh] grid place-items-center px-4">
        <form onSubmit={handleSubmit} className="glass rounded-3xl p-8 w-full max-w-sm text-center">
          <div className="w-12 h-12 rounded-full glass grid place-items-center mx-auto mb-4 text-accent">
            <FiLock size={18} />
          </div>
          <h1 className="font-display text-xl font-semibold">Admin Access</h1>
          <p className="text-sm text-muted mt-2">Enter the password to edit portfolio content.</p>
          <input
            type="password"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Password"
            className="mt-6 w-full rounded-xl bg-black/30 border border-border px-4 py-3 text-sm focus:outline-none focus:border-accent/50"
            autoFocus
          />
          {error && <p className="text-xs text-red-400 mt-2">Incorrect password</p>}
          <button type="submit" className="mt-4 w-full rounded-full bg-foreground text-background py-3 text-sm font-medium">
            Unlock
          </button>
        </form>
      </div>
    );
  }

  return <JsonEditor />;
}
