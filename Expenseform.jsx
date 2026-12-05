import styles from './ExpenseForm.module.css'

function ExpenseForm() {
  return (
    <div className={styles.form}>
      <h3>Add Expense</h3>
      <input type="text" placeholder="Title - Jaise: Chai" className={styles.input} />
      <input type="number" placeholder="Amount - Jaise: 500" className={styles.input} />
      <select className={styles.input}>
        <option>Food</option>
        <option>Transport</option>
        <option>Bills</option>
        <option>Shopping</option>
        <option>Income</option>
        <option>Other</option>
      </select>
      <textarea placeholder="Description - Jaise: Office ke liye" className={styles.input} rows="3"></textarea>
      <button className={styles.btn}>Add Expense</button>
    </div>
  )
}

export default ExpenseForm
