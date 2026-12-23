# PrepLab AI Resume Studio
The browser app is in public/. Keep api/ alongside it at the project root. No npm install is needed. Keep the entire public/pdf/ folder including the license for PDF.js 5.6.205. Run node verify.cjs with Node 22+ for mocked checks.

## Use the studio
1. Import a text PDF, DOCX or TXT or choose Start blank in Editor. Check the extracted headings, dates, links and bullets. The importer guesses sections. Images need OCR first.
2. Paste a job posting under Job match. Open a requirement to inspect supporting text. Add unusual terms under Examples and custom terms.
3. Open AI coach and enter the company and role. Select a mode below. Review proposed changes. Confirm each statement and remove unsupported claims. Apply edits individually. Select Use as draft to save a proposed letter. Download it under Cover letter.
4. Save a named version in Tracker. Update the stage, date and notes. Open a snapshot to edit a copy and save another version to retain changes.
5. Export Word, TXT or PDF via Print. Check A4 pagination and disable browser headers and footers.
6. The review checklist measures wording and writing signals. It cannot estimate a hiring decision. Review alternatives manually.

## Modes
- Local review uses rules, term aliases and word overlap to rank your existing evidence. It requires no generative AI or network calls.
- Browser AI uses the built-in LanguageModel API where the browser and hardware support it. A model download may be required.
- Copy prompt lets you review the prompt, copy it to a chat of your choice, then paste the JSON reply into the app. Never share confidential job or resume information without permission.
- Connected model uses /api/review. It requires one of the following setups. The standalone ChatGPT Sites copy has no connected server.

## Windows local Ollama
Use Node 22 or later. Install and launch Ollama with a local text model. In PowerShell from the extracted project folder run the following, replacing both placeholder values. Choose an installed model with sufficient context for your posting.
```powershell
ollama list
$env:OLLAMA_MODEL = "your-installed-model-name"
$env:STUDIO_PASSWORD = "your-own-long-random-password"
node local.cjs
```
Visit http://127.0.0.1:8787 and select Connected model. Enter your studio password. The local server uses Ollama on port 11434. Keep the terminal open. Stop with Ctrl+C. For local review only, node local.cjs also works without these variables.

## Vercel with Gemini
Replace the old public folder and add the api folder at repository root. Commit changes and deploy using the Other framework preset, root at repository root and static output public. Leave the build command empty. Never put credentials in the repo or public folder.

In the Vercel project environment variables add STUDIO_PASSWORD (a long random password you choose), GEMINI_API_KEY (your server-side Google AI Studio key), and GEMINI_MODEL (an available text model ID supporting generateContent and JSON output, without a models/ prefix). Leave OLLAMA_MODEL unset. Redeploy. In AI coach select Connected model. Enter only your STUDIO_PASSWORD in the website. Never enter an API key in the browser. Confirm the provider request only after reviewing your data. Provider charges and quotas may apply. This password protects the model endpoint, not access to the static UI. Use deployment protection and quotas if needed.

## Privacy and transfer
Drafts, job text and tracker snapshots are browser-local per domain. Download JSON backups of individual drafts before moving domains or clearing browser storage. Backups do not include tracker notes. Do not commit backups. Uploaded files are parsed locally. Connected requests exclude dedicated contact fields but free text can contain personal data. Gemini receives the supplied application content when enabled. Never paste passwords or access keys into a resume or job posting.

## Verification
node verify.cjs checks draft compatibility, text-to-section mapping, local review, suggested edit approval, snapshot behavior, DOCX XML and mock API responses. Generative output, visual rendering, real PDF imports, provider availability and deployment must be checked on your device.
