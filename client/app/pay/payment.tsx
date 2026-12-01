"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Mark } from "@/components/app/icons";
import { Button } from "@/components/app/primitives";
import { Spinner } from "@/components/app/States";
import { openCheckout } from "@/lib/billing/paddle";
import "./pay.css";

type Phase = "opening" | "failed" | "done" | "missing";

export function PaymentPage() {
  const [message, setMessage] = useState("Opening secure checkout…");
  const [phase, setPhase] = useState<Phase>("opening");
  const opened = useRef(false);
  async function open() {
    const id = new URL(window.location.href).searchParams.get("_ptxn");
    if (!id || !/^txn_[a-z0-9]{26}$/.test(id)) {
      setPhase("missing");
      setMessage("Open the payment link from your Corral billing page.");
      return;
    }
    setPhase("opening");
    setMessage("Opening secure checkout…");
    try {
      await openCheckout(id, () => {
        setPhase("done");
        setMessage("Payment submitted. Corral will update your workspace after verification.");
      });
    } catch (e) {
      setPhase("failed");
      setMessage(e instanceof Error ? e.message : "Checkout couldn't open.");
    }
  }
  useEffect(() => { if (!opened.current) { opened.current = true; void open(); } }, []);
  return (
    <div className="pay c-app">
      <header className="pay__bar">
        <Link className="pay__brand" href="/app"><Mark size={18} /><span>Corral</span></Link>
        <span className="pay__paddle">Secure checkout by Paddle</span>
      </header>
      <main className="pay__main">
        <h1>Corral billing</h1>
        <div className="pay__card">
          {phase === "opening" && <Spinner size={18} />}
          <p role="status">{message}</p>
        </div>
        <div className="pay__acts">
          {phase === "failed" && <Button onClick={() => void open()}>Try again</Button>}
          <Link className="pay__back" href="/app/settings/billing">Return to billing</Link>
        </div>
      </main>
    </div>
  );
}
