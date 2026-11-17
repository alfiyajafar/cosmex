
"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

type Category = {
  id: string;
  name: string;
};

type Product = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number | null;
  stock: number;
  image_url: string | null;
  category_id: string | null;
  is_active: boolean;
};

const emptyForm = {
  name: "",
  slug: "",
  description: "",
  price: "",
  stock: "0",
  category_id: "",
  is_active: false,
};

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [image, setImage] = useState<File | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [existingImage, setExistingImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const supabase = createClient();

  async function loadData() {
    setLoading(true);
    setError("");

    const { data: userData, error: userError } =
      await supabase.auth.getUser();

    if (userError || !userData.user) {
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

    const [productResult, categoryResult] = await Promise.all([
      supabase
        .from("products")
        .select("*")
        .order("created_at", { ascending: false }),
      supabase
        .from("categories")
        .select("id, name")
        .order("name"),
    ]);

    if (productResult.error || categoryResult.error) {
      setError(
        productResult.error?.message ??
          categoryResult.error?.message ??
          "Unable to load catalogue."
      );
    } else {
      setProducts((productResult.data ?? []) as Product[]);
      setCategories(categoryResult.data ?? []);
    }

    setLoading(false);
  }

  useEffect(() => {
    void loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function updateField(
    field: keyof typeof emptyForm,
    value: string | boolean
  ) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function startEditing(product: Product) {
    setEditingId(product.id);
    setExistingImage(product.image_url);
    setImage(null);
    setForm({
      name: product.name,
      slug: product.slug,
      description: product.description ?? "",
      price: product.price == null ? "" : String(product.price),
      stock: String(product.stock),
      category_id: product.category_id ?? "",
      is_active: product.is_active,
    });
    setError("");
    setNotice("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetForm() {
    setForm(emptyForm);
    setImage(null);
    setEditingId(null);
    setExistingImage(null);
    setError("");
  }

  async function saveProduct(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setNotice("");

    const name = form.name.trim();
    const slug = form.slug.trim().toLowerCase();
    const price = Number(form.price);
    const stock = Number(form.stock);

    if (!name || !slug) {
      setError("Product name and slug are required.");
      return;
    }

    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      setError("Use a slug with lowercase letters, numbers, and hyphens.");
      return;
    }

    if (
      form.price.trim() === "" ||
      !Number.isFinite(price) ||
      price < 0
    ) {
      setError("Enter a valid non-negative price in AED.");
      return;
    }

    if (
      form.stock.trim() === "" ||
      !Number.isInteger(stock) ||
      stock < 0
    ) {
      setError("Stock must be a non-negative whole number.");
      return;
    }

    if (image && !image.type.startsWith("image/")) {
      setError("Choose an image file.");
      return;
    }

    if (image && image.size > 5 * 1024 * 1024) {
      setError("The image must be smaller than 5 MB.");
      return;
    }

    setSaving(true);

    try {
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
        throw new Error("Administrator access required.");
      }

      let imageUrl = existingImage;

      if (image) {
        const extension =
          image.name.split(".").pop()?.toLowerCase() || "jpg";
        const path = `${userData.user.id}/${crypto.randomUUID()}.${extension}`;

        const { data: upload, error: uploadError } = await supabase.storage
          .from("product-image")
          .upload(path, image, { upsert: false });

        if (uploadError) throw uploadError;

        const { data: publicUrl } = supabase.storage
          .from("product-image")
          .getPublicUrl(upload.path);

        imageUrl = publicUrl.publicUrl;
      }

      const productData = {
        name,
        slug,
        description: form.description.trim() || null,
        price,
        stock,
        category_id: form.category_id || null,
        image_url: imageUrl,
        is_active: form.is_active,
      };

      const result = editingId
        ? await supabase
            .from("products")
            .update(productData)
            .eq("id", editingId)
        : await supabase.from("products").insert(productData);

      if (result.error) throw result.error;

      setNotice(editingId ? "Product updated." : "Product created.");
      resetForm();
      await loadData();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to save product."
      );
    } finally {
      setSaving(false);
    }
  }

  async function togglePublished(product: Product) {
    setError("");
    setNotice("");

    const { error: updateError } = await supabase
      .from("products")
      .update({ is_active: !product.is_active })
      .eq("id", product.id);

    if (updateError) {
      setError(updateError.message);
      return;
    }

    setNotice(
      product.is_active ? "Product unpublished." : "Product published."
    );
    await loadData();
  }

  async function deleteProduct(product: Product) {
    if (!window.confirm(`Delete "${product.name}" permanently?`)) return;

    setError("");
    setNotice("");

    const { error: deleteError } = await supabase
      .from("products")
      .delete()
      .eq("id", product.id);

    if (deleteError) {
      setError(deleteError.message);
      return;
    }

    if (editingId === product.id) resetForm();

    setNotice("Product deleted.");
    await loadData();
  }

  return (
    <main className="min-h-screen bg-[#f8f6f2] px-5 py-8 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/admin"
          className="text-sm text-[#98702f] underline"
        >
          ← Back to dashboard
        </Link>

        <div className="mt-5">
          <p className="text-xs uppercase tracking-[0.35em] text-[#b58a3c]">
            COSMEX
          </p>
          <h1 className="mt-3 text-4xl font-light text-[#171512]">
            Product Management
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Add, edit, publish and manage your product catalogue.
          </p>
        </div>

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
          onSubmit={saveProduct}
          className="mt-8 space-y-5 rounded-3xl border border-[#e8dfd1] bg-white p-6 md:p-8"
        >
          <h2 className="text-2xl font-light">
            {editingId ? "Edit Product" : "Add New Product"}
          </h2>

          <div className="grid gap-5 md:grid-cols-2">
            <label className="text-sm text-gray-700">
              Product name *
              <input
                required
                maxLength={150}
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
              />
            </label>

            <label className="text-sm text-gray-700">
              URL slug *
              <input
                required
                maxLength={180}
                value={form.slug}
                onChange={(e) => updateField("slug", e.target.value)}
                className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3"
                placeholder="premium-hair-oil"
              />
            </label>

            <label className="text-sm text-gray-700">
              Price (AED) *
              <input
                required
                type="number"
                min="0"
                step="0.01"
                value={form.price}
                onChange={(e) => updateField("price", e.target.value)}
                className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3"
              />
              <span className="mt-1 block text-xs text-gray-500">
                All product prices are entered in AED (د.إ).
              </span>
            </label>

            <label className="text-sm text-gray-700">
              Stock quantity *
              <input
                required
                type="number"
                min="0"
                step="1"
                value={form.stock}
                onChange={(e) => updateField("stock", e.target.value)}
                className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3"
              />
            </label>

            <label className="text-sm text-gray-700">
              Category
              <select
                value={form.category_id}
                onChange={(e) => updateField("category_id", e.target.value)}
                className="mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3"
              >
                <option value="">No category</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
              {categories.length === 0 && (
                <span className="mt-1 block text-xs text-amber-700">
                  Add categories before assigning products.
                </span>
              )}
            </label>

            <label className="text-sm text-gray-700">
              Product image
              <input
                type="file"
                accept="image/*"
                aria-label="Choose product image from this device"
                onChange={(e) => setImage(e.target.files?.[0] ?? null)}
                className="mt-2 block w-full cursor-pointer text-sm text-gray-700 file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-[#171512] file:px-4 file:py-2.5 file:text-sm file:text-white hover:file:bg-[#302d28]"
              />
              <span className="mt-1 block text-xs text-gray-500">
                Choose an image from your device. Optional; maximum 5 MB.
              </span>
            </label>
          </div>

          {existingImage && !image && (
            <div>
              <p className="mb-2 text-sm text-gray-600">Current image</p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={existingImage}
                alt="Current product"
                className="h-28 w-28 rounded-xl border object-contain"
              />
            </div>
          )}

          {image && (
            <p className="text-sm text-gray-600">
              Selected image: {image.name}
            </p>
          )}

          <label className="block text-sm text-gray-700">
            Description
            <textarea
              rows={4}
              maxLength={5000}
              value={form.description}
              onChange={(e) => updateField("description", e.target.value)}
              className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3"
              placeholder="Describe the product..."
            />
          </label>

          <label className="flex items-center gap-3 text-sm text-gray-700">
            <input
              type="checkbox"
              checked={form.is_active}
              onChange={(e) => updateField("is_active", e.target.checked)}
              className="h-4 w-4"
            />
            Publish product on the public catalogue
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
                  : "Create Product"}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="rounded-xl border border-gray-300 px-6 py-3"
              >
                Cancel Edit
              </button>
            )}
          </div>
        </form>

        <section className="mt-10">
          <h2 className="text-2xl font-light text-[#171512]">
            Existing Products ({products.length})
          </h2>

          {loading ? (
            <p className="mt-5 text-gray-500">Loading products...</p>
          ) : products.length === 0 ? (
            <p className="mt-5 rounded-2xl border border-[#e8dfd1] bg-white p-6 text-gray-500">
              No products yet. Add your first real product above.
            </p>
          ) : (
            <div className="mt-5 space-y-4">
              {products.map((product) => (
                <article
                  key={product.id}
                  className="flex flex-col gap-4 rounded-2xl border border-[#e8dfd1] bg-white p-4 sm:flex-row sm:items-center"
                >
                  {product.image_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="h-24 w-24 rounded-xl border object-contain"
                    />
                  ) : (
                    <div className="flex h-24 w-24 items-center justify-center rounded-xl bg-[#f8f6f2] text-xs text-gray-500">
                      No image
                    </div>
                  )}

                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg font-medium">{product.name}</h3>
                    <p className="mt-1 break-all text-xs text-gray-500">
                      {product.slug}
                    </p>
                    <p className="mt-2 text-sm text-gray-600">
                      Price:{" "}
                      {product.price !== null
                        ? `AED ${Number(product.price).toFixed(2)}`
                        : "Not set"}{" "}
                      · Stock: {product.stock}
                    </p>
                    <span
                      className={`mt-2 inline-block rounded-full px-3 py-1 text-xs ${
                        product.is_active
                          ? "bg-green-50 text-green-800"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {product.is_active ? "Published" : "Draft"}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => startEditing(product)}
                      className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => void togglePublished(product)}
                      className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
                    >
                      {product.is_active ? "Unpublish" : "Publish"}
                    </button>

                    <button
                      type="button"
                      onClick={() => void deleteProduct(product)}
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
