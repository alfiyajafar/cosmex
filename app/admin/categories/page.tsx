"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

type Category = {
  id: string;
  name: string;
  slug: string;
  image_url: string | null;
  is_active: boolean;
};

const emptyForm = { name: "", slug: "", image_url: "", is_active: true };

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const supabase = createClient();

  async function loadCategories() {
    setLoading(true);
    setError("");

    const { data: userData } = await supabase.auth.getUser();

    if (!userData.user) {
      window.location.href = "/admin/login";
      return;
    }

    const { data: role, error: roleError } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", userData.user.id)
      .maybeSingle();

    if (roleError || role?.role !== "admin") {
      await supabase.auth.signOut();
      window.location.href = "/admin/login";
      return;
    }

    const { data, error: queryError } = await supabase
      .from("categories")
      .select("*")
      .order("name");

    if (queryError) setError(queryError.message);
    else setCategories((data ?? []) as Category[]);

    setLoading(false);
  }

  useEffect(() => {
    void loadCategories();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
  }

  function editCategory(category: Category) {
    setEditingId(category.id);
    setForm({
      name: category.name,
      slug: category.slug,
      image_url: category.image_url ?? "",
      is_active: category.is_active,
    });
    setError("");
    setNotice("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function saveCategory(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setNotice("");

    const name = form.name.trim();
    const slug = form.slug.trim().toLowerCase();

    if (!name || !slug) {
      setError("Category name and slug are required.");
      return;
    }

    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      setError("Use lowercase letters, numbers, and hyphens in the slug.");
      return;
    }

    setSaving(true);

    try {
      const { data: userData } = await supabase.auth.getUser();

      if (!userData.user) throw new Error("Please sign in again.");

      const { data: role, error: roleError } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", userData.user.id)
        .maybeSingle();

      if (roleError || role?.role !== "admin") {
        throw new Error("Administrator access required.");
      }

      const categoryData = {
        name,
        slug,
        image_url: form.image_url.trim() || null,
        is_active: form.is_active,
      };

      const result = editingId
        ? await supabase
            .from("categories")
            .update(categoryData)
            .eq("id", editingId)
        : await supabase.from("categories").insert(categoryData);

      if (result.error) throw result.error;

      setNotice(editingId ? "Category updated." : "Category created.");
      resetForm();
      await loadCategories();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to save category."
      );
    } finally {
      setSaving(false);
    }
  }

  async function toggleCategory(category: Category) {
    setError("");
    setNotice("");

    const { error: updateError } = await supabase
      .from("categories")
      .update({ is_active: !category.is_active })
      .eq("id", category.id);

    if (updateError) setError(updateError.message);
    else {
      setNotice(category.is_active ? "Category deactivated." : "Category activated.");
      await loadCategories();
    }
  }

  async function deleteCategory(category: Category) {
    if (
      !window.confirm(
        `Delete "${category.name}"? Products assigned to it will become uncategorized.`
      )
    ) return;

    setError("");
    setNotice("");

    const { error: deleteError } = await supabase
      .from("categories")
      .delete()
      .eq("id", category.id);

    if (deleteError) {
      setError(deleteError.message);
      return;
    }

    if (editingId === category.id) resetForm();

    setNotice("Category deleted.");
    await loadCategories();
  }

  return (
    <main className="min-h-screen bg-[#f8f6f2] px-5 py-8 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Link href="/admin" className="text-sm text-[#98702f] underline">
          ← Back to dashboard
        </Link>

        <p className="mt-5 text-xs uppercase tracking-[0.35em] text-[#b58a3c]">
          COSMEX
        </p>
        <h1 className="mt-3 text-4xl font-light text-[#171512]">
          Category Management
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Create and manage your real product categories.
        </p>

        {error && (
          <p role="alert" className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-700">
            {error}
          </p>
        )}
        {notice && (
          <p role="status" className="mt-6 rounded-xl bg-green-50 p-4 text-sm text-green-800">
            {notice}
          </p>
        )}

        <form
          onSubmit={saveCategory}
          className="mt-8 space-y-5 rounded-3xl border border-[#e8dfd1] bg-white p-6 md:p-8"
        >
          <h2 className="text-2xl font-light">
            {editingId ? "Edit Category" : "Add Category"}
          </h2>

          <div className="grid gap-5 md:grid-cols-2">
            <label className="text-sm text-gray-700">
              Category name *
              <input
                required
                maxLength={100}
                value={form.name}
                onChange={(e) => {
                  const name = e.target.value;
                  setForm((current) => ({
                    ...current,
                    name,
                    ...(editingId ? {} : {
                      slug: name.toLowerCase().trim()
                        .replace(/[^a-z0-9]+/g, "-")
                        .replace(/^-|-$/g, ""),
                    }),
                  }));
                }}
                className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3"
                placeholder="Skin Care"
              />
            </label>

            <label className="text-sm text-gray-700">
              URL slug *
              <input
                required
                maxLength={120}
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3"
                placeholder="skin-care"
              />
            </label>

            <label className="text-sm text-gray-700 md:col-span-2">
              Image URL (optional)
              <input
                type="url"
                value={form.image_url}
                onChange={(e) => setForm({ ...form, image_url: e.target.value })}
                className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3"
                placeholder="/categories/skin-care-1.jpg"
              />
              <span className="mt-1 block text-xs text-gray-500">
                You can use an existing public image path or URL.
              </span>
            </label>
          </div>

          <label className="flex items-center gap-3 text-sm text-gray-700">
            <input
              type="checkbox"
              checked={form.is_active}
              onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
              className="h-4 w-4"
            />
            Show category on the public website
          </label>

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-[#171512] px-6 py-3 text-white disabled:opacity-60"
            >
              {saving ? "Saving..." : editingId ? "Save Changes" : "Create Category"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="rounded-xl border border-gray-300 px-6 py-3"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        <section className="mt-10">
          <h2 className="text-2xl font-light">
            Categories ({categories.length})
          </h2>

          {loading ? (
            <p className="mt-5 text-gray-500">Loading categories...</p>
          ) : categories.length === 0 ? (
            <p className="mt-5 rounded-2xl border border-[#e8dfd1] bg-white p-6 text-gray-500">
              No categories yet. Add your real categories above.
            </p>
          ) : (
            <div className="mt-5 space-y-3">
              {categories.map((category) => (
                <article
                  key={category.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#e8dfd1] bg-white p-5"
                >
                  <div>
                    <h3 className="font-medium">{category.name}</h3>
                    <p className="mt-1 text-sm text-gray-500">{category.slug}</p>
                    <span className="mt-2 inline-block text-xs text-gray-600">
                      {category.is_active ? "Active" : "Inactive"}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => editCategory(category)}
                      className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => void toggleCategory(category)}
                      className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
                    >
                      {category.is_active ? "Deactivate" : "Activate"}
                    </button>
                    <button
                      type="button"
                      onClick={() => void deleteCategory(category)}
                      className="rounded-lg border border-red-200 px-3 py-2 text-sm text-red-700"
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}