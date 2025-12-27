import React from "react";
import Card from "./components/Card";

const App=()=>{

  const dat=[
  {
    "name": "Alice Johnson",
    "age": 28,
    "gender": "Female",
    "city": "New York"
  },
  {
    "name": "Marcus Chen",
    "age": 34,
    "gender": "Male",
    "city": "San Francisco"
  },
  {
    "name": "Elena Rodriguez",
    "age": 25,
    "gender": "Female",
    "city": "Madrid"
  },
  {
    "name": "Kenji Sato",
    "age": 42,
    "gender": "Male",
    "city": "Tokyo"
  },
  {
    "name": "Sarah Miller",
    "age": 31,
    "gender": "Female",
    "city": "London"
  }
]
  return(
    <>
    <h1 className="bg-red-500">Heading</h1>
    <div className=" flex gap-5">
    {dat.map((temp)=>{

      return <Card merikey={temp.name} age={temp.age} gender={temp.gender} city={temp.city}/>
          // is card ke andar apan jo bhi attribute apne man se banakar bhej rahe he wo card component me object ke andar key value ki tarha recieve honge attribute ka naam uski key hogi or uske andar ki value uski value hogi jese ;-  name  yaha key he and   temp.name yah par value he 
    }
  )

    }
    </div>
    </>
  )
}
export default App;
