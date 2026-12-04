import { Suspense } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import AddProjectForm from "@/app/add-project/AddProjectForm";
import { auth } from "../lib/auth";

export default function AddProjectPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-center text-neutral-400">
          Checking admin access…
        </div>
      }
    >
      <AddProjectContent />
    </Suspense>
  );
}

async function AddProjectContent() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  const user = session.user as typeof session.user & { role?: string };

  if (user.role !== "admin") {
    redirect("/");
  }

  return <AddProjectForm />;
}
