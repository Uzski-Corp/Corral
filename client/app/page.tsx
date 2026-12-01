import { redirect } from "next/navigation";

/** This app has no marketing home. The landing is a separate site. */
export default function Home() {
  redirect("/sign-in");
}
