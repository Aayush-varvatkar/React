import React, { useEffect, useState } from 'react'
import axios from "axios"

const App = () => {
  const [productData, setProductData] = useState([]);
  const [searchData, setSearchData] = useState(null)
  const [scrollY, setScrollY] = useState(null)


  let getProduct = async() => {
    let res = await axios.get("https://fakestoreapi.com/products")
    setProductData(res.data)
  }
  useEffect(()=>{
    getProduct()
  },[])

  let filteredData = () => {
    let result = productData.filter((val)=>{
      return val.title.toLowerCase().includes(searchData.toLowerCase())
    })
    console.log(result);
    setProductData(result);
  }


  // Debouncing

  useEffect(()=>{
    if(!searchData) return   // to prevent the initial fallsy value..

    let timeout = setTimeout(()=> {
      filteredData();
    },700)

    return () => clearTimeout(timeout)
  },[searchData])




  // Throttling

  let throttle = true;
  useEffect(() => {
    let handleScroll = () => {
      if (throttle) return;
      throttle = true;
      console.log("scroll triggered...");
      setScrollY(window.scrollY);

      setTimeout(() => {
        throttle = false;
      }, 10000);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div>

      <input 
        style={{padding: "10px 30px" }} type="text" placeholder='Search' 
        onChange={(e)=>{setSearchData(e.target.value)}}
      />

      {productData.map((elem)=>{
        return <h1 key={elem.id}>{elem.title}</h1>
      })}
      
    </div>
  )
}

export default App