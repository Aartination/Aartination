# Portfolio setup

The website is a static site. Open `index.html` in a browser to preview it, or serve this folder with any local static server. No build step or dependencies are required.

## Publish on GitHub Pages

1. Merge the portfolio changes into the `main` branch of `Aartination/Aartination`.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, then select **main** and **/(root)**.
4. Save and wait for the Pages deployment to finish.

The expected address is [aartination.github.io/Aartination/](https://aartination.github.io/Aartination/). The profile README links to this address.

## Edit the portfolio

- Edit the introduction, skills and contact links in `index.html`.
- Project cards live in the `project-grid` section of `index.html`. Their details and links live in the `projects` object in `app.js`. Keep each card’s `data-project` value in sync with its object key.
- Put project images in `assets/` and update the image paths in both files.
- Adjust colors and layout in `styles.css`. The color variables at the top control the dark and light themes.
- Update `README.md` to change the GitHub profile presentation.

The project gallery supports the categories `design`, `photo` and `film`. Add a matching filter button and adjust the visible project count if the gallery structure changes.
