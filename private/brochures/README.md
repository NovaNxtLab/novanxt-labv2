# Course brochures

One PDF per course, 11 in all. Each is named after the course's URL slug, for example `python-with-ai.pdf`.
They are **not** public and can't be downloaded from the site. When a visitor fills in the brochure form
(full name, email and mobile), the course's PDF is **emailed** to them and the lead is saved to the Google Sheet
(see `docs/leads-google-sheet.md`). The wiring is in `src/lib/brochures.ts`.

**No prices anywhere.** Brochures show "Fees & batches: Ask us" and the phone number. Fees are only shared
when someone calls, sends a WhatsApp message or visits.

## What's in each PDF

- **Page 1:** the one-page course brochure, exported from `source/NN-<slug>.docx` (NN = the course number
  printed on the brochure, in the site's course order).
- **Pages 2 and on:** the detailed syllabus, where one exists. This is part of 4 of the 11 PDFs:

  | PDF | Pages |
  |---|---|
  | `generative-ai.pdf` | 1 brochure + 9 syllabus |
  | `python-with-ai.pdf` | 1 brochure + 9 syllabus |
  | `full-stack-web-development.pdf` | 1 brochure + 11 Python track + 11 JavaScript / TypeScript track |
  | `advanced-excel-with-ai.pdf` | 1 brochure + 6 syllabus |

  The detailed syllabi have no Word source. Their pages live only inside these PDFs.

## Updating a brochure

1. Edit `source/NN-<slug>.docx` in Word.
2. Use File → Save As → PDF to save page 1.
3. If the course has a detailed syllabus, replace page 1 of the existing `<slug>.pdf` with the new page and
   keep the syllabus pages that follow. Otherwise, the new PDF replaces `<slug>.pdf` as it is.
4. If the page count changes, update `pages` in `src/lib/brochures.ts`.

If a course's PDF is missing, the lead is still saved (marked `missing PDF` in the sheet), and the email
tells the visitor the team will send it.

Do **not** put brochures in `public/`: anyone can download files from there without filling in the form.
