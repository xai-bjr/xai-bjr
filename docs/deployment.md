# Publish the TechValorPK portfolio

The static portfolio is in this repository and deploys through GitHub Actions.

## One-time GitHub Pages setup

The repository does not currently have a GitHub Pages site configured. An administrator must enable it once:

1. Open the repository **Settings**.
2. Select **Pages** in the left navigation.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.

The repository workflow is already configured to upload and deploy the static site. After enabling Pages, a new push to \`main\` (or a manual run from Actions) will publish it.

## Workflow

File: \`.github/workflows/deploy-pages.yml\`

- Checks out \`main\` using the current SHA-256-compatible checkout action.
- Configures the Pages deployment environment.
- Uploads the repository's static website.
- Deploys the uploaded artifact to GitHub Pages.

## Expected URL

https://xai-bjr.github.io/xai-bjr/

## Verify a deployment

Open the repository's **Actions** tab and select **Deploy TechValorPK portfolio**. A successful run finishes with a Pages deployment URL. The first attempt before Pages is enabled will stop at **Configure GitHub Pages** with a missing Pages-site response.
