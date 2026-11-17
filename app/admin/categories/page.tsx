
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

const emptyForm = {
  name: "",
  slug: "",
  image_url: "",
  is_active: true,
};

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState("");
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

  useEffect(() => {
    if (!selectedImage) return;

    const previewUrl = URL.createObjectURL(selectedImage);
    setImagePreview(previewUrl);

    return () => URL.revokeObjectURL(previewUrl);
  }, [selectedImage]);

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
    setSelectedImage(null);
    setImagePreview("");
  }

  function editCategory(category: Category) {
    setEditingId(category.id);
    setForm({
      name: category.name,
      slug: category.slug,
      image_url: category.image_url ?? "",
      is_active: category.is_active,
    });
    setSelectedImage(null);
    setImagePreview(category.image_url ?? "");
    setError("");
    setNotice("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleImageChange(file: File | null) {
    setError("");

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5 MB.");
      return;
    }

    setSelectedImage(file);
  }

  async function uploadCategoryImage(userId: string) {
    if (!selectedImage) return form.image_url.trim() || null;

    const extension = selectedImage.name.split(".").pop()?.toLowerCase() || "jpg";
    const filePath = `${userId}/categories/${crypto.randomUUID()}.${extension}`;

    const { error: uploadError } = await supabase.storage
      .from("product-image")
      .upload(filePath, selectedImage, {
        upsert: false,
        contentType: selectedImage.type,
      });

    if (uploadError) throw uploadError;

    const { data } = supabase.storage
      .from("product-image")
      .getPublicUrl(filePath);

    return data.publicUrl;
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

      if (!userData.user) {
        throw new Error("Please sign in again.");
      }

      const { data: role, error: roleError } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", userData.user.id)
        .maybeSingle();

      if (roleError || role?.role !== "admin") {
        throw new Error("Administrator access required.");
      }

      const imageUrl = await uploadCategoryImage(userData.user.id);

      const categoryData = {
        name,
        slug,
        image_url: imageUrl,
        is_active: form.is_active,
      };

      const result = editingId
        ? await supabase
            .from("categories")
            .update(categoryData)
            .eq("id", editingId)
        : await supabase
            .from("categories")
            .insert(categoryData);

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

    if (updateError) {
      setError(updateError.message);
    } else {
      setNotice(
        category.is_active
          ? "Category deactivated."
          : "Category activated."
      );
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
          <p
            role="alert"
            className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-700"
          >
            {error}
          </p>
        )}

        {notice && (
          <p
            role="status"
            className="mt-6 rounded-xl bg-green-50 p-4 text-sm text-green-800"
          >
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
                    ...(editingId
                      ? {}
                      : {
                          slug: name
                            .toLowerCase()
                            .trim()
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
                onChange={(e) =>
                  setForm({ ...form, slug: e.target.value })
                }
                className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3"
                placeholder="skin-care"
              />
            </label>

            {/* Category Image Upload */}
            <div className="md:col-span-2">
              <label className="block text-sm text-gray-700">
                Category Image
              </label>

              <div className="mt-2 flex flex-wrap items-center gap-5 rounded-2xl border border-dashed border-gray-300 p-5">
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Category preview"
                    className="h-32 w-32 rounded-xl border border-gray-200 object-cover"
                  />
                ) : (
                  <div className="flex h-32 w-32 items-center justify-center rounded-xl bg-[#f8f6f2] text-gray-400">
                    No image
                  </div>
                )}

                <div className="flex flex-col items-start gap-2">
                  <label className="cursor-pointer rounded-xl bg-[#171512] px-5 py-3 text-sm text-white transition hover:bg-[#33302b]">
                    Choose Image
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleImageChange(e.target.files?.[0] ?? null)
                      }
                    />
                  </label>

                  <p className="text-xs text-gray-500">
                    JPG, PNG or WebP. Maximum size: 5 MB.
                  </p>

                  {selectedImage && (
                    <p className="max-w-xs truncate text-xs text-gray-600">
                      Selected: {selectedImage.name}
                    </p>
                  )}

                  {imagePreview && (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedImage(null);
                        setImagePreview("");
                        setForm({ ...form, image_url: "" });
                      }}
                      className="text-xs text-red-600 underline"
                    >
                      Remove image
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          <label className="flex items-center gap-3 text-sm text-gray-700">
            <input
              type="checkbox"
              checked={form.is_active}
              onChange={(e) =>
                setForm({ ...form, is_active: e.target.checked })
              }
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
              {saving
                ? "Saving..."
                : editingId
                  ? "Save Changes"
                  : "Create Category"}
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

        {/* Existing Categories */}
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
                  <div className="flex items-center gap-4">
                    {category.image_url ? (
                      <img
                        src={category.image_url}
                        alt={category.name}
                        className="h-16 w-16 rounded-lg object-cover"
                      />
                    ) : (
                      <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-[#f8f6f2] text-xs text-gray-400">
                        No image
                      </div>
                    )}

                    <div>
                      <h3 className="font-medium">{category.name}</h3>
                      <p className="mt-1 text-sm text-gray-500">
                        {category.slug}
                      </p>
                      <span className="mt-2 inline-block text-xs text-gray-600">
                        {category.is_active ? "Active" : "Inactive"}
                      </span>
                    </div>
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
