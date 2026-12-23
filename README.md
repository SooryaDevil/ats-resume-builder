# PrepLab Resume Studio
Use Node 22+ for local testing. Run node verify.cjs for smoke tests, then node local.cjs and open http://127.0.0.1:8787/#score in a browser.

## Update Vercel
Copy public and api into the root of your existing GitHub checkout, overwriting matching files. Include public/score.js. Keep your .git directory and private environment settings. Commit and push from the repository root. For a new Vercel project choose Other, no build command, output directory public, root directory the folder containing both public and api.

## ATS estimate
Edit or import your own resume. Paste a posting in Job match. If no skills are recognized, add comma-separated phrases exactly as they appear in the posting. Open ATS score and expand How your score works. Report downloads a text file. Check the extracted plain text yourself. The English keyword heuristic can miss synonyms and complex alternatives and cannot verify experience or predict employer decisions. Local drafts belong to the browser and site origin. Back up before moving sites.

## Optional Gemini review
In the Vercel project environment settings add GEMINI_API_KEY and STUDIO_PASSWORD as secrets and GEMINI_MODEL as the exact supported model ID. Leave OLLAMA_MODEL unset for Gemini. Select Production for your production URL and redeploy. Use the same STUDIO_PASSWORD in AI coach. Never commit keys or enter the Google key in the website. Connected review sends job and resume content to the configured model. Remove private details first. Local review and scoring need no keys.

## Improve with AI
Load your resume and paste the full job description. Choose ATS score, then Improve with AI. On Vercel enter the studio password, click Generate ATS improvements and confirm the data transfer. The coach receives your resume sections, role, posting, company and matching feedback. The score is calculated in your browser using the same rules before and after each suggestion. AI does not assign points.

Edit each proposed rewrite as needed. Verify all facts, even when there is no automatic warning. Warnings check for newly mentioned recognized job terms and numbers, and can miss invented or misleading claims. The combined preview includes all nonempty pending rewrites. Apply individually or approve all after review. Undo last change is available within the current review only. Save a version in Tracker before starting if you want a lasting backup.
