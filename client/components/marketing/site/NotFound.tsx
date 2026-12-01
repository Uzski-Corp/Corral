import { CanonNotFound } from "./Canon";

/** Unknown addresses use the canon 404: the legal header and footer, and one way back to the site. */
export function NotFoundBody() {
  return <CanonNotFound />;
}
