/** Height of the fixed site nav — sticky columns offset themselves by this. */
export const NAV_H = 72

/** Viewport-height panel used by the split layout's sticky stage and scrollable detail column. */
export const SPLIT_PANEL_HEIGHT = `calc(100vh - ${NAV_H}px)`

/**
 * Shared by the mobile and desktop hero galleries. Both are in the HTML and CSS shows one, so their
 * first photo must resolve to the same file or phones would download it twice.
 */
export const HERO_IMAGE_SIZES = '(max-width: 767px) 100vw, (max-width: 1280px) 50vw, 600px'

export const CHARM_GALLERY_SURFACE = 'var(--color-surface-2)'

/** Id of the pickers block; the phone buy bar scrolls here when an option is still missing. */
export const PRODUCT_OPTIONS_ID = 'product-options'

/** Everything in the buy panel below the name: a padded column under the gallery on phones, plain panel children from md up. */
export const PANEL_REST_CLASS = 'order-3 flex scroll-mt-24 flex-col gap-6 px-5 pt-5 md:contents'
