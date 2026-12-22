<<<<<<< HEAD
# PrepLab Resume Studio

Static HTML, CSS and JavaScript. No server, package manager, keys or database required.
The public folder contains all application source. Edit index.html for the layout, style.css for preview and print, app.js for fields, role presets and checks, and doc.js for Word export.

## Run locally
Open a terminal in this folder and run `py -m http.server 8000 --bind 127.0.0.1 --directory public` on Windows (or replace py with python3). Open http://127.0.0.1:8000 and stop with Ctrl+C.

## Deploy
1. Unzip and upload README.md and the complete public folder to a new GitHub repository. Verify public/index.html exists at that path.
2. Visit https://vercel.com/new and import that repository. Keep Root Directory at the repository root.
3. Choose Other as the framework. Leave the build command empty and use public as output. Deploy.
4. Open the deployment and check the example. Try a job match, Word download and print preview. Select A4 and turn off print headers and footers for PDF.
5. To transfer your existing draft, open Drafts in the original app, download the JSON backup, then load it from Drafts on the new domain. Each origin has independent browser storage.

Keep personal backups outside Git. The app contains fictional sample data and no built-in login. Configure hosting access separately if you want restricted access. Matching is keyword-based and cannot predict hiring decisions.

Build settings reference https://vercel.com/docs/builds/configure-a-build
=======
# ats-resume-builder
>>>>>>> 74c0c85434fcf1a6f5315ad5bf9eb6a4fb2416e7
