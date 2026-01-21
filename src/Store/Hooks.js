import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setRestaurantData } from "./app";
 export function useGetRestaurantData() {
  const [data , setData] =useState(restaurantData)

  const dispatch = useDispatch();
  const restaurantData = useSelector((state) => state.app.restaurantData);
  async function getData() {
    let apiData = await fetch("https://mocki.io/v1/b0ed27cf-5681-4804-beaa-f5bb7044a3e6");

    let jsonData =  await apiData.json()
    return jsonData.restaurants;
  
    
  }

  useEffect(() => {
    if (restaurantData.length !== 0) return;
   const data =  getData();

   dispatch(setRestaurantData([data]))
  }, [restaurantData]);
  return data;
}
