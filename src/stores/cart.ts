import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { CartItem, MenuItem, OrderType } from '@/data/types'

/** Unit price for a configured item: base + selected add-on prices. */
export function computeUnitPrice(item: MenuItem, addOns: string[]): number {
  let price = item.price
  for (const id of addOns) {
    const add = item.addOns.find((a) => a.id === id)
    if (add) price += add.price
  }
  return price
}

/** Stable key so identical configurations stack into one line. */
function lineKey(itemId: number, addOns: string[], note: string): string {
  const add = [...addOns].sort().join(',')
  return [itemId, add, note.trim().toLowerCase()].join('|')
}

export interface AddInput {
  item: MenuItem
  addOns: string[]
  note: string
  qty: number
}

export const useCartStore = defineStore(
  'fd-cart',
  () => {
    const items = ref<CartItem[]>([])
    const orderType = ref<OrderType>('balcao')
    /** code of the last placed order (so the UI can deep-link to /pedido/:code) */
    const lastOrderCode = ref<string | null>(null)

    function addConfigured({ item, addOns, note, qty }: AddInput) {
      const unitPrice = computeUnitPrice(item, addOns)
      const id = lineKey(item.id, addOns, note)
      const existing = items.value.find((i) => i.id === id)
      if (existing) {
        items.value = items.value.map((i) => (i.id === id ? { ...i, qty: i.qty + qty } : i))
      } else {
        const line: CartItem = {
          id,
          itemId: item.id,
          slug: item.slug,
          nameKey: item.slug,
          image: item.image,
          basePrice: item.price,
          addOns,
          note,
          qty,
          unitPrice,
        }
        items.value = [...items.value, line]
      }
    }
    function removeItem(id: string) {
      items.value = items.value.filter((i) => i.id !== id)
    }
    function setQty(id: string, qty: number) {
      items.value = items.value.map((i) => (i.id === id ? { ...i, qty: Math.max(1, qty) } : i))
    }
    function increment(id: string) {
      const i = items.value.find((x) => x.id === id)
      if (i) setQty(id, i.qty + 1)
    }
    function decrement(id: string) {
      const i = items.value.find((x) => x.id === id)
      if (i) setQty(id, i.qty - 1)
    }
    function clear() {
      items.value = []
    }
    function setOrderType(type: OrderType) {
      orderType.value = type
    }
    function setLastOrderCode(code: string | null) {
      lastOrderCode.value = code
    }

    const count = computed(() => items.value.reduce((s, i) => s + i.qty, 0))
    const subtotal = computed(() => items.value.reduce((s, i) => s + i.unitPrice * i.qty, 0))
    const total = computed(() => subtotal.value)

    return {
      items,
      orderType,
      lastOrderCode,
      addConfigured,
      removeItem,
      setQty,
      increment,
      decrement,
      clear,
      setOrderType,
      setLastOrderCode,
      count,
      subtotal,
      total,
    }
  },
  {
    persist: { key: 'fd-cart', pick: ['items', 'orderType', 'lastOrderCode'] },
  }
)
