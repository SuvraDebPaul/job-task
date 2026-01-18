import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// uploadToImgbb
export async function uploadToImgbb(
  file,
  apiKey = process.env.NEXT_PUBLIC_IMGBB_KEY
) {
  if (!file) {
    throw new Error("No file provided");
  }

  if (!apiKey) {
    throw new Error("ImgBB API key is missing");
  }

  const formData = new FormData();
  formData.append("image", file);

  try {
    const response = await fetch(
      `https://api.imgbb.com/1/upload?key=${apiKey}`,
      {
        method: "POST",
        body: formData,
      }
    );

    if (!response.ok) {
      throw new Error(
        `Upload failed: ${response.status} ${response.statusText}`
      );
    }

    const result = await response.json();

    if (!result.success || !result.data?.url) {
      throw new Error(result.error?.message || "Failed to Upload The Image");
    }

    return result.data.url;
  } catch (err) {
    console.error("Image upload error:", err);
    throw err instanceof Error ? err : new Error("Image upload failed");
  }
}
