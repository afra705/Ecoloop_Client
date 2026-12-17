"use client";

import React from "react";
import { authClient } from "@/lib/auth-client";
import { getRole } from "@/lib/roles";
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/app/components/ui/card";

export default function CustomerProfilePage() {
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
    <Card className="max-w-2xl">
      <CardHeader>
        <Badge>EcoLoop Account</Badge>
        <CardTitle className="mt-2 text-xl">Profile Information</CardTitle>
        <CardDescription>
          Your authenticated Better Auth account details.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <dl className="divide-y divide-[#064E3B]/10">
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
      </CardContent>
    </Card>
  );
}
