import { getDashboardData } from "@/lib/kuma";
import { DashboardClient } from "@/components/dashboard/DashboardClient";
import { ErrorMessage } from "@/components/ui/ErrorMessage";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function DashboardPage({ params }: PageProps) {
  const { locale } = await params;

  let data;
  let fetchError: string | null = null;

  try {
    data = await getDashboardData();
  } catch (err) {
    fetchError = err instanceof Error ? err.message : "Failed to load data";
  }

  if (fetchError || !data) {
    return (
      <main className="max-w-7xl mx-auto px-4 py-8">
        <ErrorMessage message={fetchError ?? undefined} />
      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <DashboardClient initialData={data} locale={locale} />
    </main>
  );
}
