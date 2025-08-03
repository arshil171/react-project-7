import axios from 'axios'
import React, { useEffect, useState } from 'react'

const App = () => {
  const [crypto, setCrypto] = useState([])

  async function getData() {
    let data = await axios.get("https://api.coingecko.com/api/v3/coins/markets?vs_currency=INR")
     console.log(data.data)
    setCrypto(data.data)

  }

  useEffect(() => {
    getData()
  }, [])
  return (
    <div>
      <h1 className='text-[40px] mt-[20px] flex justify-center text-red-400'> Popular Cryptocurrencies Table</h1>
      <table className=' mt-[50px]' >

        <thead>
          <tr className='bg-gray-500 h-[45px] text-white'>
            <th className="w-[60px] border bg-gray-500 text-white">No.</th>
            <th className="w-[160px] border">Currency Name</th>
            <th className='w-[110px] border'>Preview</th>
            <th className='w-[110px] border'>Symbol</th>
            <th className='w-[160px] border'>Total Supply </th>
            <th className='w-[160px] border'>Current price</th>
            <th className='w-[160px] border'>Market cap</th>
            <th className='w-[160px] border'>All-Time-High</th>
            <th className='w-[160px] border'>All-Time-Low</th>
            <th className='w-[160px] border'>market_cap_rank</th>
            <th className='w-[160px] border'>High_24h</th>
          </tr>
        </thead>
        <tbody>
        
           {crypto && crypto.map((item , index)=>{
             return(
               
                 <tr key={index} className='border ' >
                      <td className='border text-center'>{index +1}</td>
                      <td className='border  text-center'>{item.name}</td>
                      <td className='h-[70px] flex justify-center items-center' ><img src={item.image} alt="" className='w-[70px] h-[70px]' /></td>
                      <td className='border text-center'>{item.symbol}</td>
                      <td className='border text-center'>{item.total_supply}</td>
                      <td className='border text-center'>{item.current_price}</td>
                      <td className='border text-center'>{item.market_cap}</td>
                      <td className='border text-center'>{item.ath}</td>
                      <td className='border text-center'>{item.atl}</td>
                      <td className='border text-center'>{item.market_cap_rank}</td>
                      <td className='border text-center'>{item.high_24h}</td>
                </tr>
               
             )
           })}

        </tbody>
      </table>
      
    </div>
  )
}

export default App