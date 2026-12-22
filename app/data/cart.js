import { reactive } from 'vue'

// One shared cart for the whole site. It empties when the page is reloaded.
export default reactive({
  items: [],
  maxQuantity: 72,

  // Find the same product in the same color and size
  find(item) {
    return this.items.find(
      (other) => other.id === item.id && other.color === item.color && other.size === item.size,
    )
  },

  add(item) {
    const existing = this.find(item)

    if (existing) {
      existing.quantity = Math.min(existing.quantity + item.quantity, this.maxQuantity)
    } else {
      this.items.push(item)
    }
  },

  remove(item) {
    this.items = this.items.filter((other) => other !== item)
  },

  count() {
    return this.items.reduce((total, item) => total + item.quantity, 0)
  },
})
