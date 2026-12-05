import styles from './Header.module.css'

function Header() {
  return (
    <div className={styles.header}>
      <h1>Expense Tracker</h1>
      <p>Apna paisa, apna hisaab</p>
    </div>
  )
}

export default Header
