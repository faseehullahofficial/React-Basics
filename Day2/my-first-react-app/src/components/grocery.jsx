import React from 'react'
import groceryProductsData from './grocery-products'
import './grocery.css'


const GroceryCard = () => {
  return (
    <div>
      <div className="main-groceryproducts-div">
      <h1>Grocery Products</h1>
    <div className="product-list">
      {groceryProductsData.map((gproduct) => (

        <div key={gproduct.id} className="product-card">``
        <div className="products-image">
          <img  src={gproduct.image} alt={gproduct.title} />
</div>
          <h2>{gproduct.title}</h2>
      <button>Add to Cart</button>


          <p>Price: PKR  {gproduct.price} /= </p>
        </div>
      ))}
    </div>
    </div>
    </div>
  )
}

export default GroceryCard
