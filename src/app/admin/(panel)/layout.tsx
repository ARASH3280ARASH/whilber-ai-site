import Link from "next/link";
import { redirect } from "next/navigation";
import { LogoutButton } from "@/components/admin/LogoutButton";
import { isAdminAuthenticated } from "@/lib/auth-admin";

const nav = [
  { href: "/admin", label: "داشبورد" },
  { href: "/admin/blog", label: "وبلاگ" },
  { href: "/admin/seo", label: "SEO" },
  { href: "/admin/tools", label: "ابزارها و یکپارچه‌سازی" },
];

export default async function AdminPanelLayout({ children }: { children: React.ReactNode }) {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="flex min-h-screen flex-col md:flex-row">
        <aside className="border-b border-slate-800 bg-slate-900 md:w-56 md:border-b-0 md:border-e">
          <div className="p-4">
            <p className="text-lg font-bold text-white">Whilber-AI</p>
            <p className="text-xs text-slate-500">پنل مدیریت</p>
          </div>
          <nav className="flex flex-wrap gap-1 px-2 pb-4 md:flex-col">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
            <LogoutButton />
            <Link
              href="/"
              className="rounded-lg px-3 py-2 text-sm text-teal-400 hover:bg-slate-800"
            >
              بازگشت به سایت
            </Link>
          </nav>
        </aside>
        <div className="flex-1 overflow-auto p-4 md:p-8">{children}</div>
      </div>
    </div>
  );
}
