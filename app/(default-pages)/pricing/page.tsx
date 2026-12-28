import { redirect } from "next/navigation";

// Prices are not published. Old links to /pricing go to the contact page.
export default function Pricing() {
  redirect("/contact");
}
