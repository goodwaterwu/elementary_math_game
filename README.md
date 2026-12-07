# Elementary Math Game

A browser-based math adventure game for Taiwan elementary school grades 1–6.
The site uses static HTML, CSS, and JavaScript; no compilation or package installation is required.

## Publish with GitHub Pages

1. Open the repository's **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Commit and push the website files and `.github/workflows/deploy-pages.yml` to `main`:

   ```sh
   cd /home/victor/working_directory/others/elementary_math_game
   git add .github/workflows/deploy-pages.yml README.md index.html css/ icons/ js/ manifest.json sw.js
   git commit -m "Deploy math game with GitHub Pages"
   git push origin main
   ```

4. Open **Actions → Deploy to GitHub Pages** and check that the deployment succeeds.
5. Visit <https://goodwaterwu.github.io/elementary_math_game/> after deployment succeeds.

Every push to `main` redeploys the site. To deploy the existing version again,
select **Actions → Deploy to GitHub Pages → Run workflow**, choosing `main`.
The workflow uses GitHub's built-in token; no personal access token or custom secret is needed.

The workflow uploads the repository's non-hidden files. Keep private files and credentials
out of the published content. Keep asset URLs relative so they work under the
`/elementary_math_game/` project path.

## Verify the deployment

After the workflow succeeds, open the published URL and check that the game,
styles, and icons load. Test starting a grade and answering a question.
Tailwind CSS and Google Fonts load from external services and require network access.
If an installed copy shows an older version, reload it or clear this site's browser storage.

For deployment configuration details, see
[GitHub's custom Pages workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).
