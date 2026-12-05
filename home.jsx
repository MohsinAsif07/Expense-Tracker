import Header from '../../components/Header/Header.jsx'
import Stats from '../../components/Stats/Stats.jsx'
import ExpenseForm from '../../components/ExpenseForm/ExpenseForm.jsx'
import SearchBar from '../../components/SearchBar/SearchBar.jsx'
import FilterButtons from '../../components/FilterButtons/FilterButtons.jsx'
import ExpenseCard from '../../components/ExpenseCard/ExpenseCard.jsx'
import styles from './Home.module.css'

function Home() {
  const expenses = [
    { id: 1, title: 'Chai', amount: 200, category: 'Food', type: 'Expense', date: '5 Dec 2026', desc: 'Office ke liye chai' },
    { id: 2, title: 'Salary', amount: 50000, category: 'Income', type: 'Income', date: '1 Dec 2026', desc: 'December salary' },
    { id: 3, title: 'Petrol', amount: 1500, category: 'Transport', type: 'Expense', date: '4 Dec 2026', desc: 'Bike ka petrol' },
    { id: 4, title: 'Lunch', amount: 800, category: 'Food', type: 'Expense', date: '5 Dec 2026', desc: 'Dost ke sath lunch' },
    { id: 5, title: 'Electric Bill', amount: 3500, category: 'Bills', type: 'Expense', date: '3 Dec 2026', desc: 'December bill' },
  ]

  return (
    <div className={styles.container}>
      <Header />
      <Stats />
      <ExpenseForm />
      <SearchBar />
      <FilterButtons />
      <div className={styles.list}>
        {expenses.map((item) => (
          <ExpenseCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  )
}

export default Home
