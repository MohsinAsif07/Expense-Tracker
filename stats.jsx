import styles from './Stats.module.css'

function Stats() {
  return (
    <div className={styles.stats}>
      <div className={styles.card + ' ' + styles.green}>
        <p>Total Income</p>
        <h2>Rs. 50,000</h2>
      </div>
      <div className={styles.card + ' ' + styles.red}>
        <p>Total Expense</p>
        <h2>Rs. 6,000</h2>
      </div>
      <div className={styles.card + ' ' + styles.blue}>
        <p>Balance</p>
        <h2>Rs. 44,000</h2>
      </div>
    </div>
  )
}

export default Stats
