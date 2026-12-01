import type { ViewId } from "@/components/app/Shell";
import { locationFromPath } from "@/lib/appPath";
import { appReviewState, type AppReviewState } from "@/lib/auth/appState";
import { getConfig } from "@/lib/config";
import { kbReviewState, type KbReviewState } from "@/lib/kb/state";
import { leadsReviewState, type LeadsReviewState } from "@/lib/leads/state";
import { discoveryReviewState, type DiscoveryReviewState } from "@/lib/discovery/state";
import { sequenceReviewState, type SequenceReviewState } from "@/lib/sequences/state";
import { uniboxReviewState, type UniboxReviewState } from "@/lib/unibox/state";
import { settingsReviewState, type SettingsReviewState } from "@/lib/integrations/state";
import { mcpReviewState, type McpReviewState } from "@/lib/mcp/state";
import { contactsReviewState, type ContactsReviewState } from "@/lib/contacts/state";

type SearchReader = { get(name: string): string | null };

export type AppScreenRouteProps = {
  preview?: AppReviewState;
  kb?: KbReviewState;
  leads?: LeadsReviewState;
  discovery?: DiscoveryReviewState;
  sequences?: SequenceReviewState;
  unibox?: UniboxReviewState;
  settings?: SettingsReviewState;
  developer?: McpReviewState;
  contacts?: ContactsReviewState;
  settingsTab?: string;
  initialView: ViewId;
  initialSegment?: string;
  cmdk: boolean;
  collapsed: boolean;
  drawer: boolean;
  dialog: boolean;
};

/**
 * Props for the one shell mounted in the /app layout.
 * The key stays "live" across ordinary sidenav moves so the shell does not remount.
 * A ?state= review link, or a shell deep link, gets its own key.
 */
export function appScreenProps(pathname: string, search: SearchReader): { key: string; props: AppScreenRouteProps } {
  const loc = locationFromPath(pathname);
  const state = search.get("state") ?? undefined;
  const { reviewStates } = getConfig();
  const view = loc.view;
  const preview = appReviewState(state, reviewStates);
  const kb = kbReviewState(view, state, reviewStates);
  const leads = leadsReviewState(view, state, reviewStates);
  const discovery = discoveryReviewState(view, state, reviewStates);
  const sequences = sequenceReviewState(view, state, reviewStates);
  const unibox = uniboxReviewState(view, state, reviewStates);
  const settings = settingsReviewState(view, state, reviewStates);
  const developer = mcpReviewState(view, state, reviewStates);
  const contacts = contactsReviewState(view, state, reviewStates);
  const cmdk = search.get("cmdk") === "1";
  const collapsed = search.get("collapsed") === "1";
  const drawer = search.get("nav") === "1";
  const dialog = search.get("dialog") === "enroll";
  const review = Boolean(state || cmdk || collapsed || drawer || dialog);
  const key = review
    ? [view, state ?? "", preview ?? "", kb ?? "", leads ?? "", discovery ?? "", sequences ?? "", unibox ?? "", settings ?? "", developer ?? "", contacts ?? "", cmdk ? "cmdk" : "", collapsed ? "collapsed" : "", drawer ? "nav" : "", dialog ? "enroll" : ""].join("|")
    : "live";
  return {
    key,
    props: {
      preview, kb, leads, discovery, sequences, unibox, settings, developer, contacts,
      settingsTab: loc.tab, initialView: view, initialSegment: loc.segment,
      cmdk, collapsed, drawer, dialog,
    },
  };
}
