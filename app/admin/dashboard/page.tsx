"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut, User } from "firebase/auth";
import { ArrowUpRight, LogOut, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/firebase";

export default function AdminDashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => onAuthStateChanged(auth, (currentUser) => {
    if (!currentUser) router.replace("/admin");
    else setUser(currentUser);
    setCheckingSession(false);
  }), [router]);

  async function handleSignOut() {
    await signOut(auth);
    router.replace("/admin");
  }

  return (
    <main className="dashboard-shell">
      <header className="dashboard-header">
        <a href="/" className="admin-brand">PRIVOLUX<span>™</span></a>
        <button onClick={handleSignOut} className="dashboard-logout"><LogOut size={16} /> Sign out</button>
      </header>
      <section className="dashboard-content">
        {checkingSession ? <p className="dashboard-muted">Checking your session…</p> : user && <>
          <p className="admin-eyebrow">ADMINISTRATION</p>
          <h1 className="display dashboard-title">Good to see you.</h1>
          <p className="dashboard-muted">Signed in as {user.email}</p>
          <div className="dashboard-welcome">
            <div className="admin-icon"><ShieldCheck size={20} strokeWidth={1.5} /></div>
            <div><h2>You’re signed in</h2><p>Your admin area is ready. We can add enquiry management and other tools here next.</p></div>
          </div>
          <a className="dashboard-home" href="/"><span>View the public site</span><ArrowUpRight size={17} /></a>
        </>}
      </section>
    </main>
  );
}
