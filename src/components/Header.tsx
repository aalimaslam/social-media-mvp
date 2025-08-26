"use client";

import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import Link from "next/link";

export function Header() {
  return (
    <header className="flex items-center justify-between p-4 border-b">
      <div className="flex items-center gap-4">
        <Link href="/">My App</Link>
        <SignedIn>
          <Link href="/generate-post" className="text-sm font-medium text-gray-700 hover:text-gray-900">Generate Post</Link>
          <Link href="/schedule" className="text-sm font-medium text-gray-700 hover:text-gray-900">Schedule</Link>
        </SignedIn>
      </div>
      <div>
        <SignedIn>
          <UserButton />
        </SignedIn>
        <SignedOut>
          <Link href="/sign-in">Sign In</Link>
        </SignedOut>
      </div>
    </header>
  );
}
