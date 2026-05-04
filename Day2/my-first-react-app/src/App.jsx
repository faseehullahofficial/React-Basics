
import './App.css'
import Header from './components/header.jsx'
// import productsData from './components/products.jsx'
import Card from './components/card.jsx'

import GroceryCard from './components/grocery.jsx'

const App = () => {
  console.log(Card)
  return (
    
<>
      <Header />
      <Card />
      <Card />
      <GroceryCard />
      </>
     
  )
}

export default App
