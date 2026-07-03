import styles from './SuccessPage.module.css'

export default function SuccessPage() {
  const checkoutId = new URLSearchParams(window.location.search).get('checkout_id')

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.icon}>✓</div>
        <h1 className={styles.title}>결제 완료!</h1>
        <p className={styles.message}>구매해주셔서 감사합니다.</p>
        {checkoutId && (
          <p className={styles.orderId}>주문 ID: {checkoutId}</p>
        )}
        <a href="/" className={styles.button}>홈으로 돌아가기</a>
      </div>
    </div>
  )
}
