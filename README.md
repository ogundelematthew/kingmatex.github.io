# CBT Web App

This is a static CBT web application built with HTML, CSS, and JavaScript.

## Deploy to GitHub Pages

1. Install git if not already installed.
2. Initialize the repository and commit the files:

```bash
cd "c:\Users\USER\Documents\CBT"
git init
git branch -M main
git add .
git commit -m "Initial commit"
```

3. Create a new GitHub repository and add it as a remote:

```bash
git remote add origin https://github.com/<username>/<repo>.git
git push -u origin main
```

4. GitHub Actions will automatically build and publish your app to the `gh-pages` branch.

5. In your repository settings, enable GitHub Pages with source set to the `gh-pages` branch.

Your site will be available at:

- `https://<username>.github.io/<repo>/`

If this repository is named `<username>.github.io`, the site will be published at:

- `https://<username>.github.io/`
