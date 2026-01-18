// ./components/ItemPostForm.tsx
"use client";

import { uploadToImgbb } from "@/lib/utils";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { FiUpload, FiImage, FiLoader } from "react-icons/fi";

export default function ItemPostForm() {
  const { register, handleSubmit, reset, watch } = useForm();
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // success / error

  const imageFile = watch("image");

  const onSubmit = async (data) => {
    setLoading(true);
    setSubmitStatus(null);

    let imageUrl = "https://via.placeholder.com/800x800?text=No+Image";

    const file = data.image?.[0];

    if (file) {
      try {
        imageUrl = await uploadToImgbb(file);
      } catch (err) {
        console.error("Image upload failed", err);
        setSubmitStatus({ type: "error", msg: "Failed to upload image" });
        setLoading(false);
        return;
      }
    }

    const item = {
      name: data.name,
      description: data.description,
      price: parseFloat(data.price),
      currency: data.currency,
      category: data.category,
      tags: data.tags
        ? data.tags
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean)
        : [],
      stock: parseInt(data.stock) || 1,
      status: data.status,
      imageUrl,
      badge: data.badge || "",
      isNewest: !!data.isNewest,
    };

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_DOMAIN}/api/items`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(item),
      });

      if (res.ok) {
        setSubmitStatus({ type: "success", msg: "Item added successfully!" });
        reset();
        setPreview(null);
      } else {
        setSubmitStatus({ type: "error", msg: "Failed to create item" });
      }
    } catch (err) {
      setSubmitStatus({ type: "error", msg: "Network error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-base-100 border-base-200/70 overflow-hidden"
    >
      <div className="grid lg:grid-cols-2 gap-0 lg:gap-12">
        {/* ── LEFT: Image Upload Area ── */}
        <div className="bg-base-200/40 p-8 lg:p-12 flex flex-col items-center justify-center min-h-[420px] lg:min-h-[600px] relative">
          <div
            className={`
              w-full aspect-square max-w-md mx-auto rounded-2xl overflow-hidden border-2 border-dashed
              ${preview ? "border-primary/40 bg-base-100" : "border-base-300"}
              transition-all duration-300 relative group
            `}
          >
            {preview ? (
              <img
                src={preview}
                alt="Preview"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-base-content/50">
                <FiImage size={64} className="mb-4 opacity-60" />
                <p className="text-lg font-medium">Product Image</p>
                <p className="text-sm mt-1">
                  Click or drag to upload (max 10MB)
                </p>
              </div>
            )}

            {/* Overlay label when hovering */}
            <label
              htmlFor="image-upload"
              className={`
                absolute inset-0 flex items-center justify-center bg-black/40 text-white
                opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer
                ${preview ? "opacity-0 group-hover:opacity-70" : ""}
              `}
            >
              <div className="text-center">
                <FiUpload size={32} className="mx-auto mb-2" />
                <p className="font-medium">Change Image</p>
              </div>
            </label>
          </div>

          <input
            id="image-upload"
            type="file"
            accept="image/*"
            {...register("image")}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) setPreview(URL.createObjectURL(file));
            }}
            className="hidden"
          />

          {imageFile?.[0] && (
            <p className="mt-4 text-sm text-base-content/60">
              Selected: {imageFile[0].name}
            </p>
          )}
        </div>

        {/* ── RIGHT: Form Fields ── */}
        <div className="p-8 lg:p-12 space-y-7">
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-base-content/90">
              Product Name <span className="text-error">*</span>
            </label>
            <input
              {...register("name", { required: true })}
              className="input input-bordered w-full focus:input-primary focus:ring-2 focus:ring-primary/20"
              placeholder="e.g. Aurora Smart Lamp"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-base-content/90">
              Description
            </label>
            <textarea
              {...register("description")}
              rows={4}
              className="textarea textarea-bordered w-full focus:textarea-primary focus:ring-2 focus:ring-primary/20"
              placeholder="Key features, materials, dimensions..."
            />
          </div>

          <div className="grid grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-base-content/90">
                Price <span className="text-error">*</span>
              </label>
              <input
                type="number"
                step="0.01"
                {...register("price", { required: true })}
                className="input input-bordered w-full focus:input-primary"
                placeholder="0.00"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-base-content/90">
                Currency
              </label>
              <select
                {...register("currency")}
                className="select select-bordered w-full focus:select-primary"
                defaultValue="BDT"
              >
                <option value="BDT">BDT</option>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-base-content/90">
                Stock Quantity
              </label>
              <input
                type="number"
                {...register("stock")}
                className="input input-bordered w-full focus:input-primary"
                defaultValue={10}
                min={0}
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-base-content/90">
                Status
              </label>
              <select
                {...register("status")}
                className="select select-bordered w-full focus:select-primary"
                defaultValue="active"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="archived">Archived</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-base-content/90">
              Category
            </label>
            <input
              {...register("category")}
              className="input input-bordered w-full focus:input-primary"
              placeholder="Furniture, Electronics, Decor..."
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-base-content/90">
              Tags (comma separated)
            </label>
            <input
              {...register("tags")}
              className="input input-bordered w-full focus:input-primary"
              placeholder="modern, smart-home, rgb, led"
            />
          </div>

          <div className="grid grid-cols-2 gap-6 pt-3">
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-base-content/90">
                Badge
              </label>
              <select
                {...register("badge")}
                className="select select-bordered w-full focus:select-primary"
              >
                <option value="">None</option>
                <option value="new">New Arrival</option>
                <option value="sale">On Sale</option>
              </select>
            </div>

            <div className="flex items-end pb-3">
              <label className="label cursor-pointer gap-3">
                <input
                  type="checkbox"
                  {...register("isNewest")}
                  className="checkbox checkbox-primary"
                />
                <span className="label-text font-medium">Mark as Newest</span>
              </label>
            </div>
          </div>

          {/* Submit area */}
          <div className="pt-6">
            {submitStatus && (
              <div
                className={`alert ${
                  submitStatus.type === "success"
                    ? "alert-success"
                    : "alert-error"
                } mb-4`}
              >
                <span>{submitStatus.msg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className={`
                btn btn-primary w-full h-14 text-base font-semibold
                ${loading ? "opacity-80 cursor-wait" : ""}
              `}
            >
              {loading ? (
                <>
                  <FiLoader className="animate-spin mr-2" />
                  Publishing...
                </>
              ) : (
                "Publish Product"
              )}
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
