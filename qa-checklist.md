# QA Checklist

Work through this in order. A tag showing "Fired" in GTM does not prove the platform received the data.

**Site:**
**Tested by:**
**Date:**

## 1. Before testing

- [ ] The right GTM container is on every page, once
- [ ] No duplicate GA4, Google Ads or Meta code in the theme or plugins
- [ ] Ad blocker is off in the test browser
- [ ] Test leads and orders are agreed with the site owner

## 2. GTM Preview

- [ ] Google Tag fires once per page
- [ ] Each event tag fires on the right action
- [ ] Each event tag does **not** fire on other actions
- [ ] A form with missing or invalid fields does **not** fire a lead
- [ ] Variables hold real values, not `undefined`
- [ ] Tested on desktop and mobile

## 3. Consent

- [ ] Default consent is set before other tags fire
- [ ] Rejecting consent blocks or limits tags as intended
- [ ] Accepting consent updates all four Google signals

## 4. GA4 DebugView

- [ ] Every planned event appears with the correct name
- [ ] Parameters arrive with the correct values
- [ ] No emails, phone numbers or names in parameters or URLs
- [ ] Key events are marked
- [ ] Internal traffic and unwanted referrals, such as payment gateways, are handled

## 5. E-commerce

- [ ] `value` and `currency` match the order
- [ ] `transaction_id` is present and unique
- [ ] Refreshing the thank-you page does not send a second purchase
- [ ] Item IDs match the product feed, if there is one

## 6. Google Ads

- [ ] Auto-tagging is on, and `gclid` survives redirects
- [ ] Each conversion action has recorded a test or real conversion
- [ ] Only real outcomes are primary
- [ ] No action is counted by both a GA4 import and a Google Ads tag

## 7. Meta

- [ ] Events appear in Test Events
- [ ] Browser and server events share an `event_id` and are deduplicated

## 8. Handover

- [ ] GTM version is named and published
- [ ] Live site rechecked after publishing
- [ ] Data rechecked after 24 to 48 hours
- [ ] Test leads and orders removed or marked
- [ ] Site owner has admin access to their own accounts

## Issues found

| Issue | Where | Fix | Retested? |
|---|---|---|---|
| | | | |
