// Demo products. Replace these with your own, or load them from an API later.
const pink = '#ffc0cb'
const green = '#17a34a'
const yellow = '#ffc107'
const purple = '#7a00ff'
const red = '#ff4842'
const blue = '#1890ff'
const black = '#000000'
const white = '#ffffff'

export default [
  { id: 1, name: 'Chic Ballet Flats', price: 25.18, label: 'sale', colors: [purple] },
  { id: 2, name: 'Cozy Winter Boots', price: 76.24, oldPrice: 76.24, colors: [red, blue] },
  {
    id: 3,
    name: 'Beach Sandals',
    price: 64.55,
    oldPrice: 64.55,
    colors: [pink, green, yellow, purple, black],
  },
  { id: 4, name: 'Durable Work Boots', price: 93.68, colors: [yellow, purple] },
  {
    id: 5,
    name: 'Premium Dress Shoes',
    price: 53.37,
    oldPrice: 53.37,
    colors: [pink, green, yellow, purple],
  },
  { id: 6, name: 'Fashion Ankle Boots', price: 92.87, colors: [yellow, purple] },
  { id: 7, name: 'Urban Explorer Sneakers', price: 83.74, oldPrice: 83.74, colors: [red, blue] },
  {
    id: 8,
    name: 'Classic Leather Loafers',
    price: 97.14,
    label: 'new',
    colors: [blue, pink],
    // Optional: more photos for the product page. Without this, the page shows /products/<id>.webp
    images: [
      '/products/8-main.webp',
      '/products/8.webp',
      '/products/13.webp',
      '/products/15.webp',
      '/products/11.webp',
      '/products/1.webp',
      '/products/10.webp',
      '/products/17.webp',
    ],
  },
  { id: 9, name: 'Sophisticated Brogues', price: 56.61, colors: [pink, green, yellow, purple] },
  { id: 10, name: 'Sporty Trail Runners', price: 72.75, colors: [green, yellow, purple] },
  { id: 11, name: 'Comfy Running Shoes', price: 52.17, label: 'sale', colors: [yellow, purple] },
  {
    id: 12,
    name: 'Luxurious Moccasins',
    price: 79.81,
    oldPrice: 79.81,
    colors: [purple, black, white],
  },
  { id: 13, name: 'Mountain Trekking Boots', price: 68.71, label: 'new', colors: [pink, green] },
  { id: 14, name: 'Casual Slip-On Sneakers', price: 98.42, colors: [pink, green] },
  {
    id: 15,
    name: 'Elegance Stiletto Heels',
    price: 85.21,
    oldPrice: 85.21,
    label: 'new',
    colors: [green, yellow, purple],
  },
  { id: 16, name: 'Waterproof Hiking Boots', price: 60.98, colors: [yellow, purple] },
  { id: 17, name: 'Stylish Wedge Heels', price: 77.32, colors: [yellow, purple, black] },
  { id: 18, name: 'Trendy Platform Sneakers', price: 47.44, colors: [purple] },
  { id: 19, name: 'Lightweight Training Shoes', price: 60.62, colors: [red, blue] },
  { id: 20, name: 'Vintage Oxford Shoes', price: 43.84, oldPrice: 43.84, colors: [red, blue] },
]
