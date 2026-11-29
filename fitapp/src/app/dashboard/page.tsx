import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function DashboardRedirect() {
  const session = await auth();

  if (!session) redirect("/login");

  const role = session.user.role;

  if (role === "GYM") redirect("/dashboard/gym");
  if (role === "TRAINER") redirect("/dashboard/trainer");
  if (role === "STUDENT") redirect("/dashboard/student");

  redirect("/login");
}
