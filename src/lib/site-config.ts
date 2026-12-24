export const FREE_SHIPPING_THRESHOLD = 40;
/** Delivery fee in EUR for orders below the free-shipping threshold. */
export const SHIPPING_COST = 4.9;
export const FREE_SHIPPING_THRESHOLD_EURO = `€${FREE_SHIPPING_THRESHOLD}`;
export const FREE_SHIPPING_THRESHOLD_TEXT = `${FREE_SHIPPING_THRESHOLD} €`;
export const FREE_SHIPPING_COPY = `Nemokamas pristatymas nuo ${FREE_SHIPPING_THRESHOLD_EURO}`;

export const NEWSLETTER_DISCOUNT_PERCENT = 10;
export const NEWSLETTER_DISCOUNT_CODE = process.env.NEWSLETTER_DISCOUNT_CODE || 'LABAS10';

// The charm hub page. The thin letter×color charm pages canonicalize to it, so search shows
// /products/pawcharms-pakabuciai instead of an individual letter page like "Mėlyna raidė D".
export const CHARM_HUB_SLUG = 'pawcharms-pakabuciai';
