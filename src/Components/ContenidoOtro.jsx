import  {useState, useEffect } from 'react'

function ContenidoOtro() {
const [characters, setCharacters] = useState([])
useEffect(()=>{
  fetch('https://rickandmortyapi.com/api/character')
  .then(res => res.json() )//tengo que parsear la respuesta con el método json
  //.then(res => console.log(res))
  .then(res => setCharacters(res.data.results))
},[])

 
  return (
    <div>
      <h2>Personajes</h2>
      {
        characters.map( (element) =>{
          return(
            <div>
              <h2>{element.name}</h2>
            </div>
          )
        })
      }
    </div>
  )

} 
export default ContenidoOtro