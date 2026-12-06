"use client";

import { signOut } from "next-auth/react";

export function SignOutButton() {
  return (
    <button className="admin-signout-btn" onClick={() => signOut({ callbackUrl: "/admin/login" })}>
      Sign out
    </button>
  );
}
