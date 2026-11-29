import type { Metadata } from "next";
import LoginForm from "@/components/admin/LoginForm";

export const metadata: Metadata = { title: "Login Admin" };

export default function Page() {
  return <LoginForm />;
}
