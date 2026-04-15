import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SupportDock } from "@/components/SupportDock";
import { PageShell } from "@/components/PageShell";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main">
        <PageShell>
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
            <h1 className="text-2xl font-bold text-slate-900">صفحه پیدا نشد</h1>
            <p className="mt-3 text-slate-600">
              آدرس ممکن است تغییر کرده یا اشتباه تایپ شده باشد.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/"
                className="rounded-lg bg-[#0077cc] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0066b3]"
              >
                خانه
              </Link>
              <Link
                href="/contact"
                className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800 hover:border-slate-400"
              >
                تماس با ما
              </Link>
            </div>
          </div>
        </PageShell>
      </main>
      <Footer />
      <SupportDock />
    </>
  );
}
