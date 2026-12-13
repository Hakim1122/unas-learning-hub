# AI BELAJAR V2 — Implementation Status

Last updated: 2026-12-12

## Implemented on the development branch

- Import-first learning workflow: course, practice, and exam navigation remains hidden until at least one ZIP/PDF has been successfully processed.
- Direct PDF upload is supported in addition to ZIP archives; imported files are grouped into user-owned course spaces using archive/folder/file names.
- Course, practice, and exam views are built only from successfully extracted user documents; no bundled sample course bank is shown in the learning workflow.
- Editable weekly class schedule with add/edit/delete actions and local persistence.
- Typography uses a consistent system sans-serif stack across desktop and Android.

- Universal AI BELAJAR workspace identity and responsive chat UI.
- Local conversation history, create/select/delete conversation actions, prompt starters, and mobile history drawer.
- Chat no longer calls the old remote `/api/chat` endpoint.
- Local ZIP archive storage with IndexedDB.
- ZIP reader for stored and deflate entries, with path traversal/symlink/encryption checks and file-count, per-file, total-expanded-size, and compression-ratio limits.
- Text extraction for TXT, Markdown, CSV, JSON, XML, HTML, RTF, DOCX and PPTX.
- PDF.js-based text extraction with page numbers, plus bundled offline Tesseract OCR for scanned PDFs and image files (Indonesian + English).
- Extracted document library, reader, chunking, filename/section/page metadata, local keyword retrieval, source excerpts in chat, flashcards with reveal controls, scored fill-in-the-blank recall practice, timed document-based exams, progress analytics, and original ZIP export.
- Android display name changed to AI BELAJAR while retaining the existing application ID for app-update compatibility.
- GitHub Actions now builds an APK artifact from the V2 development branch and validates JavaScript syntax before building.

## Not complete / needs validation

- OCR is bundled, but accuracy and performance still need validation on real low-end and mid-range Android devices.
- PDF text extraction preserves page references but not full table/layout structure. ZIP64, nested archives, and encrypted archives are not supported.
- Generated study cards and fill-in-the-blank exercises are source-derived heuristics, not AI-reviewed teaching material.
- The obsolete remote OpenAI/FastAPI backend, API-key example, and iOS build workflow have been removed from this Android-first branch. Local AI model/runtime, bundled model weights, offline inference, model memory profiling, and APK-size validation remain for the user and assistant to decide together.
- GitHub Actions has successfully produced an Android APK artifact from an earlier V2 checkpoint; the latest changes are building in a newer workflow run. No real Android device test has yet been completed in this development session.
- Multi-user account separation and cloud synchronization are not implemented; data is private to the local app/browser storage.

## Next steps

1. Validate the new ZIP/PDF import-first workflow and schedule editor in CI and on Android.
2. Test ZIP and direct PDF extraction against representative user files, including scanned PDFs.
3. Improve PDF parsing and add offline OCR after selecting an appropriate engine and language pack.
4. Improve automatic course naming and document-based learning structure after user testing.
5. Work together on Local AI model/runtime selection and APK bundling.


## Current UX behavior

- A course is grouped by the first folder inside a ZIP when present; otherwise it uses the ZIP filename. A directly uploaded PDF uses its filename. Users can rename uploaded files before import to control the displayed course name.
- Flashcards, recall exercises, and timed document exams are heuristic/source-derived and remain clearly tied to the imported source; Local AI inference is not yet installed.
- The class schedule is manually maintained and stored locally on the device.
