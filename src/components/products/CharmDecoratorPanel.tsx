'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { useTranslations } from 'next-intl'
import { DndContext, closestCenter } from '@dnd-kit/core'
import { SortableContext, horizontalListSortingStrategy, useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { Badge } from '@/components/ui/badge'
import type { ShopifyCharm } from '@/lib/shopify'
import { toCharmLetters } from '@/lib/charm-letters'
import { X } from 'lucide-react'
import { extractLetter } from '@/lib/collar3dSelection'
import { MAX_CHARMS, FREE_CHARMS, BORDER_COLOR, TEXT_PRIMARY, TEXT_SECONDARY, TEXT_MUTED, translateColorLabel } from '@/components/products/pdpConstants'
import { useCharmDecorator } from '@/components/products/CharmDecoratorContext'

const CHARM_TINTS = ['var(--color-blossom)', 'var(--color-sky)', 'var(--color-honey)', 'var(--color-blossom)', 'var(--color-sky)', 'var(--color-honey)']

// Per-letter colour swatches offered when tapping an individual charm slot on the Personalise tile —
// keys match products.configurator.colorFilters in the message dictionaries.
const CHARM_LETTER_COLOURS = [
  { key: 'blue', hex: '#B8D8F4' },
  { key: 'dark blue', hex: '#6B9FD4' },
  { key: 'pink', hex: '#F4B5C0' },
  { key: 'yellow', hex: '#F9E4A0' },
  { key: 'purple', hex: '#D4B8F4' },
]
const COLOR_FILTER_LABEL_KEYS: Record<string, string> = {
  blue: 'blue',
  'dark blue': 'darkBlue',
  pink: 'pink',
  yellow: 'yellow',
  purple: 'purple',
}

function SortableLetterSlot({
  id, index, charm, isActive, isCursorTarget, showExtraPrice, onClick, onRemove,
}: {
  id: string
  index: number
  /** Show the €3.99 pill on the first paid slot (only when the first charms are included with a collar). */
  showExtraPrice: boolean
  charm: ShopifyCharm | null
  isActive: boolean
  isCursorTarget: boolean
  onClick: () => void
  onRemove: () => void
}) {
  const t = useTranslations('products.charmDecorator')
  // Empty slots are not draggable, so characters can only be reordered among themselves (no gaps).
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id, disabled: !charm })
  const isLetter = charm?.category === 'letter'
  const hasCharm = !!charm
  const Tag = hasCharm ? 'button' : 'div'
  return (
    <div
      ref={setNodeRef}
      style={{
        position: 'relative', flex: '1 0 0', aspectRatio: '1 / 1',
        transform: CSS.Transform.toString(transform), transition,
        opacity: isDragging ? 0.5 : 1, touchAction: 'none',
      }}
    >
      {showExtraPrice && index === FREE_CHARMS && (
        <span
          aria-hidden="true"
          style={{
            position: 'absolute', top: -9, left: '50%', transform: 'translateX(-50%)', zIndex: 2,
            padding: '2px 6px', borderRadius: 999, background: 'var(--color-sage)',
            boxShadow: '0 1px 3px rgba(61,53,48,0.18)',
            color: 'var(--color-interactive-text)', fontSize: 9, fontWeight: 700, lineHeight: 1.4, whiteSpace: 'nowrap',
          }}
        >
          €3.99
        </span>
      )}
      <Tag
        {...attributes}
        {...listeners}
        type={hasCharm ? 'button' : undefined}
        onClick={onClick}
        aria-label={
          isLetter
            ? t('changeLetterColorAria', { letter: extractLetter(charm!.baseTitle) })
            : hasCharm
              ? t('changeCharmColorAria', { title: charm!.title })
              : t('pickLetterSlotAria', { n: index + 1 })
        }
        aria-pressed={hasCharm ? isActive : undefined}
        style={{
          width: '100%', height: '100%', borderRadius: 12, overflow: 'hidden',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: charm
            ? 'var(--color-surface-2)'
            : isCursorTarget
              ? 'rgba(168,213,162,0.18)'
              : `${CHARM_TINTS[index]}33`,
          transition: 'transform 150ms, background 150ms, border-color 150ms, box-shadow 150ms',
          transform: charm ? 'scale(1)' : 'scale(0.96)',
          border: isActive
            ? `2px solid ${TEXT_PRIMARY}`
            : isCursorTarget
              ? '2px solid var(--color-sage-dark)'
              : '2px solid transparent',
          boxShadow: isCursorTarget ? '0 0 0 3px rgba(168,213,162,0.18)' : 'none',
          padding: 0,
          cursor: charm ? 'grab' : 'pointer',
        }}
      >
        {charm?.image
          ? (
            <Image
              src={charm.image}
              alt={charm.title}
              width={48}
              height={48}
              style={{ width: '100%', height: '100%', objectFit: 'contain', pointerEvents: 'none' }}
            />
          )
          : (
            <span
              aria-hidden="true"
              style={{
                position: 'relative',
                width: 18,
                height: 3,
                borderRadius: 2,
                background: isCursorTarget ? 'transparent' : CHARM_TINTS[index],
              }}
            >
              {isCursorTarget ? (
                <span
                  aria-hidden="true"
                  className="animate-pulse"
                  style={{
                    position: 'absolute',
                    left: '50%',
                    top: '50%',
                    width: 2,
                    height: 20,
                    borderRadius: 999,
                    background: TEXT_PRIMARY,
                    transform: 'translate(-50%, -50%)',
                  }}
                />
              ) : null}
            </span>
          )}
      </Tag>
      {charm && (
        <button
          type="button"
          aria-label={t('removeCharmAria', { title: charm.title })}
          onClick={onRemove}
          className="absolute -right-1.5 -top-1.5 z-10 flex size-5 items-center justify-center rounded-full bg-bark text-cream shadow-sm"
        >
          <X className="size-3" aria-hidden="true" />
        </button>
      )}
    </div>
  )
}

/** Tabbed charm decorator — "Raidžių charmsai" (letter engraving) + "Kiti charmsai" (grid/search picker). Reads its selection from <CharmDecoratorProvider>. */
export function CharmDecoratorPanel({ title }: { title: string }) {
  const {
    state: { selectedCharms, selectedCharmCount, charmName, allCharms, mounted, freeCharmsIncluded = true },
    actions: {
      setCharmName: onCharmNameChange,
      recolourAt: onCharmColourAt,
      toggleCharm: onToggleCharm,
      reorder: onCharmReorder,
      requestMoreCharms: onNeedMoreCharms,
    },
    meta: { dndSensors },
  } = useCharmDecorator()
  const t = useTranslations('products.charmDecorator')
  const tPdp = useTranslations('products.pdp')
  const tConfigurator = useTranslations('products.configurator')
  const [charmTab, setCharmTab] = useState<'letters' | 'charms'>('letters')
  const [charmPickerQuery, setCharmPickerQuery] = useState('')
  const [charmPickerColor, setCharmPickerColor] = useState('')
  const pickerColorOptions = allCharms
    .filter((charm) => charm.category !== 'letter' && charm.color)
    .reduce<{ color: string, bg: string }[]>((options, charm) => (
      options.some((option) => option.color === charm.color) ? options : [...options, { color: charm.color, bg: charm.bg }]
    ), [])
  const [activeColourSlot, setActiveColourSlot] = useState<number | null>(null)
  const [activeIconCharmIndex, setActiveIconCharmIndex] = useState<number | null>(null)
  const [charmRowFocused, setCharmRowFocused] = useState(false)
  const [charmCursor, setCharmCursor] = useState(0)
  const charmNameInputRef = useRef<HTMLInputElement>(null)

  const syncCharmCursor = (el: HTMLInputElement | null) => {
    if (!el) return
    setCharmCursor(el.selectionStart ?? el.value.length)
  }

  const placeCharmCursor = (i: number) => {
    const el = charmNameInputRef.current
    if (!el) return
    const pos = Math.min(i, charmName.length)
    el.focus()
    el.setSelectionRange(pos, pos)
    setCharmCursor(pos)
  }

  useEffect(() => {
    setCharmCursor((pos) => Math.min(pos, charmName.length))
  }, [charmName])

  // Defaults to the most recently typed letter so step 2 (colour) appears as soon as one character exists,
  // even before the shopper explicitly taps a slot. An explicit tap can target ANY charm — letter or icon.
  const lastLetterIndex = selectedCharms.reduce((last, c, i) => (c?.category === 'letter' ? i : last), -1)
  const colourTargetIndex = activeColourSlot !== null && selectedCharms[activeColourSlot]
    ? activeColourSlot
    : (lastLetterIndex >= 0 ? lastLetterIndex : null)
  const colourTargetCharm = colourTargetIndex !== null ? selectedCharms[colourTargetIndex] ?? null : null

  // Icon charms (paw, heart, star, flower…) recolour via a shape match rather than the fixed letter
  // palette, since not every shape necessarily ships in all five letter colours.
  const iconColourOptionsFor = (target: ShopifyCharm | null) =>
    target?.category === 'icon' && target.shape
      ? Array.from(
          new Map(
            allCharms
              .filter((c) => c.category === 'icon' && c.shape === target.shape)
              .map((c) => [c.color || c.bg, c])
          ).values()
        )
      : []
  const colourTargetIconOptions = iconColourOptionsFor(colourTargetCharm)

  const activeIconCharm = activeIconCharmIndex !== null ? selectedCharms[activeIconCharmIndex] ?? null : null
  const activeIconColours = iconColourOptionsFor(activeIconCharm)

  const cursorSlotIndex = charmRowFocused ? Math.min(charmCursor, MAX_CHARMS - 1) : null

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 12 }}>
        <span style={{ fontSize: 15, fontWeight: 600, color: TEXT_PRIMARY }}>{title}</span>
        {freeCharmsIncluded ? (
          <Badge variant="sage">
            {selectedCharmCount
              ? t('charmsIncludedBadge', { count: Math.min(selectedCharmCount, FREE_CHARMS) })
              : tConfigurator('personaliseModal.free')}
          </Badge>
        ) : selectedCharmCount > 0 ? (
          <Badge variant="sage">{t('charmsCountBadge', { count: selectedCharmCount })}</Badge>
        ) : null}
      </div>

      {/* Tab switcher */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 12 }}>
        {(['letters', 'charms'] as const).map((tab) => {
          const active = charmTab === tab
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setCharmTab(tab)}
              style={{
                padding: '7px 16px', borderRadius: 999, border: 'none', cursor: 'pointer',
                fontSize: 13, fontWeight: 600, fontFamily: "'DM Sans', sans-serif",
                background: active ? TEXT_PRIMARY : 'rgba(61,53,48,0.07)',
                color: active ? 'var(--color-cream)' : TEXT_PRIMARY,
                transition: 'background 150ms, color 150ms',
              }}
            >
              {tab === 'letters' ? t('tabLetters') : t('tabIcons')}
            </button>
          )
        })}
      </div>

      {charmTab === 'letters' ? (
        <>
          <div
            role="group"
            aria-label={t('ariaGroupPickCharms')}
            onClick={() => charmNameInputRef.current?.focus()}
            style={{
              width: '100%', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 12,
              padding: 14, borderRadius: 12, cursor: 'text', position: 'relative',
              border: `2px solid ${charmRowFocused ? 'var(--color-sage)' : 'rgba(232,227,220,0.95)'}`,
              background: charmRowFocused ? 'rgba(255,255,255,0.92)' : 'rgba(255,255,255,0.72)',
              boxShadow: charmRowFocused ? '0 10px 24px rgba(168,213,162,0.12)' : 'none',
              outline: 'none',
              transition: 'border-color 150ms, box-shadow 150ms, background 150ms',
            }}
          >
            <span style={{ fontSize: 12, fontWeight: 500, color: TEXT_SECONDARY }}>{t('step1TypeLetters')}</span>
            <div style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 10, position: 'relative', marginTop: 8 }}>
            <input
              ref={charmNameInputRef}
              type="text"
              inputMode="text"
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="characters"
              spellCheck={false}
              maxLength={MAX_CHARMS}
              value={charmName}
              aria-label={t('typeLettersAriaLabel')}
              onChange={(e) => {
                const next = toCharmLetters(e.target.value).slice(0, MAX_CHARMS)
                onCharmNameChange(next)
                syncCharmCursor(e.target)
              }}
              onFocus={(e) => { setCharmRowFocused(true); syncCharmCursor(e.target) }}
              onBlur={() => setCharmRowFocused(false)}
              onSelect={(e) => syncCharmCursor(e.currentTarget)}
              onKeyUp={(e) => syncCharmCursor(e.currentTarget)}
              onClick={(e) => syncCharmCursor(e.currentTarget)}
              style={{
                position: 'absolute', inset: 0, width: '100%', height: '100%',
                opacity: 0, border: 'none', outline: 'none', padding: 0,
                background: 'transparent', cursor: 'text', pointerEvents: 'none',
              }}
            />
            {mounted ? (
              <DndContext sensors={dndSensors} collisionDetection={closestCenter} onDragEnd={onCharmReorder}>
                <SortableContext items={Array.from({ length: MAX_CHARMS }, (_, i) => `slot-${i}`)} strategy={horizontalListSortingStrategy}>
                  {Array.from({ length: MAX_CHARMS }, (_, i) => selectedCharms[i] ?? null).map((c, i) => (
                    <SortableLetterSlot
                      key={i}
                      id={`slot-${i}`}
                      index={i}
                      charm={c}
                      isActive={colourTargetIndex === i && !!c}
                      isCursorTarget={cursorSlotIndex === i}
                      showExtraPrice={freeCharmsIncluded}
                      onClick={() => {
                        placeCharmCursor(i)
                        if (c) setActiveColourSlot((s) => (s === i ? null : i))
                      }}
                      onRemove={() => {
                        if (!c) return
                        onToggleCharm(c)
                        setActiveColourSlot(null)
                        setActiveIconCharmIndex(null)
                      }}
                    />
                  ))}
                </SortableContext>
              </DndContext>
            ) : (
              Array.from({ length: MAX_CHARMS }, (_, i) => selectedCharms[i] ?? null).map((c, i) => {
                const isLetter = c?.category === 'letter'
                const hasCharm = !!c
                const isActive = colourTargetIndex === i && hasCharm
                const isCursorTarget = cursorSlotIndex === i
                const Tag = hasCharm ? 'button' : 'div'
                return (
                  <div key={i} style={{ position: 'relative', flex: '1 0 0', aspectRatio: '1 / 1' }}>
                    {i === FREE_CHARMS && (
                      <span
                        aria-hidden="true"
                        style={{
                          position: 'absolute', top: -9, left: '50%', transform: 'translateX(-50%)', zIndex: 2,
                          padding: '2px 6px', borderRadius: 999, background: 'var(--color-sage)',
                          boxShadow: '0 1px 3px rgba(61,53,48,0.18)',
                          color: 'var(--color-interactive-text)', fontSize: 9, fontWeight: 700, lineHeight: 1.4, whiteSpace: 'nowrap',
                        }}
                      >
                        €3.99
                      </span>
                    )}
                    <Tag
                      type={hasCharm ? 'button' : undefined}
                      onClick={() => {
                        placeCharmCursor(i)
                        if (hasCharm) setActiveColourSlot((s) => (s === i ? null : i))
                      }}
                      aria-label={
                        isLetter
                          ? t('changeLetterColorAria', { letter: extractLetter(c!.baseTitle) })
                          : hasCharm
                            ? t('changeCharmColorAria', { title: c!.title })
                            : t('pickLetterSlotAria', { n: i + 1 })
                      }
                      aria-pressed={hasCharm ? isActive : undefined}
                      style={{
                        width: '100%', height: '100%', borderRadius: 12, overflow: 'hidden',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        background: c
                          ? 'var(--color-surface-2)'
                          : isCursorTarget
                            ? 'rgba(168,213,162,0.18)'
                            : `${CHARM_TINTS[i]}33`,
                        transition: 'transform 150ms, background 150ms, border-color 150ms, box-shadow 150ms',
                        transform: c ? 'scale(1)' : 'scale(0.96)',
                        border: isActive
                          ? `2px solid ${TEXT_PRIMARY}`
                          : isCursorTarget
                            ? '2px solid var(--color-sage-dark)'
                            : '2px solid transparent',
                        boxShadow: isCursorTarget ? '0 0 0 3px rgba(168,213,162,0.18)' : 'none',
                        padding: 0,
                        cursor: 'pointer',
                      }}
                    >
                      {c?.image
                        ? (
                          <Image
                            src={c.image}
                            alt={c.title}
                            width={48}
                            height={48}
                            style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                          />
                        )
                        : (
                          <span
                            aria-hidden="true"
                            style={{
                              position: 'relative',
                              width: 18,
                              height: 3,
                              borderRadius: 2,
                              background: isCursorTarget ? 'transparent' : CHARM_TINTS[i],
                            }}
                          >
                            {isCursorTarget ? (
                              <span
                                aria-hidden="true"
                                className="animate-pulse"
                                style={{
                                  position: 'absolute',
                                  left: '50%',
                                  top: '50%',
                                  width: 2,
                                  height: 20,
                                  borderRadius: 999,
                                  background: TEXT_PRIMARY,
                                  transform: 'translate(-50%, -50%)',
                                }}
                              />
                            ) : null}
                          </span>
                        )}
                    </Tag>
                  </div>
                )
              })
            )}
            </div>
            {colourTargetIndex !== null && colourTargetCharm && (colourTargetCharm.category === 'letter' || colourTargetIconOptions.length > 0) && (
              <>
                <span style={{ fontSize: 12, fontWeight: 500, color: TEXT_SECONDARY }}>{t('step2ChooseColor')}</span>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {colourTargetCharm.category === 'letter' ? (
                  CHARM_LETTER_COLOURS.map(({ key, hex }) => {
                    const isActiveColour = colourTargetCharm.bg === hex
                    const label = tConfigurator(`colorFilters.${COLOR_FILTER_LABEL_KEYS[key]}`)
                    return (
                      <button
                        key={key}
                        type="button"
                        title={label}
                        aria-label={label}
                        aria-pressed={isActiveColour}
                        onClick={() => onCharmColourAt(colourTargetIndex, key)}
                        style={{
                          width: 28, height: 28, padding: 0, borderRadius: '50%', cursor: 'pointer',
                          background: hex,
                          border: isActiveColour ? '2px solid var(--color-sage-dark)' : '2px solid transparent',
                          transition: 'border-color 150ms',
                        }}
                      />
                    )
                  })
                ) : (
                  colourTargetIconOptions.map((charm) => {
                    const isActiveColour = colourTargetCharm.bg === charm.bg
                    return (
                      <button
                        key={charm.id}
                        type="button"
                        title={translateColorLabel(tPdp, charm.color)}
                        aria-label={translateColorLabel(tPdp, charm.color)}
                        aria-pressed={isActiveColour}
                        onClick={() => onCharmColourAt(colourTargetIndex, charm.bg)}
                        style={{
                          width: 28, height: 28, padding: 0, borderRadius: '50%', cursor: 'pointer',
                          background: charm.bg,
                          border: isActiveColour ? '2px solid var(--color-sage-dark)' : '2px solid transparent',
                          transition: 'border-color 150ms',
                        }}
                      />
                    )
                  })
                )}
                </div>
              </>
            )}
          </div>
          {selectedCharms.filter(Boolean).length >= MAX_CHARMS && (
            <button
              type="button"
              onClick={onNeedMoreCharms}
              style={{
                display: 'block', width: '100%', marginTop: 10, padding: '12px', borderRadius: 50,
                border: `1.5px solid ${BORDER_COLOR}`, background: 'var(--color-cream)', color: TEXT_PRIMARY,
                fontSize: 13, fontWeight: 600, cursor: 'pointer', textAlign: 'center',
              }}
            >
              {t('needMoreCharms')}
            </button>
          )}
        </>
      ) : (
        /* ── Charm picker tab ── */
        <div>
          {/* Selected slots preview */}
          <div style={{ display: 'flex', gap: 8, marginBottom: activeIconCharm ? 8 : 12 }}>
            {Array.from({ length: MAX_CHARMS }, (_, i) => selectedCharms[i] ?? null).map((c, i) => {
              const isActive = !!c && activeIconCharmIndex === i
              const Tag = c ? 'button' : 'div'
              return (
                <div key={i} style={{ position: 'relative', flex: '1 0 0', aspectRatio: '1 / 1' }}>
                  <Tag
                    type={c ? 'button' : undefined}
                    onClick={c ? () => setActiveIconCharmIndex((idx) => (idx === i ? null : i)) : undefined}
                    aria-label={c ? t('changeCharmColorAria', { title: c.title }) : undefined}
                    aria-pressed={c ? isActive : undefined}
                    style={{
                      width: '100%', height: '100%', borderRadius: 12, overflow: 'hidden',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      background: c ? 'var(--color-surface-2)' : `${CHARM_TINTS[i]}33`,
                      border: isActive ? '2px solid var(--color-sage-dark)' : c ? `2px solid ${TEXT_PRIMARY}` : '2px solid transparent',
                      transition: 'background 150ms, border-color 150ms',
                      padding: 0, cursor: c ? 'pointer' : 'default',
                    }}
                  >
                    {c?.image
                      ? <Image src={c.image} alt={c.title} width={48} height={48} style={{ width: '100%', height: '100%', objectFit: 'contain', pointerEvents: 'none' }} />
                      : <span aria-hidden="true" style={{ width: 18, height: 3, borderRadius: 2, background: CHARM_TINTS[i] }} />}
                  </Tag>
                  {c && (
                    <button
                      type="button"
                      aria-label={t('removeCharmAria', { title: c.title })}
                      onClick={() => {
                        onToggleCharm(c)
                        setActiveIconCharmIndex((idx) => (idx === i ? null : idx))
                      }}
                      style={{
                        position: 'absolute', top: 2, right: 2, width: 16, height: 16,
                        borderRadius: '50%', border: 'none', background: TEXT_PRIMARY,
                        color: 'var(--color-cream)', cursor: 'pointer', display: 'flex',
                        alignItems: 'center', justifyContent: 'center', padding: 0, fontSize: 10, lineHeight: 1,
                      }}
                    >×</button>
                  )}
                </div>
              )
            })}
          </div>

          {activeIconCharm && activeIconColours.length > 0 && (
            <div style={{ marginBottom: 12 }}>
              <span style={{ display: 'block', marginBottom: 8, fontSize: 12, fontWeight: 500, color: TEXT_SECONDARY }}>
                {t('chooseColorForCharm', { title: activeIconCharm.baseTitle })}
              </span>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {activeIconColours.map((charm) => {
                  const isActiveColour = activeIconCharm.bg === charm.bg
                  return (
                    <button
                      key={charm.id}
                      type="button"
                      title={translateColorLabel(tPdp, charm.color)}
                      aria-label={translateColorLabel(tPdp, charm.color)}
                      aria-pressed={isActiveColour}
                      onClick={() => onCharmColourAt(activeIconCharmIndex!, charm.bg)}
                      style={{
                        width: 28, height: 28, padding: 0, borderRadius: '50%', cursor: 'pointer',
                        background: charm.bg,
                        border: isActiveColour ? '2px solid var(--color-sage-dark)' : '2px solid transparent',
                        transition: 'border-color 150ms',
                      }}
                    />
                  )
                })}
              </div>
            </div>
          )}

          {/* Search */}
          <input
            type="search"
            value={charmPickerQuery}
            onChange={(e) => setCharmPickerQuery(e.target.value)}
            placeholder={t('searchPlaceholder')}
            style={{
              width: '100%', boxSizing: 'border-box', padding: '9px 12px', borderRadius: 10,
              border: `1.5px solid ${BORDER_COLOR}`, background: 'var(--color-surface-2)',
              color: TEXT_PRIMARY, fontSize: 13, outline: 'none', marginBottom: 10,
            }}
            onFocus={(e) => { e.target.style.borderColor = 'var(--color-sage)' }}
            onBlur={(e) => { e.target.style.borderColor = BORDER_COLOR }}
          />

          {/* Colour filter */}
          {pickerColorOptions.length > 1 && (
            <div className="hide-scrollbar mb-2.5 flex gap-2 overflow-x-auto" role="group" aria-label={t('step2ChooseColor')}>
              {[{ color: '', bg: '' }, ...pickerColorOptions].map(({ color, bg }) => {
                const active = charmPickerColor === color
                return (
                  <button
                    key={color || 'all'}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCharmPickerColor(color)}
                    className={`flex shrink-0 items-center gap-1.5 rounded-full py-1.5 pl-2 pr-3 text-[12px] font-medium transition-colors ${active ? 'bg-bark text-cream' : 'bg-bark/[0.07] text-bark hover:bg-bark/10'}`}
                  >
                    {bg ? <span aria-hidden="true" className="h-3.5 w-3.5 rounded-full" style={{ background: bg }} /> : null}
                    {color ? translateColorLabel(tPdp, color) : tConfigurator('extraCharmsModal.allColors')}
                  </button>
                )
              })}
            </div>
          )}

          {/* Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(68px, 1fr))', gap: 8, maxHeight: 260, overflowY: 'auto', paddingRight: 2 }}>
            {allCharms
              .filter((charm) => charm.category !== 'letter')
              .filter((charm) => !charmPickerQuery || charm.title.toLowerCase().includes(charmPickerQuery.toLowerCase()))
              .filter((charm) => !charmPickerColor || charm.color === charmPickerColor)
              .map((charm) => {
                const selectedIds = selectedCharms.filter(Boolean).map((c) => c!.id)
                const isSelected = selectedIds.includes(charm.id)
                const isFull = selectedIds.length >= MAX_CHARMS && !isSelected
                return (
                  <button
                    key={charm.id}
                    type="button"
                    title={charm.title}
                    disabled={isFull}
                    onClick={() => onToggleCharm(charm)}
                    style={{
                      minHeight: 78, borderRadius: 10, border: isSelected ? `2px solid ${TEXT_PRIMARY}` : '2px solid transparent',
                      background: 'var(--color-surface-2)', cursor: isFull ? 'not-allowed' : 'pointer',
                      padding: '8px 6px 7px', display: 'flex', flexDirection: 'column', alignItems: 'center',
                      justifyContent: 'center', gap: 4, opacity: isFull ? 0.3 : 1,
                      outline: 'none', transition: 'border-color 120ms, opacity 150ms',
                    }}
                  >
                    {charm.image
                      ? <Image src={charm.image} alt="" aria-hidden="true" width={34} height={34} style={{ width: 34, height: 34, objectFit: 'contain' }} />
                      : <span aria-hidden="true" className="font-display" style={{ width: 34, height: 34, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, color: charm.bg ?? 'rgba(61,53,48,0.75)', lineHeight: 1 }}>{charm.baseTitle.replace(/^(?:Letter|Raidė)\s+/i, '')}</span>}
                    <span style={{ fontSize: 10, fontWeight: 500, letterSpacing: '0.03em', textTransform: 'uppercase', color: 'rgba(61,53,48,0.6)', textAlign: 'center', lineHeight: 1.2, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{charm.baseTitle}</span>
                  </button>
                )
              })}
            {allCharms.filter((c) => c.category !== 'letter').filter((c) => !charmPickerQuery || c.title.toLowerCase().includes(charmPickerQuery.toLowerCase())).filter((c) => !charmPickerColor || c.color === charmPickerColor).length === 0 && (
              <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '24px 0', fontSize: 13, color: TEXT_MUTED }}>{t('noResults')}</div>
            )}
          </div>
          <span style={{ display: 'block', marginTop: 8, fontSize: 12, fontWeight: 500, color: TEXT_SECONDARY }}>
            {t('selectedCountLabel', { count: selectedCharms.filter(Boolean).length, max: MAX_CHARMS })}
          </span>
          {selectedCharms.filter(Boolean).length >= MAX_CHARMS && (
            <button
              type="button"
              onClick={onNeedMoreCharms}
              style={{
                display: 'block', width: '100%', marginTop: 10, padding: '12px', borderRadius: 50,
                border: `1.5px solid ${BORDER_COLOR}`, background: 'var(--color-cream)', color: TEXT_PRIMARY,
                fontSize: 13, fontWeight: 600, cursor: 'pointer', textAlign: 'center',
              }}
            >
              {t('needMoreCharms')}
            </button>
          )}
        </div>
      )}
    </div>
  )
}
