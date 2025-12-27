import React from "react";
import Options from "./Options";

const Header =()=>{
    return(

        <nav className='w-full h-20 px-5 bg-red-400 flex items-center justify-between'>
            <h1 className="text-2xl font-bold text-emerald-200  ">LOGO</h1>
            <Options/>
        </nav>

        

    )
}
export default Header