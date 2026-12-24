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
