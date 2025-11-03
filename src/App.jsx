import React, { useEffect } from 'react'
import './App.css'
import { useState } from 'react'
import axios from 'axios'

const App = () => {
  let [products, setproducts] = useState([])
  let [visibleCount, setVisibleCount] = useState(10)
  let [error, seterror] = useState("")

  useEffect(() => {

    let fetchproducts = async () => {
      try {
        let res = await axios.get('https://fakestoreapi.com/products')
        setproducts(res.data)

      } catch (error) {
        seterror("failed to fetch data")
      }
    }
    fetchproducts()

  }, [])


  let showMore = () => {
    setVisibleCount((prev) => prev + 10);
  }
  let visibleproducts = products.slice(0, visibleCount)
  console.log(visibleproducts)

  return (
    <div className='main'>
      <h1 className='shop-title'>React Shop</h1>
      {error && <p> {error}</p>}
      <div className='products-container'>
        {visibleproducts.map((product) => (
          <div key={products.id} className='product-card' >
            <img src={product.image} alt={product.title} />
            <h3>{product.title}</h3>
            <p className='category'>{product.category}</p>
            <p className='price'>${product.price}</p>
          </div>
        ))}

      </div>
      {visibleCount < products.length && (
        <button onClick={showMore} className='show-more-btn'>
          {''}ShowMore</button>
      )}
    </div>
  )
}

export default App
