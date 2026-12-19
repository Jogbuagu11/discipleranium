import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Panel } from "@/components/game/ui";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/delete-account")({
  head: () => ({
    meta: [
      { title: "Delete Account — Discipleranium" },
      {
        name: "description",
        content: "How to delete your Discipleranium account and all associated data. Clear local data or request full deletion.",
      },
      { property: "og:title", content: "Delete Account — Discipleranium" },
      { property: "og:description", content: "Remove your data from Discipleranium." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DeleteAccountPage,
});

function DeleteAccountPage() {
  const { user, deleteAccount } = useAuth();
  const [busy, setBusy] = useState(false);
  const [confirm, setConfirm] = useState("");

  const handleDelete = async () => {
    if (confirm !== "DELETE") return;
    setBusy(true);
    const { error } = await deleteAccount("User requested via delete-account page");
    if (error) {
      toast.error(error);
    } else {
      toast.success("Account deletion requested. You have been signed out.");
    }
    setBusy(false);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div>
        <p className="text-xs font-extrabold uppercase tracking-widest text-cyan">
          Your data, your choice
        </p>
        <h1 className="mt-1 text-5xl">Delete Account</h1>
      </div>

      <Panel>
        <h2 className="text-3xl text-amber">What gets deleted</h2>
        <p className="mt-3 leading-relaxed">
          When you delete your data, the following is permanently removed:
        </p>
        <ul className="mt-3 list-inside list-disc space-y-2 leading-relaxed">
          <li>Your display name and avatar</li>
          <li>All lesson progress and XP</li>
          <li>Saved vocabulary words</li>
          <li>Journal reflections and written sentences</li>
          <li>Achievements and completed stages</li>
          <li>Reading, sound, and accessibility settings</li>
        </ul>
        <p className="mt-4 rounded-lg border-2 border-amber bg-amber/10 p-3 text-sm font-bold leading-relaxed">
          This action is irreversible. Once your data is deleted, it cannot be recovered. Make sure
          you want to start completely fresh before proceeding.
        </p>
      </Panel>

      <Panel>
        <h2 className="text-3xl text-lime">Local-only users (no account)</h2>
        <p className="mt-3 leading-relaxed">
          If you have been using Discipleranium without signing in, all your data lives in your
          browser's local storage. To delete it:
        </p>
        <ol className="mt-3 list-inside list-decimal space-y-2 leading-relaxed">
          <li>
            Go to{" "}
            <Link to="/settings" className="font-bold text-cyan underline">
              Settings
            </Link>{" "}
            and use the <strong>"Reset my demo progress"</strong> button. This clears your explorer
            profile, XP, lessons, words, and journal.
          </li>
          <li>
            Alternatively, clear your browser's site data for Discipleranium through your browser
            settings. This removes everything including your preferences.
          </li>
        </ol>
        <p className="mt-3 text-sm text-muted-foreground">
          Since local-only data never leaves your device, there is nothing for us to delete on our
          end.
        </p>
      </Panel>

      <Panel>
        <h2 className="text-3xl text-cyan">Signed-in users (with account)</h2>
        <p className="mt-3 leading-relaxed">
          If you created an account and your data is stored in our database, you can request full
          account deletion. This will:
        </p>
        <ul className="mt-3 list-inside list-disc space-y-2 leading-relaxed">
          <li>Delete your account and authentication credentials</li>
          <li>Remove all progress, words, reflections, and achievements from our database</li>
          <li>Clear your local browser data for Discipleranium</li>
        </ul>
        {user ? (
          <div className="mt-4 space-y-3 rounded-lg border-2 border-destructive/50 bg-destructive/10 p-4">
            <p className="text-sm font-bold">
              Signed in as <span className="text-cyan">{user.email}</span>
            </p>
            <p className="text-sm">
              Type <strong>DELETE</strong> below to confirm account deletion:
            </p>
            <input
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="Type DELETE"
              className="pop w-full rounded-lg bg-paper px-3 py-2 text-sm font-bold text-paper-foreground"
            />
            <button
              onClick={handleDelete}
              disabled={confirm !== "DELETE" || busy}
              className="pop rounded-lg bg-destructive px-4 py-2 text-sm font-extrabold text-destructive-foreground disabled:opacity-50"
            >
              {busy ? "Processing..." : "Delete my account permanently"}
            </button>
          </div>
        ) : (
          <>
            <p className="mt-3 leading-relaxed">
              To request account deletion, send an email to us from the email address associated with
              your account:
            </p>
            <a
              href="mailto:support@discipleranium.app?subject=Account%20Deletion%20Request"
              className="mt-3 inline-block font-bold text-cyan underline"
            >
              support@discipleranium.app
            </a>
            <p className="mt-3 text-sm text-muted-foreground">
              Include "Account Deletion Request" in the subject line. We will process your request and
              confirm deletion within 48 hours.
            </p>
          </>
        )}
      </Panel>

      <Panel>
        <h2 className="text-3xl text-amber">Parents and guardians</h2>
        <p className="mt-3 leading-relaxed">
          If you are a parent or guardian and want to delete your child's account or data, you can
          use the same process above. If your child used the app without an account, the data is
          stored only on the device they used — clearing the browser data on that device will remove
          everything.
        </p>
      </Panel>

      <Panel>
        <h2 className="text-3xl">Need help?</h2>
        <p className="mt-3 leading-relaxed">
          If you are having trouble deleting your data or have questions about what is stored, reach
          out and we will help:
        </p>
        <a
          href="mailto:support@discipleranium.app"
          className="mt-3 inline-block font-bold text-cyan underline"
        >
          support@discipleranium.app
        </a>
      </Panel>

      <div className="pb-4">
        <Link to="/settings" className="text-sm font-bold text-cyan underline">
          Back to Settings
        </Link>
      </div>
    </div>
  );
}
