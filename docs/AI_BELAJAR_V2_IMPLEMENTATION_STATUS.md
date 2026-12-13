# AI BELAJAR V2 — Implementation Status

Last updated: 2026-12-12

## Implemented on this branch

- Rebranded the application shell as AI BELAJAR and shifted the dashboard copy toward a personal, universal learning workspace.
- Replaced the previous remote `/api/chat` placeholder with a ChatGPT-style conversation workspace.
- Added local conversation history, create/select/delete conversation actions, prompt starters, and mobile history access.
- Conversation data is stored in browser local storage under a versioned AI BELAJAR key.
- Added a personal materials page with ZIP selection and drag-and-drop.
- ZIP archives are checked for extension, basic ZIP signature, and a 250 MB size ceiling, then stored in IndexedDB on the current device.
- Added archive listing and deletion.
- Kept Local AI explicitly unavailable. Chat messages are saved as notes and are not sent to a remote API or represented as generated answers.
- Clearly labels uploaded archives as stored but not yet processed.

## Not implemented yet

- ZIP extraction and archive safety limits beyond basic file checks.
- PDF/DOCX/PPTX/TXT parsing, OCR, chunking, page/section metadata, and local search index.
- Per-document knowledge retrieval and grounded answer citations.
- Local model selection, model packaging, inference runtime, memory/performance profiling, or APK bundling.
- Full migration of the legacy UNAS sample course catalogue into a user-created course/material structure.
- Automated build, device, and regression testing.

## Next implementation sequence

1. Add safe ZIP extraction with traversal protection, file-count and decompressed-size limits, and an import report.
2. Add document parsers and OCR where required, preserving filenames and page/section locations.
3. Build a local searchable knowledge index and connect course/topic generation to imported content.
4. Add learning plans, lessons, flashcards, quizzes, exam simulations, and progress analytics from imported materials.
5. Work with the user to select the Local AI model/runtime, then integrate it and validate offline inference and APK size/device constraints.

## Important product rule

Do not enable a fake chat response or silently fall back to a remote model. The app must disclose when Local AI is not installed and must distinguish answers grounded in the user's documents from clearly labelled additional knowledge.
