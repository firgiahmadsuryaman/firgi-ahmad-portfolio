# Push Firgi Portfolio to GitHub

Create a **new empty repository** on the GitHub account that will own the portfolio. A suitable name is `firgi-ahmad-portfolio`. Do not select “Add a README”, `.gitignore`, or a license during repository creation; this project already contains its own files.

Then open PowerShell in this extracted `firgi-portfolio` folder and run:

```powershell
git init -b main
git add .
git status
git commit -m "Build Firgi Ahmad personal portfolio"
git remote add origin https://github.com/firgiahmadsuryaman/firgi-ahmad-portfolio.git
git push -u origin main
```

If Git says that `origin` already exists, inspect it first:

```powershell
git remote -v
```

If it points to the wrong repository, replace it with the intended URL:

```powershell
git remote set-url origin https://github.com/firgiahmadsuryaman/firgi-ahmad-portfolio.git
git push -u origin main
```

Replace the repository URL above if you choose a different name. Never commit `.env`, credentials, API keys, or private data. `.gitignore` is included.
