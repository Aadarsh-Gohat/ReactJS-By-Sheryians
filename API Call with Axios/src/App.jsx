import axios from "axios";
import React, { useState } from "react";

const App =()=>
{

const [data,setData]=useState([])




  const cal = async() => {

     const dex = await axios.get('https://picsum.photos/v2/list');

      setData(dex.data)

      
    console.log(dex.data[0])

    // yaha par dex jo he wo ek object jike andar 5 key value pairs he jese har js object me hote he , use to first key he uska naam he Data , is data key ko use karke is key ke respect me wo value he use use kar rahe he , par wo value he yaha par wo bhi ek array he 30 items ka , or wo items bhi objects he , matlab 30 object he array of object he data key ki value me , or fir ek object ke andar ek person ki detail he ,isliye ek data key ki value ke andar 30 objects ka array he or har object me ek person ki detail he jise ham . lagakar access kar rahe he 

  }






  return(
    <><div className="my-3 bg-blue-900 flex flex-col justify-center items-center "> 
    
    <h1 className=" my-3 rounded-xl w-100 h-15 flex  justify-center items-center bg-cyan-600 text-2xl" onClick={cal}> DATA FROM API </h1>


{data.map((obj,ind)=>{



   return <div className="my-5  rounded-xl bg-black text-blue-300 w-full px-5 py-5 "> 

   {obj.author} 
   <img src="obj.url" alt="" />
   {obj.width}
    </div>




})}


    
    



    
    </div>
    
    </>
  )
}

export default App