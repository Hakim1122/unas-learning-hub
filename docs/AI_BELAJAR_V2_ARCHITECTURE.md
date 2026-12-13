# AI BELAJAR V2 — Architecture Foundation

## Product direction
Universal, Android-first personal learning platform. Each user manages their own learning workspace and imports their own ZIP archives. The app must not depend on a fixed UNAS/ Informatika content bundle.

## Decisions confirmed
- Workspace: Personal. Each user's documents, conversations, learning plans, assessments, and progress are isolated.
- AI runtime: Local AI on the Android device.
- Model distribution: The selected model is bundled with the APK package; no separate first-run model download.
- Knowledge policy: Hybrid Knowledge Mode. User-provided documents are the primary source. Model knowledge may supplement explanations only when clearly labeled as external/additional.
- Teaching style: Detailed, step-by-step explanations adapted to the subject.
- Platform priority: Android first.

## Core architecture
1. Android app shell and navigation.
2. Personal workspace and local persistence.
3. ZIP import, safe extraction, file validation, and document inventory.
4. Document ingestion pipeline: text extraction, OCR for scanned pages, structure detection, chunking, and source/page metadata.
5. Local knowledge index: full-text and semantic retrieval, scoped by user/workspace/course/document.
6. Local inference runtime: model adapter independent from chat UI and document pipeline.
7. Tutor orchestration: retrieve relevant source passages, construct grounded prompts, generate answer, attach citations, and label external model knowledge.
8. Learning generator: lessons, examples, flashcards, quizzes, practice sets, exam simulations, and mastery tracking.

## Chat requirements
- ChatGPT-like conversation layout, responsive on Android.
- Conversation history stored locally and separated by workspace.
- Optional course/document context selector.
- Clear local AI availability indicator.
- When no model is installed/available, show a truthful unavailable state; never fabricate an AI response.
- When no relevant source passage is found, say so. Do not claim an answer came from uploaded documents without evidence.
- Source references should include filename and page/section when extraction supports it.
- Separate labels for Based on uploaded material and Additional AI knowledge.
- Keep model/runtime integration behind an adapter so a future model choice does not require rebuilding the chat interface.

## ZIP and document safety
- Reject path traversal and unsafe archive entries.
- Enforce configurable archive size, extracted size, and file-count limits.
- Keep each workspace's files and indexes isolated.
- Report unsupported, unreadable, and OCR-needed files to the user.
- Do not mark a ZIP as fully processed when some files failed.

## Important engineering constraint
Bundling a language model inside an Android APK can make the package extremely large and may exceed distribution limits. Before choosing the packaging format, validate model size, ABI/device compatibility, memory use, cold-start time, and offline inference performance. If needed, use Android App Bundle / ABI-specific delivery or split APKs while preserving the product decision that the model is included in the delivered installation package.

## Existing repository baseline
The current repository is a static HTML/CSS/JavaScript app packaged with Capacitor. It contains Semester 1 UNAS-specific content, browser localStorage progress, and a placeholder AI Tutor that currently posts to the /api/chat endpoint. The current tutor endpoint is not a Local AI implementation. Existing course content and learning features must be preserved during migration, then generalized into user-imported workspaces.

## Delivery sequence
1. Audit and document current app modules and data model.
2. Create V2 foundation on a separate branch; preserve current main branch.
3. Implement personal workspace, local storage abstraction, and universal navigation.
4. Implement Chat UI and conversation persistence with honest Local AI not available yet behavior.
5. Implement ZIP import and document processing.
6. Integrate bundled Local AI runtime and model; test on target Android devices.
7. Implement source-grounded lesson/quiz/exam generation and evaluation.
8. Regression test existing features and produce Android release artifacts.

## Acceptance criteria for source-grounded tutoring
- Every source-based factual claim can be traced to retrieved document passages when available.
- Answers distinguish source content from additional model knowledge.
- The tutor reports missing source coverage rather than inventing citations.
- Tests include scanned PDFs, multi-column documents, tables, formulas, long documents, and mixed ZIP archives.
- Learning content covers all successfully ingested sections, with an explicit processing report for failures.