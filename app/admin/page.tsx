import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function AdminPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  const { data: role } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", user.id)
    .maybeSingle();

  if (role?.role !== "admin") {
    redirect("/admin/login");
  }

  const { count: productCount } = await supabase
    .from("products")
    .select("*", { count: "exact", head: true });

  const { count: categoryCount } = await supabase
    .from("categories")
    .select("*", { count: "exact", head: true });

  return (
    <main className="min-h-screen bg-[#f8f6f2] px-6 py-10 md:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-[#b58a3c]">
              COSMEX
            </p>
            <h1 className="mt-3 text-4xl font-light text-[#171512]">
              Admin Dashboard
            </h1>
            <p className="mt-2 text-sm text-gray-500">{user.email}</p>
          </div>

          <form action="/auth/signout" method="post">
            <button
              type="submit"
              className="rounded-full border border-[#171512] px-5 py-2 text-sm transition hover:bg-[#171512] hover:text-white"
            >
              Sign out
            </button>
          </form>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          <section className="rounded-2xl border border-[#e8dfd1] bg-white p-6">
            <p className="text-sm text-gray-500">Total products</p>
            <p className="mt-3 text-4xl font-light">{productCount ?? 0}</p>
          </section>

          <section className="rounded-2xl border border-[#e8dfd1] bg-white p-6">
            <p className="text-sm text-gray-500">Total categories</p>
            <p className="mt-3 text-4xl font-light">{categoryCount ?? 0}</p>
          </section>
        </div>

        <section className="mt-8 rounded-2xl border border-[#e8dfd1] bg-white p-6">
  <h2 className="text-xl font-medium">Catalogue management</h2>
  <p className="mt-2 text-sm text-gray-500">
    Manage your COSMEX products and categories.
  </p>

  <div className="mt-6 flex flex-wrap gap-4">
    <Link
      href="/admin/products"
      className="rounded-full border border-[#d8cbb8] px-6 py-3 text-sm transition hover:bg-[#f5f2ec]"
    >
      Manage Products
    </Link>

    <Link
      href="/admin/categories"
      className="rounded-full border border-[#d8cbb8] px-6 py-3 text-sm transition hover:bg-[#f5f2ec]"
    >
      Manage Categories
    </Link>

    <Link
      href="/"
      className="rounded-full border border-[#d8cbb8] px-6 py-3 text-sm transition hover:bg-[#f5f2ec]"
    >
      View website
    </Link>
  </div>
</section>
      </div>
    </main>
  );
}