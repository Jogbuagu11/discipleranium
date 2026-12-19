import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";

import { Panel } from "@/components/game/ui";
import { useAuth } from "@/lib/auth";
import { createCheckout } from "@/lib/purchases";

export const Route = createFileRoute("/unlock")({
  head: () => ({
    meta: [
      { title: "Unlock Full Access — Discipleranium" },
      { name: "description", content: "Unlock every lesson for $11.99 — one-time purchase." },
      { property: "og:title", content: "Unlock Full Access — Discipleranium" },
      { property: "og:description", content: "Unlock every lesson for $11.99 — one-time purchase." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: UnlockPage,
});

function UnlockPage() {
  const { user } = useAuth();
  const [busy, setBusy] = useState(false);

  const handlePurchase = async () => {
    if (!user) {
      toast.error("Sign in first to purchase.");
      return;
    }
    setBusy(true);
    try {
      const url = await createCheckout(window.location.origin);
      window.location.href = url;
    } catch {
      toast.error("Something went wrong. Please try again.");
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-md space-y-5 py-8">
      <div className="text-center">
        <h1 className="text-4xl text-amber">Unlock Everything</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          One purchase. Every lesson. All future content included.
        </p>
      </div>

      <Panel className="space-y-4 text-center">
        <div className="text-5xl font-extrabold text-lime">$11.99</div>
        <p className="text-sm font-bold text-muted-foreground">One-time payment</p>

        <ul className="space-y-2 text-left text-sm font-bold">
          <li className="flex items-center gap-2">
            <span className="text-lime">&#10003;</span> All current lessons
          </li>
          <li className="flex items-center gap-2">
            <span className="text-lime">&#10003;</span> All future lessons — free
          </li>
          <li className="flex items-center gap-2">
            <span className="text-lime">&#10003;</span> Every stage, challenge, and artifact
          </li>
          <li className="flex items-center gap-2">
            <span className="text-lime">&#10003;</span> Cloud sync across devices
          </li>
        </ul>

        {user ? (
          <button
            onClick={handlePurchase}
            disabled={busy}
            className="pop pop-press w-full rounded-xl bg-lime px-4 py-3 text-sm font-extrabold text-ink disabled:opacity-50"
          >
            {busy ? "Redirecting to checkout..." : "Purchase — $11.99"}
          </button>
        ) : (
          <Link
            to="/login"
            className="pop pop-press inline-block w-full rounded-xl bg-lime px-4 py-3 text-center text-sm font-extrabold text-ink"
          >
            Sign in to purchase
          </Link>
        )}

        <p className="text-xs text-muted-foreground">
          Secure checkout powered by Stripe. No subscription — pay once, keep forever.
        </p>
      </Panel>

      <p className="text-center">
        <Link to="/" className="text-sm font-bold text-muted-foreground hover:text-foreground">
          Back to home
        </Link>
      </p>
    </div>
  );
}
