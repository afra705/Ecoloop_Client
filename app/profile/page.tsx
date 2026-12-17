"use client";

import React from "react";
import Navbar from "@/app/home/Navbar";
import { RoleGuard } from "@/app/components/auth/RoleGuard";
import { authClient } from "@/lib/auth-client";
import { getRole } from "@/lib/roles";

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-[#ECFDF5] text-[#064E3B]">
      <Navbar />
      <RoleGuard>
        <ProfileCard />
      </RoleGuard>
    </div>
  );
}

function ProfileCard() {
  const { data: session } = authClient.useSession();
  const user = session?.user;

  if (!user) {
    return null;
  }

  const phone = (user as { phone?: string | null }).phone;
  const role = getRole(user);
  const expiresAt = new Date(session.session.expiresAt).toLocaleString();

  const details = [
    { label: "Full Name", value: user.name },
    { label: "Email", value: user.email },
    { label: "Phone Number", value: phone || "Not provided" },
    { label: "Role", value: role },
    { label: "Session Expires", value: expiresAt },
  ];

  return (
    <main className="mx-auto min-h-[calc(100vh-4.5rem)] max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <section className="max-w-2xl rounded-3xl border border-[#064E3B]/10 bg-white p-6 shadow-xl shadow-[#064E3B]/10 sm:p-10">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#ECFDF5] px-3 py-1 text-xs font-semibold text-[#047857] uppercase ring-1 ring-[#047857]/20">
          EcoLoop Profile
        </span>
        <h1 className="mt-4 text-2xl font-bold tracking-tight text-[#064E3B] sm:text-3xl">
          Your Account
        </h1>

        <dl className="mt-6 divide-y divide-[#064E3B]/10">
          {details.map((item) => (
            <div
              key={item.label}
              className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <dt className="text-sm font-medium text-[#065F46]/75">
                {item.label}
              </dt>
              <dd className="text-sm font-semibold text-[#064E3B] capitalize">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </main>
  );
}
