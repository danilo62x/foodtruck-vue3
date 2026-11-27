import { defineStore } from 'pinia'
import { ref } from 'vue'
import { MENU_ITEMS, photoUrl } from '@/data/menu'
import { ORDERS, TRUCK_STOPS, nextStatus } from '@/data/orders'
import type { CartItem, MenuItem, Order, OrderType, TruckStop } from '@/data/types'

const img = (seed: string) => photoUrl(seed, 0)

export interface PlaceOrderInput {
  customer: string
  type: OrderType
  lines: CartItem[]
  total: number
}

let itemSeq = 1000
let orderSeq = 151
let senhaSeq = 44

export const useShopStore = defineStore(
  'fd-data',
  () => {
    const items = ref<MenuItem[]>(MENU_ITEMS)
    const orders = ref<Order[]>(ORDERS)
    const stops = ref<TruckStop[]>(TRUCK_STOPS)

    function addItem(data: Omit<MenuItem, 'id' | 'image' | 'addOns' | 'soldOut'>): MenuItem {
      const id = ++itemSeq
      const item: MenuItem = {
        ...data,
        id,
        image: img(data.slug || `item${id}`),
        soldOut: false,
        addOns: [],
      }
      items.value = [item, ...items.value]
      return item
    }
    function updateItem(id: number, patch: Partial<MenuItem>) {
      items.value = items.value.map((i) => (i.id === id ? { ...i, ...patch } : i))
    }
    function toggleAvailable(id: number) {
      items.value = items.value.map((i) => (i.id === id ? { ...i, available: !i.available } : i))
    }
    function toggleSoldOut(id: number) {
      items.value = items.value.map((i) => (i.id === id ? { ...i, soldOut: !i.soldOut } : i))
    }
    function removeItem(id: number) {
      items.value = items.value.filter((i) => i.id !== id)
    }

    /** Advance an order to the next status (recebido → preparando → pronto → entregue). */
    function advanceOrderStatus(code: string) {
      orders.value = orders.value.map((o) => {
        if (o.code !== code) return o
        const next = nextStatus(o.status)
        return next ? { ...o, status: next } : o
      })
    }
    /** Place a new order from the cart; assigns code + senha (call number). */
    function placeOrder(input: PlaceOrderInput): Order {
      const code = `FD-${++orderSeq}`
      const senha = ++senhaSeq
      const order: Order = {
        code,
        senha,
        type: input.type,
        status: 'recebido',
        customer: input.customer || 'Cliente',
        lines: input.lines.map((l) => ({
          itemId: l.itemId,
          nameKey: l.nameKey,
          qty: l.qty,
          unitPrice: l.unitPrice,
          addOns: l.addOns,
          note: l.note,
        })),
        total: input.total,
        createdAt: new Date().toISOString(),
        etaMinutes: input.type === 'retirada' ? 18 : 12,
      }
      orders.value = [order, ...orders.value]
      return order
    }

    function updateStop(id: number, patch: Partial<TruckStop>) {
      stops.value = stops.value.map((s) => (s.id === id ? { ...s, ...patch } : s))
    }

    function reset() {
      items.value = MENU_ITEMS
      orders.value = ORDERS
      stops.value = TRUCK_STOPS
    }

    return {
      items,
      orders,
      stops,
      addItem,
      updateItem,
      toggleAvailable,
      toggleSoldOut,
      removeItem,
      advanceOrderStatus,
      placeOrder,
      updateStop,
      reset,
    }
  },
  {
    persist: { key: 'fd-data' },
  }
)
