"use client";

import { Icon } from "../icons";
import "./Home.css";

export type HomeNeed = { id: string; title: string; detail: string; action: string };

const SAMPLE_NEEDS: HomeNeed[] = [
  { id: "imani", title: "Reply to Imani Wekesa is ready", detail: "Draft uses 2 sources. Approve, edit or discard.", action: "Review" },
  { id: "leads", title: "12 leads are ready to review", detail: "Score 40 companies finished. 12 scored 80 or above.", action: "Review" },
  { id: "kevin", title: "Reply to Kevin Kiprop stopped", detail: "No source covers Mombasa pricing. Add your rate card, then retry.", action: "Fix" },
];

const SAMPLE_ACTIVITY = [
  ["Wanjiru Kamau", "started a reply run for Otieno Ouma", "09:21"],
  ["Sean Motanya", "imported 86 contacts", "Yesterday"],
  ["Brandon Nyakea", "added Kenya coverage sheet to Knowledge", "Yesterday"],
  ["Sean Motanya", "marked Lumen Skincare as In conversation", "Nov 7"],
] as const;

export function HomeView({
  sample = false, needs = [], replyCount, onAsk, onImport, onRuns, onConversations, onCompanies, onKnowledge, onNeed,
}: {
  sample?: boolean;
  needs?: HomeNeed[];
  replyCount?: number;
  onAsk: () => void;
  onImport: () => void;
  onRuns: () => void;
  onConversations: () => void;
  onCompanies: () => void;
  onKnowledge: () => void;
  onNeed?: (id: string) => void;
}) {
  const rows = sample ? SAMPLE_NEEDS : needs;
  const replies = sample ? 3 : replyCount ?? rows.length;
  const chips = sample
    ? ["Draft a reply to Otieno Ouma", "Find brands entering Uganda", "Read clearbay.example/rates"]
    : ["Draft a reply", "Find companies", "Read a page"];
  return (
    <div className="h-home">
      <div className="h-home__head">
        <div>
          <h1>Home</h1>
          <p>What Corral is working on, and what needs you.</p>
        </div>
        <div className="h-home__acts">
          <button type="button" className="c-btn c-btn--base" onClick={onImport}><Icon name="upload" />Import companies</button>
          <button type="button" className="c-btn c-btn--primary c-btn--base" onClick={onAsk}><Icon name="plus" />New run</button>
        </div>
      </div>
      <div className="h-prompt">
        <div className="h-prompt__k">Corral works on runs. You approve the results.</div>
        <div className="h-prompt__row">
          <Icon name="search" />
          <button type="button" className="h-prompt__ask" onClick={onAsk}>Ask Corral to draft a reply, find companies or read a page</button>
          <button type="button" className="c-btn c-btn--primary c-btn--base" onClick={onAsk}>Start run</button>
        </div>
        <div className="h-chips">
          {chips.map((chip) => <button type="button" key={chip} className="h-chip" onClick={onAsk}>{chip}</button>)}
        </div>
      </div>
      <div className="h-grid">
        <div>
          <div className="h-sec">
            <h2>Needs you <span className="c-count">{replies}</span></h2>
            <button type="button" onClick={onRuns}>All runs</button>
          </div>
          <div className="h-list" style={{ marginBottom: 24 }}>
            {rows.length === 0 ? <p className="h-empty">Nothing needs you</p> : rows.map((row) => (
              <button type="button" key={row.id} className="h-li" onClick={() => onNeed?.(row.id)}>
                <Icon name="mail" />
                <span className="t"><span className="n">{row.title}</span><span className="s">{row.detail}</span></span>
                <span className="c-btn">{row.action}</span>
              </button>
            ))}
          </div>
          <div className="h-sec"><h2>Running now</h2></div>
          {sample ? (
            <div className="h-list">
              <button type="button" className="h-li" onClick={onRuns}>
                <Icon name="globe" />
                <span className="t"><span className="n">Score logistics leads in Kenya</span><span className="s">3 of 5 steps · Scoring 38 leads</span></span>
              </button>
              <button type="button" className="h-li" onClick={onRuns}>
                <Icon name="globe" />
                <span className="t"><span className="n">Brands entering Kenya, home goods</span><span className="s">Reading sites · 31 of 48</span></span>
              </button>
            </div>
          ) : <p className="h-empty">Nothing running</p>}
        </div>
        <div>
          <div className="h-cards">
            <button type="button" className="h-card" onClick={onConversations}><span><b>{sample ? "3 to reply" : `${replies} to reply`}</b><span>Conversations</span></span></button>
            <button type="button" className="h-card" onClick={onCompanies}><span><b>{sample ? "128 companies" : "Companies"}</b><span>{sample ? "12 with fit 80+" : "Open the list"}</span></span></button>
            <button type="button" className="h-card" onClick={onKnowledge}><span><b>{sample ? "214 passages" : "Knowledge"}</b><span>{sample ? "9 knowledge sources" : "Sources"}</span></span></button>
            <button type="button" className="h-card" onClick={onRuns}><span><b>{sample ? "14 runs" : "Runs"}</b><span>{sample ? "This week" : "Open runs"}</span></span></button>
          </div>
          <div className="h-sec"><h2>Recent activity</h2></div>
          <div className="h-list">
            {sample ? SAMPLE_ACTIVITY.map(([who, what, when]) => (
              <div className="h-act" key={`${who}-${when}-${what}`}><span><span className="who">{who}</span> <span className="what">{what}</span></span><time>{when}</time></div>
            )) : <p className="h-empty">No activity yet</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
