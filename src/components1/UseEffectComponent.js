import React, { useEffect, useState } from 'react'

const suggestionMaster = [
    "laptop",
    "mobile",
    "phone"
];


const someFunc = ()=>10

export default function UseEffectComponent() {

    const [recommendation, setRecommendation] = useState([])
    const [search, setSearch]=useState("");

    useEffect(()=>{
      setRecommendation(suggestionMaster.filter((elem)=>{return elem.includes(search)}))
      return ()=>{
         
      }
    },[search]);

  return (
    <div>
      <input value={search} onChange={(e)=>setSearch(e.target.value)}/>
    {
        recommendation.map((element,index)=><div key={index}>{index} .{element}</div>)
    }
    </div>
  )
}
