import React, { useEffect, useState } from 'react'

function About() {
  const [mensaje, setMensaje]=useState("");
  useEffect(()=>
  {console.log("El componente About se montó");
   setMensaje("👋 Bienvenido a la página de Quienes Somos");
  
  return ()=>{
    console.log("El componente Quienes Somos se desmontó");
};
}, []);
return(
  <div>
    <h1>Quienes somos</h1>
    <p>{mensaje}</p>
  </div>
)
}
export default About;