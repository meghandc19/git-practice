import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { Download, Eye, X, Check, Copy } from "lucide-react";
import "./styles.css";

const programs = [
  { id: 1, title: "Setting Up and Basic Commands", commands: [
    "mkdir exp1_basic_repo",
    "cd exp1_basic_repo",
    "git init",
    "touch sample.txt",
    "git add sample.txt",
    'git commit -m "Initial commit: Add sample.txt"',
    "git status",
    "git log --oneline"
  ]},
  { id: 2, title: "Creating and Managing Branches", commands: [
    "mkdir exp2_branching",
    "cd exp2_branching",
    "git init",
    "git checkout -B master",
    'echo "Initial content on master" > main_file.txt',
    "git add main_file.txt",
    'git commit -m "Initial commit on master"',
    "git branch feature-branch",
    "git checkout feature-branch",
    'echo "New feature content" > feature.txt',
    "git add feature.txt",
    'git commit -m "Add feature.txt in feature-branch"',
    "git checkout master",
    "git merge feature-branch",
    "git log --oneline --graph",
    "ls"
  ]},
  { id: 3, title: "Git Stashing", commands: [
    "mkdir exp3_stashing",
    "cd exp3_stashing",
    "git init",
    "git checkout -B master",
    'echo "Base code for application" > app.txt',
    "git add app.txt",
    'git commit -m "Base commit: Add app.txt"',
    "git branch bugfix-branch",
    'echo "Work-in-progress draft code..." >> app.txt',
    "git status",
    "git stash",
    "git checkout bugfix-branch",
    "git checkout master",
    "git stash apply",
    "git status",
    "cat app.txt"
  ]},
  { id: 4, title: "Collaboration and Remote Repositories (Clone)", commands: [
    "mkdir exp4_local_remote",
    "cd exp4_local_remote",
    "mkdir source_repo",
    "cd source_repo",
    "git init",
    "git checkout -B master",
    'echo "Initial remote content" > sample.txt',
    "git add sample.txt",
    'git commit -m "Initial commit on master"',
    "cd ..",
    "git clone --bare source_repo central_remote.git",
    "git clone central_remote.git local_copy",
    "cd local_copy",
    "git remote -v",
    "git log --oneline -5"
  ]},
  { id: 5, title: "Collaboration and Remote Repositories (Fetch and Rebase)", commands: [
    "mkdir exp5_fetch_rebase",
    "cd exp5_fetch_rebase",
    "git init --bare central_remote.git",
    "git clone central_remote.git teammate_clone",
    "cd teammate_clone",
    "git checkout -B master",
    'echo "Initial shared content" > shared.txt',
    "git add shared.txt",
    'git commit -m "Initial commit on master"',
    "git push origin master",
    "cd ..",
    "git --git-dir=central_remote.git symbolic-ref HEAD refs/heads/master",
    "git clone central_remote.git my_local_repo",
    "cd my_local_repo",
    'echo "My personal local work" >> local_work.txt',
    "git add local_work.txt",
    'git commit -m "Local commit: Add local_work.txt"',
    "cd ../teammate_clone",
    'echo "Teammate update from upstream" >> remote_update.txt',
    "git add remote_update.txt",
    'git commit -m "Upstream commit: Add remote_update.txt"',
    "git push origin master",
    "cd ../my_local_repo",
    "git fetch origin",
    "git rebase origin/master",
    "git log --oneline --graph"
  ]}
];

const pdfPath = "/1BCSL307A-Git-Lab-Programs-1-to-5.pdf";

function App() {
  const [copied, setCopied] = useState({});
  const [active, setActive] = useState(null);
  const [copyNotice, setCopyNotice] = useState("");

  async function copyText(text, key, message = "Copied") {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(old => ({ ...old, [key]: true }));
      setCopyNotice(message);
      window.setTimeout(() => setCopyNotice(""), 1600);
    } catch {
      setCopyNotice("Clipboard unavailable — use localhost or HTTPS");
      window.setTimeout(() => setCopyNotice(""), 2500);
    }
  }

  const fullCode = p => p.commands.join("\n");

  return (
    <main className="wrap">
      <header className="top">
        <a className="download" href={pdfPath} download>
          <Download size={15} /> Download PDF
        </a>
      </header>

      <section className="programs" aria-label="Git lab programs">
        {programs.map(p => (
          <div className="program-row" key={p.id}>
            <button
              className={`serial ${copied[`program-${p.id}`] ? "done" : ""}`}
              title="Click to copy the complete program"
              onClick={() => copyText(fullCode(p), `program-${p.id}`, `Program ${p.id} copied`)}
            >
              {copied[`program-${p.id}`] ? <Check size={16} /> : p.id}
            </button>

            <div className="command-numbers">
              {p.commands.map((command, index) => {
                const key = `${p.id}-${index + 1}`;
                return (
                  <button
                    key={key}
                    className={`command-number ${copied[key] ? "done" : ""}`}
                    onClick={() => copyText(command, key, `Line ${index + 1} copied`)}
                    aria-label={`Copy command ${index + 1} of program ${p.id}`}
                    title={command}
                  >
                    {copied[key] ? <Check size={13} /> : index + 1}
                    <span className="hover-code">{command}</span>
                  </button>
                );
              })}
            </div>

            <button className="eye" onClick={() => setActive(p)} aria-label={`View all commands in program ${p.id}`} title="View all">
              <Eye size={17} />
            </button>
          </div>
        ))}
      </section>

      {copyNotice && <div className="notice" role="status">{copyNotice}</div>}

      {active && (
        <div className="overlay" onMouseDown={e => { if (e.target === e.currentTarget) setActive(null); }}>
          <section className="popup" role="dialog" aria-modal="true" aria-labelledby="popup-title">
            <header className="popup-head">
              <h2 id="popup-title">{active.id}. {active.title}</h2>
              <button className="close" onClick={() => setActive(null)} aria-label="Close"><X size={19} /></button>
            </header>
            <div className="all-code">
              {active.commands.map((command, i) => (
                <div className="code-line" key={i}>
                  <span>{i + 1}</span>
                  <code>{command}</code>
                </div>
              ))}
            </div>
            <footer className="popup-foot">
              <button className="copy-all" onClick={() => copyText(fullCode(active), `program-${active.id}`, "All program code copied")}>
                {copied[`program-${active.id}`] ? <Check size={15} /> : <Copy size={15} />}
                Copy all code
              </button>
            </footer>
          </section>
        </div>
      )}
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
