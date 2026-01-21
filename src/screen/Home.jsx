import React from 'react'
import { useGetRestaurantData } from '../Store/Hooks'

const Home = () => {
  useGetRestaurantData();
  return (
    <div>Home</div>
  )
}

export default Home