const SHOPIFY_VIDEO_URL = /^https:\/\/cdn\.shopify\.com\/videos\/.+\/([0-9a-f]{32})\.\w+$/

/**
 * Shopify videos that have a compressed copy and a poster in `public/videos/<id>.{mp4,jpg}`.
 * The originals are phone exports of 3–62 MB, and HEVC .mov files do not play in every browser.
 * To add one: `ffmpeg -i in.mov -vf "scale=540:-2,fps=30,format=yuv420p" -c:v libx264 -crf 28
 * -movflags +faststart -c:a aac -b:a 64k <id>.mp4`, export one frame as `<id>.jpg`, and list the id here.
 */
const OPTIMIZED_VIDEO_IDS = new Set([
  '15d81b295031495fa28630b86f0b7ce7',
  '89ee783a785d49eeae9810f3eec3fe44',
  '9bdcc512e8564723a8cc7b3a60422d96',
  'a32c10206bf546289fe5d8bcb6cef346',
  'ab3318c88a59463c8ac5aec8b983a003',
  'b89078d83042422ab668a75204d51caa',
  'eaad51df2ebc4bdd81140870ab6f1534',
])

export interface VideoSource {
  src: string
  /** Undefined for videos uploaded in Shopify that have no compressed copy yet. */
  poster?: string
}

/** Swaps a Shopify video URL for its compressed copy. Unknown URLs are returned unchanged. */
export function getVideoSource (url: string): VideoSource {
  const id = url.match(SHOPIFY_VIDEO_URL)?.[1]
  if (!id || !OPTIMIZED_VIDEO_IDS.has(id)) return { src: url }
  return { src: `/videos/${id}.mp4`, poster: `/videos/${id}.jpg` }
}
