import styles from './SearchBar.module.css'

function SearchBar() {
  return (
    <div className={styles.search}>
      <input type="text" placeholder="Search expense - Jaise: Chai" />
    </div>
  )
}

export default SearchBar
