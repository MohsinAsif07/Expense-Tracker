import styles from './FilterButtons.module.css'

function FilterButtons() {
  return (
    <div className={styles.filters}>
      <button className={styles.active}>All</button>
      <button>Income</button>
      <button>Expense</button>
      <button>Food</button>
      <button>Transport</button>
      <button>Bills</button>
    </div>
  )
}

export default FilterButtons
