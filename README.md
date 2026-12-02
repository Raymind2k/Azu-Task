# Azure Task Board

A small browser-based task board designed to deploy as an **Azure Static Web App**. Tasks are stored in the browser with `localStorage`, so no database, API, keys, or paid Azure service is required.

## What it demonstrates

- Responsive HTML, CSS, and JavaScript
- Adding, completing, deleting, and clearing tasks
- Client-side persistence through `localStorage`
- Azure Static Web Apps configuration in `staticwebapp.config.json`

## Run locally

Open `index.html` in a modern web browser.

## Upload to GitHub

Create a new empty GitHub repository, for example `azure-task-board`, then use PowerShell from this folder:

```powershell
git init --object-format=sha1 -b main
git add .
git commit -m "Add Azure Task Board"
git remote add origin https://github.com/YOUR-USERNAME/azure-task-board.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. Do not add a README, license, or `.gitignore` when creating the GitHub repository because this folder already has those files.

## Deploy with Azure Static Web Apps

1. Sign in to the Azure portal and create a **Static Web App** resource.
2. Choose **GitHub** as the deployment source and select this repository and its `main` branch.
3. Choose the custom or no-framework build preset. Use `/` for **App location**, and leave **API location** and **Output location** empty.
4. Create the resource. Azure adds a GitHub Actions workflow to the repository and deploys the site.

After deployment, the Azure portal shows the public site URL.
