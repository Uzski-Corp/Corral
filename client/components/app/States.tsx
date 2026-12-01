import { isValidElement, type CSSProperties, type ReactNode } from "react";
import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import { Icon, type IconName } from "./icons";
import { cx } from "./primitives";

/* Skeletons: the shape of what is coming, in surface-sunken, with a slow 1.4s sheen.
   Match the real row heights (40 table, 72 thread) so nothing jumps when data lands. */
export const Skeleton = ({ w = "100%", h = 10, r = 4, style }: { w?: number | string; h?: number; r?: number; style?: CSSProperties }) =>
  <span className="c-skel" style={{ width: w, height: h, borderRadius: r, ...style }} aria-hidden="true" />;

const WIDTHS = [[132, 86, 150], [104, 70, 120], [148, 92, 136], [120, 64, 158], [96, 80, 110], [140, 74, 128], [112, 90, 146], [126, 68, 118]];
export function SkeletonTable({ rows = 6, label = "Loading companies" }: { rows?: number; label?: string }) {
  return (
    <div className="c-table" role="status" aria-label={label}>
      <div className="c-tr c-thead"><span /><span>Company</span><span>Decision-maker</span><span>Fit</span><span>Email</span><span>Reply</span><span>Last touch</span></div>
      {Array.from({ length: rows }, (_, i) => { const [a, b, c] = WIDTHS[i % WIDTHS.length]; return (
        <div key={i} className="c-tr c-tr--skel">
          <span><Skeleton w={12} h={12} r={4} /></span>
          <span className="c-cell"><Skeleton w={20} h={20} r={5} /><Skeleton w={a} /></span>
          <span className="c-cell"><Skeleton w={20} h={20} r={10} /><Skeleton w={c} /></span>
          <span><Skeleton w={58} h={12} r={2} /></span><span><Skeleton w={b - 20} h={22} r={6} /></span><span><Skeleton w={b} h={22} r={6} /></span><span><Skeleton w={44} /></span>
        </div>); })}
    </div>
  );
}
export function SkeletonThreads({ rows = 5, bare }: { rows?: number; /** inside another status (AppSkeleton): no role of its own */ bare?: boolean }) {
  return (
    <div className="c-skel-threads" role={bare ? undefined : "status"} aria-label={bare ? undefined : "Loading conversations"}>
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="c-skel-thread"><Skeleton w={28} h={28} r={14} />
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8, paddingTop: 3 }}>
            <span style={{ display: "flex", justifyContent: "space-between" }}><Skeleton w={WIDTHS[i][0] - 20} /><Skeleton w={28} /></span>
            <Skeleton w={WIDTHS[i][1]} h={8} /><Skeleton w="88%" h={8} /><Skeleton w={72} h={22} r={6} />
          </div>
        </div>
      ))}
    </div>
  );
}

/* The whole app before the shell is ready (first paint under /app, and product frames on the marketing
   site before they mount): the shell's outline at real sizes, the Unibox list in skeleton rows. Same sheen, same greys.
   Sidenav changes do not show this. The shell stays mounted. */
const NAV_W = [58, 74, 66, 70, 62, 72, 60, 84];
export function AppSkeleton({ frame = "viewport", label = "Loading Corral" }: { frame?: "viewport" | "contained"; label?: string }) {
  return (
    <div className={cx("c-shellbox c-appskel c-app", frame === "viewport" && "c-shellbox--viewport")} role="status" aria-label={label}>
      <div className="c-shell" aria-hidden="true">
        <div className="c-appskel__side">
          <span className="c-appskel__ws"><Skeleton w={20} h={20} r={6} /><Skeleton w={84} /></span>
          <Skeleton w="100%" h={28} r={6} />
          {NAV_W.map((w, i) => <span key={i} className="c-appskel__nav"><Skeleton w={14} h={14} r={4} /><Skeleton w={w} /></span>)}
        </div>
        <div className="c-shell__main">
          <div className="c-appskel__top"><Skeleton w={90} /><Skeleton w={52} /></div>
          <div className="c-appskel__body">
            <div className="c-appskel__list"><SkeletonThreads rows={6} bare /></div>
            <div className="c-appskel__read"><Skeleton w="42%" h={14} /><Skeleton w="24%" /><Skeleton w="92%" style={{ marginTop: 18 }} /><Skeleton w="86%" /><Skeleton w="64%" /></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export const Spinner = ({ size = 14 }: { size?: number }) => <span className="c-spin" style={{ width: size, height: size }} aria-hidden="true" />;

/* Empty state (M13): one small Open Range mark, a 2–3 word title, one line, one action.
   The mark is the only image a working screen carries: a crop of the range at its horizon (`mark="crop"`, the default)
   or, where a photo would be loud (inside a pane, a dialog, a short card), the horizon as a hairline (`mark="line"`).
   A single Phosphor glyph sits on the horizon and names the place. No illustrations (they were dropped in M13). */
/** A list or block can't sit inside <p> (invalid HTML, and a hydration mismatch); it gets a div styled like the <p>. */
const BLOCKS = new Set(["ul", "ol", "div", "dl", "table", "form", "details"]);
const isBlock = (n: ReactNode) => isValidElement(n) && typeof n.type === "string" && BLOCKS.has(n.type);

export type EmptyMarkKind = "crop" | "line";
/** The Open Range mark on its own: the horizon (photo crop or hairline) with one glyph resting on it. */
export function EmptyMark({ glyph: G, kind = "crop", tone }: { glyph: PhosphorIcon; kind?: EmptyMarkKind; tone?: "error" }) {
  return (
    <span className={cx("c-empty__mark", `c-empty__mark--${kind}`, tone && `c-empty__mark--${tone}`)} aria-hidden="true">
      <span className="c-empty__glyph"><G size={16} weight="regular" /></span>
    </span>
  );
}

export type EmptyStateProps = {
  /** 2–3 words. Says what the place is, not what went wrong: “No segments yet”. */
  title: ReactNode;
  /** One short line: what fills it. */
  children?: ReactNode;
  /** One action (a primary, plus at most one quiet alternative). */
  actions?: ReactNode;
  /** M13: the Phosphor glyph on the Open Range mark. Prefer this. */
  glyph?: PhosphorIcon;
  /** M13: the photo crop (default) or the hairline horizon for panes and dialogs. */
  mark?: EmptyMarkKind;
  /** @deprecated M1 icon disc; kept for compact in-list states (no results, search). */
  icon?: IconName;
  /** @deprecated M1 art crop without a glyph; use `glyph` (maps to mark="crop"). */
  art?: "range" | "grass";
  compact?: boolean;
  /** For tests and analytics. */
  id?: string;
};

export function EmptyState({ glyph, mark, icon, title, children, actions, art, compact, id }: EmptyStateProps) {
  const lead = glyph ? <EmptyMark glyph={glyph} kind={mark ?? (compact ? "line" : "crop")} />
    : art ? <span className={cx("c-empty__art", `c-empty__art--${art}`)} aria-hidden="true" />
    : icon ? <span className="c-empty__ic"><Icon name={icon} size={16} /></span> : null;
  return (
    <div className={cx("c-empty", compact && "c-empty--compact", glyph && "c-empty--m13")} data-empty={id}>
      {lead}
      <div className="c-empty__txt"><p className="c-strong">{title}</p>{children && (isBlock(children) ? <div className="c-empty__more">{children}</div> : <p>{children}</p>)}</div>
      {actions && <div className="c-actions">{actions}</div>}
    </div>
  );
}

/* Error state: what failed, whether anything was lost, and the retry. Technical detail in mono, last. */
export function ErrorState({ title, children, detail, actions }: { title: ReactNode; children?: ReactNode; detail?: string; actions?: ReactNode }) {
  return (
    <div className="c-empty c-empty--error" role="alert">
      <span className="c-empty__ic"><Icon name="alert" size={16} /></span>
      <div className="c-empty__txt"><p className="c-strong">{title}</p>{children && (isBlock(children) ? <div className="c-empty__more">{children}</div> : <p>{children}</p>)}</div>
      {actions && <div className="c-actions">{actions}</div>}
      {detail && <span className="c-mono">{detail}</span>}
    </div>
  );
}

/* Banner: inline, full-width message at the top of a form or panel. */
export function Banner({ tone = "info", title, children, action, icon }: { tone?: "info" | "error" | "caution" | "success"; title?: ReactNode; children?: ReactNode; action?: ReactNode; icon?: IconName }) {
  const ic: IconName = icon ?? (tone === "success" ? "check" : tone === "info" ? "mail" : "alert");
  return (
    <div className={cx("c-banner", `c-banner--${tone}`)} role={tone === "error" ? "alert" : "status"}>
      <Icon name={ic} /><div className="c-banner__txt">{title && <b>{title}</b>}{children && <span>{children}</span>}</div>{action}
    </div>
  );
}
