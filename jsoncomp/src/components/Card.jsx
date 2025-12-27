import React from "react";

const Card=(props)=>{

    // ye props object he andar key value pair me data hoga jo apan ne iske parent se attribute and value ke roop me bheja he 


    return(
        <div className="bg-orange-400 w-60 h-70 flex flex-col justify-center items-center">
            <h3 className=" font-bold text-black-700">Name: {props.merikey}</h3>

            {/* yaha par props object ke andar ki key ko access karke uske respect me jo data he use access kar rahe he  */}

            <h2 className=" font-bold text-black-700">Age: {props.age}</h2>
            <h4 className=" font-bold text-black-700">Gender: {props.gender}</h4>
            <h4 className=" font-bold text-black-700">City: {props.city}</h4>
        </div>
    )
}
export default Card