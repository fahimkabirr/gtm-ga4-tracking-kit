/**
 * dataLayer examples for GTM + GA4.
 * Copy the functions you need and call them from your site's own code.
 * Do not pass emails, phone numbers or names to these functions.
 */

window.dataLayer = window.dataLayer || [];

/** Unique ID, used to deduplicate browser and server events (e.g. Meta). */
function createEventId() {
  if (window.crypto && window.crypto.randomUUID) {
    return window.crypto.randomUUID();
  }
  return Date.now() + '-' + Math.random().toString(36).slice(2);
}

/** Call only after the server confirms the form was submitted. */
function trackLead(formName, formId) {
  window.dataLayer.push({
    event: 'generate_lead',
    event_id: createEventId(),
    form_name: formName,
    form_id: formId
  });
}

/** Use for view_item, add_to_cart, begin_checkout and similar events. */
function trackEcommerce(eventName, ecommerce) {
  // Clear the previous ecommerce object so old items don't carry over.
  window.dataLayer.push({ ecommerce: null });
  window.dataLayer.push({
    event: eventName,
    event_id: createEventId(),
    ecommerce: ecommerce
  });
}

/**
 * Sends a purchase once per transaction ID in this browser, so refreshing
 * the thank-you page doesn't count it again.
 * Returns true if sent, false if skipped.
 */
function trackPurchase(order) {
  if (!order || !order.transaction_id) {
    return false;
  }
  var key = 'tracked_purchase_' + order.transaction_id;
  try {
    if (window.localStorage.getItem(key)) {
      return false;
    }
    window.localStorage.setItem(key, '1');
  } catch (e) {
    // Storage is blocked: still send the purchase.
  }
  trackEcommerce('purchase', order);
  return true;
}

/* ---------- Usage ----------

// Lead form (your own submit code)
fetch('/contact', { method: 'POST', body: formData }).then(function (res) {
  if (res.ok) {
    trackLead('quote', 'quote-form');
  }
});

// Add to cart
trackEcommerce('add_to_cart', {
  currency: 'USD',
  value: 50.00,
  items: [{ item_id: 'SKU-001', item_name: 'Example Product', price: 25.00, quantity: 2 }]
});

// Thank-you page
trackPurchase({
  transaction_id: 'ORDER-1001',
  currency: 'USD',
  value: 50.00,
  tax: 0,
  shipping: 5.00,
  items: [{ item_id: 'SKU-001', item_name: 'Example Product', price: 25.00, quantity: 2 }]
});

----------------------------- */
