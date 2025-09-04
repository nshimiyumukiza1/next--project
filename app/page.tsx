import React from 'react'
import ProductCard from './component/ProductCard'
// import Head from './Head'

const page = () => {
  return (
    <div>
      <h1>hello! are you ok?</h1>
      {/* <Head name ="gwiza" age={20} isAdmin = {false }/> */}
      <a href="/users">User</a>
      <ProductCard />
    </div>
  )
}

export default page
