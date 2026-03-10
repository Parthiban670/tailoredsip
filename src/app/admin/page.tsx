
import { AdminDashboard } from '@/components/admin-dashboard';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { getIngredients } from '@/lib/db';

export default async function AdminPage() {
  const ingredients = await getIngredients();

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <header className="mb-8">
          <h1 className="text-4xl font-headline font-bold text-primary">Admin Dashboard</h1>
          <p className="text-muted-foreground mt-2">Manage ingredient stock levels.</p>
        </header>
        <AdminDashboard initialIngredients={ingredients} />
      </main>
      <SiteFooter />
    </div>
  );
}
