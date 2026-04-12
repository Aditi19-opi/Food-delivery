import React from 'react'
import './home.css'
import Header from '../../components/header/Header'
import Explore from '../../components/menu/Explore'
import { useState } from 'react'
import FoodDisplay from '../../components/display/FoodDisplay'
import AppDownload from '../../components/appdownload/AppDownload'



const Home = () => {
  const [category, setcategory] = useState('All')

  return (
    <div>
      <Header/>
      <Explore category={category} setcategory={setcategory}/>
      <FoodDisplay category={category}/>
      <AppDownload/>
    </div>
  )
}

export default Home