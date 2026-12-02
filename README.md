# Git Practice

A deliberately minimal, white-background page for the five 1BCSL307A Git lab programs.

## Behaviour
- Only a PDF download control and five program rows appear on the page.
- Each row has a program serial number, horizontal command numbers, and an eye button.
- Clicking a command number copies that single command. The number stays green until the page is refreshed.
- Hovering over a command number for about two seconds reveals that command in a small tooltip.
- Clicking the program serial number copies the entire program, with one command per line.
- The eye opens a popup containing all commands in order and a **Copy all code** button.
- The PDF button downloads the uploaded five-program PDF.

## Run locally
Install Node.js LTS, extract the ZIP, open the `git-practice` folder in VS Code, then run:

```bash
npm install
npm run dev
```

Open the localhost URL shown in the terminal.

Check the production build:

```bash
npm run build
npm run preview
```

## Push to GitHub
Create an empty GitHub repository named `git-practice` under `meghandc19`, then run from this folder:

```bash
git init
git add .
git commit -m "Create minimal Git lab practice page"
git branch -M main
git remote add origin https://github.com/meghandc19/git-practice.git
git push -u origin main
```

## Deploy
Import `meghandc19/git-practice` in Vercel. Use build command `npm run build` and output directory `dist`. No environment variables are needed.
