"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Globe } from "lucide-react";
import { email } from "./profile";

const localTime = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Colombo", hour: "numeric", minute: "2-digit", hour12: true,
});

export function TimeInSriLanka() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () => setTime(localTime.format(new Date()));
    update();
    const timer = setInterval(update, 10000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="local-time flex items-center gap-2.5">
      <Globe size={18} aria-hidden="true" />
      <span>Sri Lanka</span>
      {time && <><span className="time-dot" /><span className="tabular-nums">{time}</span></>}
    </div>
  );
}

export function CopyEmail() {
  const [message, setMessage] = useState("");
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(""), 2600);
    return () => clearTimeout(timer);
  }, [message]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Email copied");
    } catch {
      const address = document.getElementById("email")!;
      const selection = window.getSelection();
      selection?.selectAllChildren(address);
      setMessage("Select and copy the address");
    }
  }

  return (
    <span className="relative inline-flex">
      <button className="icon-button copy-button" aria-label="Copy email address" onClick={handleCopy}>
        {message === "Email copied" ? <Check size={20} /> : <Copy size={20} />}
      </button>
      <span role="status" className="copy-status">{message}</span>
    </span>
  );
}
