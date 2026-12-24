# GTM + GA4 Tracking Kit

A reusable starting point for conversion tracking on lead generation and e-commerce sites, using Google Tag Manager, GA4, Google Ads and Meta.

It covers what to track, what to name it, how to build it in GTM, and how to check it before handover.

## What's inside

| File | Use it to |
|---|---|
| [event-naming-plan.md](event-naming-plan.md) | Decide which events to track and which ones count as conversions |
| [gtm-setup.md](gtm-setup.md) | Build the tags, triggers and variables, browser-side and server-side |
| [datalayer-examples.js](datalayer-examples.js) | Send clean event data from the site to GTM |
| [qa-checklist.md](qa-checklist.md) | Test everything before telling anyone it works |

## How to use it

1. **Plan.** Copy the event plan and delete the events the site doesn't need.
2. **Send the data.** Add the dataLayer code for forms and e-commerce steps.
3. **Build.** Create the variables first, then triggers, then tags.
4. **Test.** Work through GTM Preview, GA4 DebugView, then the ad platforms.
5. **Publish and recheck.** Name the GTM version, publish it, and look at the data again after 24 to 48 hours.

## Principles

- **Track results, not clicks.** A form counts when it is submitted successfully, not when the button is pressed.
- **One primary conversion per real outcome.** Counting the same lead twice misleads automated bidding.
- **Use GA4's recommended event names** where one exists.
- **No personal data in GA4.** Emails, phone numbers and names never go into GA4 parameters or page URLs.
- **Consent comes first.** Tags follow the visitor's consent choice.

## Placeholders

IDs such as `G-XXXXXXX`, `AW-XXXXXXX` and `GTM-XXXXXXX` are placeholders. Replace them with your own. This repo contains no client data.

## Author

Fahim Kabir, digital marketing and web analytics, Dhaka, Bangladesh.
[LinkedIn](https://www.linkedin.com/in/fahim-kabirr/) · [GitHub](https://github.com/fahimkabirr)
