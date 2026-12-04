import { cn } from "@/lib/utils";

/** Text input style shared by the brochure form and the enquiry form. */
export const input = (invalid: boolean) =>
  cn(
    "min-h-12 w-full border-2 bg-white px-3 text-base text-ink-900 outline-none transition placeholder:text-mist-400 focus:bg-aqua-50 focus:shadow-hard-sm",
    invalid ? "border-danger" : "border-ink-900",
  );
