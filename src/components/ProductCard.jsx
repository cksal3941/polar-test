import { useState } from 'react'
import { createCheckout } from '../api/polar'
import styles from './ProductCard.module.css'

export default function ProductCard({ priceId, name, description, amount, currency, recommended }) {
  const [loading, setLoading] = useState(false)

  const formattedPrice = new Intl.NumberFormat('ko-KR', {
    style: 'currency',
    currency: (currency ?? 'krw').toUpperCase(),
  }).format(amount)

  async function handleCheckout() {
    setLoading(true)
    try {
      const url = await createCheckout(priceId)
      window.location.href = url
    } catch (err) {
      alert(`오류: ${err.message}`)
      setLoading(false)
    }
  }

  return (
    <div className={`${styles.card} ${recommended ? styles.recommended : ''}`}>
      {recommended && <span className={styles.badge}>추천</span>}
      <h2 className={styles.name}>{name}</h2>
      <p className={styles.description}>{description}</p>
      <p className={styles.price}>{formattedPrice}</p>
      <button className={styles.button} onClick={handleCheckout} disabled={loading}>
        {loading ? '처리 중...' : '결제하기'}
      </button>
    </div>
  )
}
