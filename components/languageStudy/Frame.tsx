import Breadcrumbs, { type BreadcrumbItem } from "@/components/Breadcrumbs";

export default function Frame({
  crumbs,
  children,
  width = "prose",
}: {
  crumbs: BreadcrumbItem[];
  children: React.ReactNode;
  width?: "prose" | "wide";
}) {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 sm:px-6">
      <div className={width === "wide" ? "mx-auto max-w-6xl" : "mx-auto max-w-3xl"}>
        <Breadcrumbs items={crumbs} className="mb-6" />
        {children}
      </div>
    </div>
  );
}
