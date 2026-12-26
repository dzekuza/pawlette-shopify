'use client';

import { useRef, useState, useSyncExternalStore } from 'react';
import { useTranslations } from 'next-intl';
import { X, Volume2, VolumeX } from 'lucide-react';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { getVideoSource } from '@/lib/optimized-videos';

const DISMISS_KEY = 'pawlette_video_widget_dismissed';
const DISMISS_EVENT = 'pawlette:video-widget-dismissed';

function subscribeToDismissal(onChange: () => void) {
  window.addEventListener(DISMISS_EVENT, onChange);
  return () => window.removeEventListener(DISMISS_EVENT, onChange);
}

function readDismissed() {
  try {
    return window.sessionStorage.getItem(DISMISS_KEY) === '1';
  } catch {
    // Storage can be blocked; the widget then reappears on the next page load.
    return false;
  }
}
const VIDEO = getVideoSource('https://cdn.shopify.com/videos/c/o/v/a32c10206bf546289fe5d8bcb6cef346.mp4');

const CONTROL_CLASS =
  'absolute top-2 flex size-7 cursor-pointer items-center justify-center rounded-full border-0 bg-bark/55 text-cream backdrop-blur-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream';

export function StickyVideoWidget({ bottomOffset = 0 }: { bottomOffset?: number }) {
  const t = useTranslations('landing.stickyVideo');
  const [expanded, setExpanded] = useState(false);
  const [muted, setMuted] = useState(true);
  const [dismissedThisView, setDismissedThisView] = useState(false);
  const dismissedEarlier = useSyncExternalStore(subscribeToDismissal, readDismissed, () => false);
  const dismissed = dismissedThisView || dismissedEarlier;
  const videoRef = useRef<HTMLVideoElement>(null);
  // Hidden on phones, so don't download it there either.
  const isVisible = useMediaQuery('(min-width: 768px)');

  const dismiss = () => {
    setDismissedThisView(true);
    try {
      window.sessionStorage.setItem(DISMISS_KEY, '1');
      window.dispatchEvent(new Event(DISMISS_EVENT));
    } catch {
      // Ignore: dismissal still holds for this page view.
    }
  };

  if (dismissed || !isVisible) return null;

  // Set on the element inside the click, so the browser allows the sound.
  const changeMuted = (next: boolean) => {
    setMuted(next);
    const video = videoRef.current;
    if (!video) return;
    video.muted = next;
    video.play().catch(() => {});
  };

  const expand = () => {
    setExpanded(true);
    changeMuted(false);
  };

  const collapse = () => {
    setExpanded(false);
    changeMuted(true);
  };

  return (
    <div
      // Hidden on phones: it covers page content and competes with the sticky CTA and chat bubble.
      className='hidden md:block'
      style={{
        position: 'fixed',
        left: 16,
        bottom: `calc(${16 + bottomOffset}px + var(--cookie-banner-height, 0px))`,
        zIndex: 400,
        width: expanded ? 240 : 108,
        height: expanded ? 426 : 144,
        transition: 'width 320ms cubic-bezier(0.23, 1, 0.32, 1), height 320ms cubic-bezier(0.23, 1, 0.32, 1), bottom 200ms ease-out',
      }}
    >
      {!expanded && (
        <button
          type="button"
          onClick={dismiss}
          aria-label={t('dismissAriaLabel')}
          className="absolute -right-2 -top-2 z-[2] flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border-0 bg-bark text-cream shadow-[0_4px_12px_rgba(61,53,48,0.28)] transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <X aria-hidden className="h-3.5 w-3.5" strokeWidth={2.4} />
        </button>
      )}

      {!expanded && (
        <div
          style={{
            position: 'absolute',
            top: -18,
            left: -6,
            zIndex: 1,
            background: 'var(--color-sage)',
            color: 'var(--color-interactive-text)',
            fontSize: 13,
            fontWeight: 600,
            lineHeight: 1.2,
            padding: '8px 13px',
            borderRadius: '14px 14px 14px 4px',
            boxShadow: '0 4px 12px rgba(61,53,48,0.22)',
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
          }}
        >
          {t('tooltip')}
        </div>
      )}

      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          borderRadius: expanded ? 22 : 22,
          overflow: 'hidden',
          boxShadow: expanded
            ? '0 20px 48px rgba(61,53,48,0.32)'
            : '0 8px 24px rgba(61,53,48,0.22)',
          border: '2px solid var(--color-cream)',
          cursor: expanded ? 'default' : 'pointer',
          transition: 'border-radius 320ms cubic-bezier(0.23, 1, 0.32, 1), box-shadow 280ms ease-out',
          background: 'var(--color-bark)',
        }}
        onClick={!expanded ? expand : undefined}
      >
        <video
          ref={videoRef}
          src={VIDEO.src}
          poster={VIDEO.poster}
          autoPlay
          loop
          muted={muted}
          playsInline
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />

        {!expanded && (
          <div
            style={{
              position: 'absolute',
              left: 8,
              bottom: 8,
              width: 28,
              height: 28,
              borderRadius: '50%',
              background: 'rgba(61,53,48,0.55)',
              backdropFilter: 'blur(4px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <VolumeX aria-hidden size={14} color="var(--color-cream)" strokeWidth={2.2} />
          </div>
        )}

        {expanded && (
          <>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); collapse(); }}
              aria-label={t('closeAriaLabel')}
              className={`${CONTROL_CLASS} right-2`}
            >
              <X aria-hidden size={15} strokeWidth={2.2} />
            </button>
            <button
              type="button"
              onClick={() => changeMuted(!muted)}
              aria-label={t(muted ? 'unmuteAriaLabel' : 'muteAriaLabel')}
              className={`${CONTROL_CLASS} left-2`}
            >
              {muted
                ? <VolumeX aria-hidden size={15} strokeWidth={2.2} />
                : <Volume2 aria-hidden size={15} strokeWidth={2.2} />}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
