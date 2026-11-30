# Git & GitHub Guide

## 1. Upload a VS Code Project to GitHub

### Step 1: Install Git

Download and install Git for Windows:

https://git-scm.com/download/win

### Step 2: Configure Git

```bash
git config --global user.name "Your Name"
git config --global user.email "your@email.com"
```

### Step 3: Initialize the Git Repository

Open your project folder in VS Code and run:

```bash
git init
```

### Step 4: Add Project Files

```bash
git add .
```

### Step 5: Create the First Commit

```bash
git commit -m "Initial commit"
```

### Step 6: Create a GitHub Repository

Go to:

https://github.com/new

Configure the repository:

- Repository name: YourProjectName
- Visibility: Public
- Add README: Off
- Add .gitignore: No
- Add license: No
- Click Create repository.

### Step 7: Connect the Local Repository to GitHub

```bash
git remote add origin https://github.com/username/YourProjectName.git
```

### Step 8: Rename the Branch to Main

```bash
git branch -M main
```

### Step 9: Push the Project to GitHub

```bash
git push -u origin main
```

### Step 10: Open the GitHub Repository

https://github.com/username/YourProjectName

---

## 2. Update an Existing GitHub Project

### Step 1: Save All Changes in VS Code

### Step 2: Add Changes

```bash
git add .
```

### Step 3: Commit Changes

```bash
git commit -m "Update project"
```

### Step 4: Push Changes to GitHub

```bash
git push
```

### Complete Update Commands

```bash
git add .
git commit -m "Update project"
git push
```

### Commit Message Examples

```bash
git commit -m "Update navbar design"
git commit -m "Fix responsive layout"
git commit -m "Add new products"
git commit -m "Update CSS styles"
git commit -m "Fix JavaScript bugs"
```

---

## 3. Deploy a Website Using GitHub Pages

### Step 1: Prepare the Project

- Make sure the main HTML file is named `index.html`.
- If necessary, rename `home.html` to `index.html`.
- Update all references to the renamed file.
- Save all changes.

### Step 2: Update the GitHub Repository

If you have made changes, run:

```bash
git add .
git commit -m "Prepare website for deployment"
git push
```

### Step 3: Open GitHub Pages Settings

- Open your GitHub repository.
- Click Settings.
- Select Pages from the left sidebar.

### Step 4: Configure GitHub Pages

Under Build and deployment:

- Source: Deploy from a branch
- Branch: main
- Folder: / (root)
- Click Save.

### Step 5: Wait for Deployment

- Wait a few minutes for GitHub to build and deploy the website.
- Refresh the GitHub Pages settings page.
- Click Visit site when the deployment is complete.

### Step 6: Open the Live Website

Website URL:

https://username.github.io/YourProjectName/

### Step 7: Update the Live Website

After making changes in VS Code, save all files and run:

```bash
git add .
git commit -m "Update website"
git push
```

GitHub Pages will automatically rebuild and update the website.

---

## 4. GitHub Repository vs. GitHub Pages

| GitHub Repository | GitHub Pages |
| --- | --- |
| Displays source code | Displays the live website |
| Stores project files | Hosts the website |
| Used for version control | Used for website deployment |

### Repository URL

https://github.com/username/YourProjectName

### Live Website URL

https://username.github.io/YourProjectName/

---

## 5. Important Notes

- Git installation and global configuration are required only once.
- A new repository is required for each new project.
- GitHub Pages provides free hosting for static websites in public repositories.
- GitHub Pages supports HTML, CSS, and JavaScript.
- The main HTML file should be named `index.html`.
- Place `index.html` in the selected publishing folder.
- Use relative paths for images, CSS, and JavaScript files.
- File and folder names are case-sensitive on GitHub Pages.
- Save all changes before running Git commands.
- Use clear and meaningful commit messages.
- Never upload passwords, API keys, or sensitive information.
- Only publish files you have permission to distribute.
- No additional hosting or custom domain is required.

---

## 6. Git Command Cheat Sheet

| Command | Description |
| --- | --- |
| `git init` | Initialize a Git repository |
| `git add .` | Stage all changes |
| `git commit -m "message"` | Commit changes |
| `git remote add origin URL` | Connect to a remote repository |
| `git branch -M main` | Rename the branch to main |
| `git push -u origin main` | Push and set the upstream branch |
| `git push` | Push new commits to GitHub |

---

## 7. Quick Reference

### Upload a New Project

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/username/YourProjectName.git
git branch -M main
git push -u origin main
```

### Update an Existing Project

```bash
git add .
git commit -m "Update project"
git push
```

### Deploy a Website

GitHub > Settings > Pages > Deploy from a branch > main > / (root) > Save