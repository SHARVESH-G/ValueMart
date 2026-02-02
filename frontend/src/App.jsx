import React from 'react'
import Navbar from './components/navbar/navbar'
import ProductCard from './components/productCard/productCard'
import { products } from './datas/AADummyDatas'
import ProductDisplay from './components/productDisplay/productDisplay'
import ProductCarousel from './components/productCarousel/productCarousel'

const App = () => {
  const productse = products
  return (
    <div>
      <Navbar/>
      <ProductCarousel products={productse}/>
      <ProductDisplay products={productse}/>
    </div>
  )
}

export default App