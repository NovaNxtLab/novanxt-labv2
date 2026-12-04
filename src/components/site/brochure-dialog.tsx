"use client";

// "Get the brochure" button. The form popup it opens (brochure-form.tsx, ~40 KB with the server action and icons)
// is loaded only when needed: fetching starts on hover / focus / touch, so it's usually ready by the time of the tap.
// Keeping it out of the first download cuts script work on every page (the button is in the hero and the mobile bar).
import dynamic from "next/dynamic";
import { useState, type ReactNode } from "react";
import { IconFileText } from "@tabler/icons-react";
import type { Course } from "@/lib/brand";

const loadForm = () => import("@/components/site/brochure-form");
const BrochureDialog = dynamic(() => loadForm().then((m) => m.BrochureDialog), { ssr: false });

export function BrochureButton({ course, className, children }: { course?: Course; className?: string; children?: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        onPointerEnter={loadForm}
        onFocus={loadForm}
        onTouchStart={loadForm}
        className={className}
        aria-haspopup="dialog"
        data-track="Brochure opened"
      >
        {children ?? (
          <>
            <IconFileText className="size-5" aria-hidden />
            Get the brochure
          </>
        )}
      </button>
      {open && <BrochureDialog course={course} onClose={() => setOpen(false)} />}
    </>
  );
}
