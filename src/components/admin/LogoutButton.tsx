"use client";

import { useRouter } from "next/navigation";

export function LogoutButton() {
  const router = useRouter();
  return (
    <button
      type="button"
      className="w-full rounded-lg px-3 py-2 text-start text-sm text-slate-500 hover:bg-slate-800 hover:text-white"
      onClick={async () => {
        await fetch("/api/admin/logout", { method: "POST" });
        router.replace("/admin/login");
        router.refresh();
      }}
    >
      خروج
    </button>
  );
}
