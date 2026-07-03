import { useState, useEffect } from 'react'
import ProductCard from './ProductCard'
import { fetchProducts } from '../api/polar'
import styles from './ProductList.module.css'

export default function ProductList() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p className={styles.status}>상품을 불러오는 중...</p>
  if (error) return <p className={styles.status}>오류: {error}</p>

  return (
    <section className={styles.section}>
      <h1 className={styles.title}>상품을 선택해주세요</h1>
      <div className={styles.grid}>
        {products.map((product) => (
          <ProductCard key={product.priceId} {...product} />
        ))}
      </div>
    </section>
  )
}
