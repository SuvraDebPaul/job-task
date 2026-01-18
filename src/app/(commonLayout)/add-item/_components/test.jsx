"use client";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import Container from "@/components/Container";

export default function AddItemPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState("");

  const onSubmit = async (data) => {
    setLoading(true);

    // 1. Upload image to imgbb
    let imageUrl = "";
    if (data.image && data.image[0]) {
      const imgbbKey = process.env.NEXT_PUBLIC_IMGBB_KEY;
      const uploadData = new FormData();
      uploadData.append("image", data.image[0]);
      const res = await fetch(
        `https://api.imgbb.com/1/upload?key=${imgbbKey}`,
        {
          method: "POST",
          body: uploadData,
        }
      );
      const result = await res.json();
      imageUrl = result.data.url;
    }

    // 2. Prepare item payload
    const item = {
      name: data.name,
      description: data.description,
      price: parseFloat(data.price),
      currency: data.currency,
      category: data.category,
      tags: data.tags.split(",").map((t) => t.trim()),
      stock: parseInt(data.stock),
      status: data.status,
      imageUrl,
    };

    // 3. Send to API
    const res = await fetch("/api/items", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(item),
    });

    if (res.ok) {
      setToast("Item created successfully!");
      reset();
    } else {
      setToast("Error creating item.");
    }
    setLoading(false);
    setTimeout(() => setToast(""), 3000);
  };

  return (
    <Container className="py-12">
      <h1 className="text-3xl font-bold mb-6">Add New Item</h1>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="card bg-base-100 shadow-md p-6 space-y-4"
      >
        {/* Name */}
        <div>
          <label className="block font-medium mb-1">Name</label>
          <input
            {...register("name", { required: "Name is required" })}
            className="input input-bordered w-full"
          />
          {errors.name && (
            <p className="text-red-500 text-sm">{errors.name.message}</p>
          )}
        </div>

        {/* Description */}
        <div>
          <label className="block font-medium mb-1">Description</label>
          <textarea
            {...register("description", {
              required: "Description is required",
            })}
            className="textarea textarea-bordered w-full"
            rows={3}
          />
          {errors.description && (
            <p className="text-red-500 text-sm">{errors.description.message}</p>
          )}
        </div>

        {/* Price + Currency */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-medium mb-1">Price</label>
            <input
              type="number"
              step="0.01"
              {...register("price", { required: "Price is required" })}
              className="input input-bordered w-full"
            />
            {errors.price && (
              <p className="text-red-500 text-sm">{errors.price.message}</p>
            )}
          </div>
          <div>
            <label className="block font-medium mb-1">Currency</label>
            <select
              {...register("currency")}
              className="select select-bordered w-full"
            >
              <option value="USD">USD</option>
              <option value="BDT">BDT</option>
              <option value="EUR">EUR</option>
            </select>
          </div>
        </div>

        {/* Category */}
        <div>
          <label className="block font-medium mb-1">Category</label>
          <input
            {...register("category")}
            className="input input-bordered w-full"
            placeholder="e.g. Furniture"
          />
        </div>

        {/* Tags */}
        <div>
          <label className="block font-medium mb-1">
            Tags (comma separated)
          </label>
          <input
            {...register("tags")}
            className="input input-bordered w-full"
            placeholder="lamp, rgb, smart"
          />
        </div>

        {/* Stock + Status */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-medium mb-1">Stock</label>
            <input
              type="number"
              {...register("stock", { valueAsNumber: true })}
              className="input input-bordered w-full"
              defaultValue={1}
            />
          </div>
          <div>
            <label className="block font-medium mb-1">Status</label>
            <select
              {...register("status")}
              className="select select-bordered w-full"
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="archived">Archived</option>
            </select>
          </div>
        </div>

        {/* Image Upload */}
        <div>
          <label className="block font-medium mb-1">Image</label>
          <input
            type="file"
            accept="image/*"
            {...register("image")}
            className="file-input file-input-bordered w-full"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="btn Light-cyanblue w-full"
          disabled={loading}
        >
          {loading ? "Uploading..." : "Add Item"}
        </button>
      </form>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 bg-green-600 text-white px-4 py-2 rounded shadow">
          {toast}
        </div>
      )}
    </Container>
  );
}
