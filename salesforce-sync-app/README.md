# Salesforce Commerce Cloud Synchronization

A full-screen **Sitecore Marketplace** application built with `@sitecore-marketplace-sdk/client` and `@sitecore-marketplace-sdk/xmc` that simulates ingesting product data from **Salesforce Commerce Cloud** (modeled on the [ISACA Store](https://www.isaca.org/store2)) and writes typed Sitecore items into `/sitecore/content/ISACA/isaca/Data/Products`.

## Sitecore Templates & Content Structure

Templates created under `/sitecore/templates/Project/ISACA/Products`:

| Template | Path | GUID |
| --- | --- | --- |
| `Product Folder` | `/sitecore/templates/Project/ISACA/Products/Product Folder` | `{2A4B2ABD-7217-4C54-9363-AE74909E471B}` |
| `_Base Product` | `/sitecore/templates/Project/ISACA/Products/_Base Product` | `{27AC9CA7-3785-49AC-B0C6-9968BDB2C3EF}` |
| `Book` | `/sitecore/templates/Project/ISACA/Products/Book` | `{F06B8ED0-2EEC-48CE-BB1E-0259C4F9E3F7}` |
| `Bundle` | `/sitecore/templates/Project/ISACA/Products/Bundle` | `{5926E783-63CB-41CA-B23F-767EA36EF025}` |
| `Framework` | `/sitecore/templates/Project/ISACA/Products/Framework` | `{D439FBC0-BB53-4DDC-9C82-FC514A5BE74C}` |

Target Content Folder:

- **Path:** `/sitecore/content/ISACA/isaca/Data/Products`
- **Item ID:** `{E7F73915-8ED3-497F-9839-D86B4669662D}`

## Local Development

```bash
cd salesforce-sync-app
npm install
npm run dev
```

Open `http://localhost:3001`. Outside the Sitecore Cloud Portal iframe, the app runs in **Standalone Preview Mode** so you can inspect field mappings, GraphQL mutations, and simulated sync runs.

## Registering in Sitecore Cloud Portal (Marketplace)

1. In **Sitecore Cloud Portal → Developer Studio → Create App**, create a custom Marketplace app named **Salesforce Commerce Cloud Synchronization**.
2. Enable **Full screen** extension point pointing to your app URL (e.g., `http://localhost:3001` for local dev or your deployed Vercel URL).
3. Enable **SitecoreAI APIs** access so `application.context` returns `resourceAccess[0].context.live` and `xmc.authoring.graphql` is authorized.
4. Install the app into your ISACA SitecoreAI environment and launch it from the App Switcher.
