# Event Naming Plan

## Rules

- Lowercase `snake_case`, 40 characters or fewer.
- Use a GA4 recommended event name if one fits. Create a custom name only when none does.
- Put detail in parameters, not in the name: `generate_lead` with `form_name: "quote"`, not `quote_form_lead_homepage`.
- Never put personal data in an event name or GA4 parameter.

## Lead generation sites

| Action | GA4 event | Type | Key parameters | Google Ads | Meta |
|---|---|---|---|---|---|
| Form submitted successfully | `generate_lead` | Recommended | `form_name`, `form_id` | Primary | `Lead` |
| Phone number clicked | `click_to_call` | Custom | `link_location` | Primary or secondary* | `Contact` |
| Email address clicked | `click_to_email` | Custom | `link_location` | Secondary | `Contact` |
| WhatsApp or chat opened | `click_to_chat` | Custom | `chat_platform` | Secondary | `Contact` |
| Booking confirmed | `book_appointment` | Custom | `service_name` | Primary | `Schedule` |
| Main button clicked | `cta_click` | Custom | `cta_text`, `link_location` | Don't import | None |

*Make calls primary when the business wins most of its work by phone. A click is not a completed call, so use Google Ads call reporting where it is available.

## E-commerce sites

| Action | GA4 event | Key parameters | Google Ads | Meta |
|---|---|---|---|---|
| Product list viewed | `view_item_list` | `item_list_name`, `items` | Don't import | None |
| Product viewed | `view_item` | `currency`, `value`, `items` | Don't import | `ViewContent` |
| Added to cart | `add_to_cart` | `currency`, `value`, `items` | Secondary | `AddToCart` |
| Checkout started | `begin_checkout` | `currency`, `value`, `items` | Secondary | `InitiateCheckout` |
| Payment details added | `add_payment_info` | `currency`, `value`, `payment_type`, `items` | Don't import | `AddPaymentInfo` |
| Order completed | `purchase` | `transaction_id`, `currency`, `value`, `tax`, `shipping`, `items` | Primary | `Purchase` |
| Order refunded | `refund` | `transaction_id`, `currency`, `value` | Don't import | None |

## Primary or secondary?

- **Primary** conversions can be used for bidding. Keep these to real business outcomes.
- **Secondary** conversions are for observation only.
- Import a GA4 event **or** use a Google Ads tag for the same action. If both exist, only one may be primary.

## GA4 setup

- Mark real outcomes as key events: usually `generate_lead`, `book_appointment` and `purchase`.
- Register custom parameters such as `form_name` and `link_location` as event-scoped custom dimensions, or they won't appear in standard reports.

## Plan template

| Page or place | Visitor action | Event | Parameters | Key event? | Ads role | Tested? |
|---|---|---|---|---|---|---|
| | | | | | | |
