import type { OrderLine } from '@/data/types'

/** Minimal translate signature compatible with vue-i18n's `t`. */
export type TranslateFn = (key: string, fallback?: string) => string

/**
 * Build a short, localized "bacon · cheddar" description for a cart line or
 * order line from its selected add-ons. Add-ons map to menu.addons.<id>.
 */
export function describeConfig(t: TranslateFn, addOns: string[]): string {
  return addOns.map((id) => t(`menu.addons.${id}`, id)).join(' · ')
}

export function describeLine(t: TranslateFn, line: Pick<OrderLine, 'addOns'>): string {
  return describeConfig(t, line.addOns)
}
