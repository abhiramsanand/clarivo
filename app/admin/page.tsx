"use client";

import { FormEvent, useEffect, useState } from "react";
import { onAuthStateChanged, signInWithEmailAndPassword } from "firebase/auth";
import { ArrowRight, LoaderCircle, LockKeyhole } from "lucide-react";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/firebase";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => onAuthStateChanged(auth, (user) => {
    if (user) router.replace("/admin/dashboard");
    else setCheckingSession(false);
  }), [router]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      router.replace("/admin/dashboard");
    } catch {
      setError("We couldn’t sign you in. Check your email and password, then try again.");
      setLoading(false);
    }
  }

  return (
    <main className="admin-shell">
      <a href="/" className="admin-brand">PRIVOLUX<span>™</span></a>
      <section className="admin-card" aria-labelledby="login-heading">
        <div className="admin-icon"><LockKeyhole size={20} strokeWidth={1.5} /></div>
        <p className="admin-eyebrow">PRIVATE ACCESS</p>
        <h1 id="login-heading" className="display admin-heading">Welcome back.</h1>
        <p className="admin-intro">Sign in to your Privolux admin account.</p>
        {checkingSession ? <div className="admin-loading"><LoaderCircle className="spin" size={20} /> Checking session…</div> : (
          <form className="admin-form" onSubmit={handleSubmit}>
            <label htmlFor="admin-email">Email address</label>
            <input id="admin-email" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} />
            <label htmlFor="admin-password">Password</label>
            <input id="admin-password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
            {error && <p className="admin-error" role="alert">{error}</p>}
            <button className="admin-submit" type="submit" disabled={loading}>
              {loading ? <><LoaderCircle className="spin" size={17} /> Signing in…</> : <>Sign in <ArrowRight size={17} /></>}
            </button>
          </form>
        )}
      </section>
      <a className="admin-back" href="/">← Back to Privolux</a>
    </main>
  );
}
