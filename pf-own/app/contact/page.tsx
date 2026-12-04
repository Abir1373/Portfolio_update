import { headers } from "next/headers";
import { redirect } from "next/navigation";
import ContactPage from "./ContactPage";
import { auth } from "../lib/auth";

export const instant = false;

export default async function ContactRoute() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  return <ContactPage />;
}
