import { useEffect, useState } from "react";

function ScrollProgress() {

  const [scroll,setScroll]=useState(0);

  useEffect(()=>{

    const handleScroll=()=>{

      const total=document.documentElement.scrollHeight-window.innerHeight;

      const progress=(window.scrollY/total)*100;

      setScroll(progress);

    };

    window.addEventListener("scroll",handleScroll);

    return()=>window.removeEventListener("scroll",handleScroll);

  },[]);

  return(

    <div

      style={{

        position:"fixed",

        top:0,

        left:0,

        width:`${scroll}%`,

        height:"4px",

        background:"#8B5CF6",

        zIndex:9999,

        transition:"0.15s"

      }}

    />

  )

}

export default ScrollProgress;