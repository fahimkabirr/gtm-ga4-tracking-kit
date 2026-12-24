# GTM Setup

Build in this order: variables, triggers, tags.

## Naming

| Item | Pattern | Example |
|---|---|---|
| Tag | `Platform - Type - Detail` | `GA4 - Event - generate_lead` |
| Trigger | `Type - Detail` | `CE - generate_lead` |
| Variable | `Type - Detail` | `DLV - form_name` |

`CE` = custom event, `DLV` = data layer variable, `CONST` = constant.

## Variables

| Name | Type | Value |
|---|---|---|
| `CONST - GA4 ID` | Constant | `G-XXXXXXX` |
| `CONST - Google Ads ID` | Constant | `AW-XXXXXXX` |
| `CONST - Meta Pixel ID` | Constant | Your pixel ID |
| `DLV - form_name` | Data Layer Variable | `form_name` |
| `DLV - event_id` | Data Layer Variable | `event_id` |
| `DLV - ecommerce.value` | Data Layer Variable | `ecommerce.value` |
| `DLV - ecommerce.currency` | Data Layer Variable | `ecommerce.currency` |
| `DLV - ecommerce.transaction_id` | Data Layer Variable | `ecommerce.transaction_id` |

Also turn on the built-in Click URL, Click Text, Page Path and Page URL variables.

## Triggers

| Name | Type | Fires when |
|---|---|---|
| `Init - All Pages` | Initialization | Every page |
| `CE - generate_lead` | Custom Event | Event equals `generate_lead` |
| `CE - purchase` | Custom Event | Event equals `purchase` |
| `CE - Ecommerce` | Custom Event (regex) | `^(view_item_list\|view_item\|add_to_cart\|begin_checkout\|add_payment_info\|purchase\|refund)$` |
| `Click - Phone` | Just Links | Click URL starts with `tel:` |
| `Click - Email` | Just Links | Click URL starts with `mailto:` |

In the regex, type a plain `|`. The backslash above is only there so the table displays correctly.

**No developer access?** Use a thank-you page or an Element Visibility trigger on the success message. Avoid the built-in Form Submission trigger on AJAX forms, because it can miss submissions or count failed ones.

## Tags

| Name | Type | Trigger |
|---|---|---|
| `Google Tag - GA4` | Google Tag | `Init - All Pages` |
| `Google Ads - Conversion Linker` | Conversion Linker | All Pages |
| `GA4 - Event - generate_lead` | GA4 Event | `CE - generate_lead` |
| `GA4 - Event - click_to_call` | GA4 Event | `Click - Phone` |
| `GA4 - Event - click_to_email` | GA4 Event | `Click - Email` |
| `GA4 - Event - Ecommerce` | GA4 Event, name `{{Event}}`, ecommerce data from the data layer | `CE - Ecommerce` |
| `Google Ads - Conversion - Lead` | Google Ads Conversion Tracking | `CE - generate_lead` |
| `Google Ads - Conversion - Purchase` | Google Ads Conversion Tracking, with value, currency and transaction ID | `CE - purchase` |
| `Meta - Base Pixel` | Meta template or Custom HTML | All Pages |
| `Meta - Lead` | Meta template or Custom HTML, with event ID | `CE - generate_lead` |
| `Meta - Purchase` | Meta template or Custom HTML, with event ID | `CE - purchase` |

## Consent

1. Set default consent states before any other tag fires, using the Consent Initialization trigger or a consent platform's template.
2. Cover all four Google signals: `ad_storage`, `analytics_storage`, `ad_user_data`, `ad_personalization`.
3. Update them when the visitor makes a choice.
4. Add consent requirements to non-Google tags such as Meta. They don't follow Google's signals automatically.

Which rules apply depends on where the visitors are. Confirm the requirement with the site owner.

## Server-side tracking

Add this when the browser setup is tested and working.

1. Create a **server** container in GTM and host it.
2. Point a first-party subdomain at it, such as `data.example.com`.
3. In the web container's Google Tag, set `server_container_url` to that address.
4. In the server container, confirm the GA4 client receives the requests, then add GA4, Google Ads and Meta Conversions API tags.
5. **Deduplicate Meta.** Send the same event name and `event_id` from the browser and the server, or each conversion may count twice.
6. Keep access tokens in the server container only. Never put them in the web container or a public repo.

## Before publishing

- Remove unused and duplicate tags, including any tracking hardcoded in the theme or added by plugins.
- Finish the [QA checklist](qa-checklist.md).
- Give the version a clear name, such as `v3 - Added quote form tracking`.
