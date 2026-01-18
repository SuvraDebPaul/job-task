"use client";

import { useSession } from "next-auth/react";
import { useState } from "react";
import Container from "@/components/Container";
import { FiEdit2, FiUser, FiMail, FiMapPin, FiPhone } from "react-icons/fi";

export default function ProfilePage() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <Container className="py-20 text-center">
        <span className="loading loading-ring loading-lg text-primary"></span>
      </Container>
    );
  }

  if (!session?.user) {
    return (
      <Container className="py-20 text-center">
        <h2 className="text-3xl font-bold mb-6 text-base-content">
          Not Logged In
        </h2>
        <a href="/login" className="btn btn-primary px-10">
          Sign In
        </a>
      </Container>
    );
  }

  const user = session.user;

  return (
    <div className="min-h-screen bg-base-200/30 py-12 md:py-16">
      <Container className="max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-base-content">
            My Profile
          </h1>
          <p className="mt-3 text-lg text-base-content/70">
            Manage your personal information and account settings
          </p>
        </div>

        {/* Profile Card */}
        <div className="card bg-base-100 shadow-xl rounded-2xl border border-base-200 overflow-hidden max-w-3xl mx-auto">
          {/* Cover / Header area (optional subtle gradient) */}
          <div className="h-32 md:h-40 bg-gradient-to-r from-primary/10 to-base-200 relative">
            {/* Edit overlay on avatar */}
            <div className="absolute -bottom-16 left-1/2 -translate-x-1/2">
              <div className="relative group">
                <div className="avatar">
                  <div className="w-32 h-32 rounded-full ring ring-primary ring-offset-4 ring-offset-base-100 shadow-2xl">
                    <img
                      src={
                        user.image ||
                        "https://ui-avatars.com/api/?name=" +
                          encodeURIComponent(user.name || "User")
                      }
                      alt={user.name || "Profile"}
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Edit button overlay on avatar */}
                <label
                  htmlFor="edit-profile-modal"
                  className="absolute bottom-2 right-2 btn btn-circle btn-sm bg-primary text-white opacity-0 group-hover:opacity-100 transition-opacity shadow-md cursor-pointer"
                >
                  <FiEdit2 size={16} />
                </label>
              </div>
            </div>
          </div>

          {/* Main content */}
          <div className="card-body pt-20 px-8 pb-10 text-center md:text-left">
            <h2 className="text-3xl font-bold text-base-content">
              {user.name || "User"}
            </h2>
            <div className="badge badge-outline badge-primary mt-2 px-4 py-3 text-sm font-medium">
              {user.role || "Member"}
            </div>

            <div className="mt-10 space-y-6">
              <InfoRow icon={<FiMail />} label="Email" value={user.email} />
              <InfoRow
                icon={<FiUser />}
                label="Account Status"
                value="Active"
                color="text-success"
              />
              {user.address && (
                <InfoRow
                  icon={<FiMapPin />}
                  label="Address"
                  value={`${user.address.street || ""}, ${
                    user.address.city || ""
                  }`}
                />
              )}
              {user.phone && (
                <InfoRow icon={<FiPhone />} label="Phone" value={user.phone} />
              )}
            </div>

            {/* Actions */}
            <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
              <label
                htmlFor="edit-profile-modal"
                className="btn btn-primary btn-lg px-10"
              >
                Edit Profile
              </label>
              {/* <button className="btn btn-outline btn-lg">Change Password</button> */}
            </div>
          </div>
        </div>

        {/* ── Edit Profile Modal ── */}
        <input
          type="checkbox"
          id="edit-profile-modal"
          className="modal-toggle"
        />
        <label htmlFor="edit-profile-modal" className="modal cursor-pointer">
          <label className="modal-box relative max-w-lg rounded-2xl" htmlFor="">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <FiEdit2 className="text-primary" /> Edit Profile
            </h3>

            <form className="space-y-6">
              {/* Name */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Full Name</span>
                </label>
                <input
                  type="text"
                  defaultValue={user.name || ""}
                  className="input input-bordered w-full focus:input-primary"
                  placeholder="Your full name"
                />
              </div>

              {/* Email (read-only) */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Email</span>
                </label>
                <input
                  type="email"
                  value={user.email || ""}
                  readOnly
                  className="input input-bordered w-full bg-base-200 cursor-not-allowed"
                />
              </div>

              {/* Optional fields - add more if your backend supports */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Phone Number</span>
                </label>
                <input
                  type="tel"
                  defaultValue={user.phone || ""}
                  className="input input-bordered w-full focus:input-primary"
                  placeholder="+880 1234-567890"
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Address</span>
                </label>
                <textarea
                  defaultValue={
                    user.address
                      ? `${user.address.street || ""}\n${
                          user.address.city || ""
                        }`
                      : ""
                  }
                  className="textarea textarea-bordered w-full focus:textarea-primary"
                  placeholder="Street, City, Country..."
                  rows={2}
                />
              </div>

              {/* Actions */}
              <div className="modal-action mt-8 flex justify-end gap-4">
                <label htmlFor="edit-profile-modal" className="btn btn-outline">
                  Cancel
                </label>
                <button type="submit" className="btn btn-primary px-8">
                  Save Changes
                </button>
              </div>
            </form>

            {/* Close button */}
            <label
              htmlFor="edit-profile-modal"
              className="btn btn-sm btn-circle absolute right-4 top-4"
            >
              ✕
            </label>
          </label>
        </label>
      </Container>
    </div>
  );
}

// Reusable Info Row component
function InfoRow({ icon, label, value, color = "text-base-content/80" }) {
  return (
    <div className="flex items-center gap-4 py-3 border-b border-base-200 last:border-0">
      <div className="text-primary text-xl">{icon}</div>
      <div className="flex-1">
        <span className="font-medium block text-base-content/90">{label}</span>
        <span className={`block mt-0.5 ${color}`}>{value}</span>
      </div>
    </div>
  );
}
