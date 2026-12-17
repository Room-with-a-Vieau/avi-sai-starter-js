# Event starter

A generic event website for SitecoreAI. Each event gets its own site, created from the **Event Site** template.

## Create an event site

1. In SitecoreAI, create a new site and choose the **Event Site** template. Use a collection that holds event sites only: all sites in a collection must use the same template.
2. Open `<site>/Data/Event Settings` and fill in the event name, dates, venue, logo, colors and registration link. The header, hero, footer, page titles and theme read from this one item.
3. Replace the sample speakers, sessions and sponsors. They are the pages below Speakers, Sessions and Sponsors.
4. Redeploy this app, and restart it if you run it locally. Its list of sites is made when the app is built.

Creating a site can take 20 minutes or more on a slow environment.

## Good to know

- Tick **Featured** on a speaker to show them on the home page.
- Sessions are grouped by their **Day** text and sponsors by their **Level** text, in content tree order.
- Tick **Show in the header menu** or **Show in the footer** on a page directly below Home to add it there.
- The registration and contact forms send visitor details to Sitecore as tracking data. **They do not store a list of registrations or send email.** To collect registrations, set the registration link to an external page, or place a Sitecore form on the Register page.
- A phrase in the site dictionary replaces the fixed text with the same key, for example `Biography`.

## Run it locally

1. Copy `.env.remote.example` to `.env.local` and fill in the values from your SitecoreAI environment.
2. Run `npm install`, then `npm run dev`.

The Sitecore items are in `authoring/items/event-starter`.
