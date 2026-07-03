const BASE_URL = import.meta.env.VITE_POLAR_API_BASE_URL
const API_KEY = import.meta.env.VITE_POLAR_API_KEY

const PRODUCT_IDS = [
  import.meta.env.VITE_POLAR_PRODUCT_ID_BASIC,
  import.meta.env.VITE_POLAR_PRODUCT_ID_STANDARD,
  import.meta.env.VITE_POLAR_PRODUCT_ID_PREMIUM,
]

const headers = {
  Authorization: `Bearer ${API_KEY}`,
  'Content-Type': 'application/json',
}

export async function fetchProducts() {
  const res = await fetch(`${BASE_URL}/v1/products/?limit=100`, { headers })
  if (!res.ok) throw new Error(`상품 조회 실패 (${res.status})`)
  const { items } = await res.json()

  const matched = []
  for (const product of items) {
    const idx = PRODUCT_IDS.indexOf(product.id)
    if (idx === -1) continue
    const price = product.prices?.[0]
    if (!price) continue
    matched.push({
      productId: product.id,
      priceId: price.id,
      name: product.name,
      description: product.description ?? '',
      amount: price.price_amount,
      currency: price.price_currency,
      recommended: product.id === import.meta.env.VITE_POLAR_PRODUCT_ID_STANDARD,
      order: idx,
    })
  }

  return matched.sort((a, b) => a.order - b.order)
}

export async function createCheckout(priceId) {
  const successUrl = `${window.location.origin}/success?checkout_id={CHECKOUT_ID}`
  const res = await fetch(`${BASE_URL}/v1/checkouts/`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ product_price_id: priceId, success_url: successUrl }),
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.detail ?? `결제 세션 생성 실패 (${res.status})`)
  }
  const data = await res.json()
  return data.url
}
