import styles from './ExpenseCard.module.css'

function ExpenseCard({ item }) {
  return (
    <div className={styles.card}>
      <div className={styles.top}>
        <div>
          <h3>{item.title}</h3>
          <p className={styles.desc}>{item.desc}</p>
          <p className={styles.meta}>{item.category} • {item.date}</p>
        </div>
        <div className={styles.right}>
          <span className={item.type === 'Income' ? styles.income : styles.expense}>
            {item.type === 'Income' ? '+' : '-'} Rs. {item.amount}
          </span>
          <span className={styles.badge}>{item.type}</span>
        </div>
      </div>
      <div className={styles.actions}>
        <button className={styles.edit}>Edit</button>
        <button className={styles.delete}>Delete</button>
      </div>
    </div>
  )
}

export default ExpenseCard
