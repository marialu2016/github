import React, { useState, useEffect } from 'react'


function Contenido() {
//Esta primera parte sería de useEffect solo.
  /*useEffect(()=> {return console.log("Hola Mundo desde useEffect")},[])
  return (
    <div>Contenido</div>
  )
 
const [contador, setContador] = useState(0); 
useEffect(() => { 
console.log(`El contador cambió: ${contador}`); 
}, [contador]); // se ejecuta cada vez que cambia "contador" 

//Al montar: leer valor guardado.
useEffect(()=> {
  const guardado = localStorage.getItem("contador");
  if (guardado !== null){
    setContador(Number(guardado));
  }
},[]);//Solo una vez (montaje).
// Cada vez que cambia: guardar en localStorage
  useEffect(() => {
    localStorage.setItem("contador", String(contador));
    console.log(`El contador cambió: ${contador}`);
  }, [contador]);
  //Cuando cambia actualizar el título de la pestaña
  useEffect(()=>{ const tituloOriginal = document.title;
    document.title = `Contador: ${contador}`;
    return ()=>{
      document.title = tituloOriginal;
    }
  })
return ( 
<div> 
<p>Valor actual: {contador}</p> 
<button onClick={() => setContador(contador + 1)}>Sumar</button> 
</div> 
); 
} */
/*const [mensaje, setMensaje] = useState("Esperando el café...");
const [cargando, setCargando] = useState(false);

  // función que devuelve una promesa
  const prepararCafe = () => {
    setCargando(true);
    setMensaje("Preparando café... ☕");

    const promesa = new Promise((resolve, reject) => {
      setTimeout(() => {
        const exito = Math.random() > 0.3; // 70% de éxito
        if (exito) resolve("✅ Café listo para servir");
        else reject("❌ Se rompió la máquina de café");
      }, 2000); // tarda 2 segundos
    });

    promesa
      .then((msg) => setMensaje(msg))
      .catch((err) => setMensaje(err))
      .finally(() => setCargando(false));
  };

  return (
    <div>
      <h2>Promesas — Ejemplo en la App</h2>
      <p>{mensaje}</p>
      <button onClick={prepararCafe} disabled={cargando}>
        {cargando ? "Preparando..." : "Preparar café"}
      </button>
    </div>
  );
}*/

  /*const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelado = false; // prevención simple

    async function cargar() {
      setLoading(true); setError("");
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!res.ok) throw new Error("HTTP " + res.status);
        const data = await res.json();
        if (!cancelado) setUsuarios(data);
      } catch (e) {
        if (!cancelado) setError(String(e.message ?? e));
      } finally {
        if (!cancelado) setLoading(false);
      }
    }

    cargar();
    return () => { cancelado = true; }; // limpieza
  }, []); // 👈 solo al montar

  if (loading) return <p>Cargando...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h3>Usuarios (GET)</h3>
      <ul>
        {usuarios.map(u => <li key={u.id}>{u.name}</li>)}
      </ul>
    </div>
  );*/
  /* const [cafes, setCafes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function cargarCafes() {
      try {
        const res = await fetch("https://api.sampleapis.com/coffee/hot");
        if (!res.ok) throw new Error("Error al cargar los cafés");
        const data = await res.json();
        setCafes(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    cargarCafes();
  }, []); // se ejecuta solo al montar

  if (loading) return <p>Cargando menú...</p>;
  if (error) return <p>❌ {error}</p>;

  return (
    <div style={estilos.contenedor}>
      <h2>☕ Menú de Café</h2>
      <div style={estilos.grid}>
        {cafes.map((cafe) => (
          <div key={cafe.id} style={estilos.card}>
            <img
              src={cafe.image}
              alt={cafe.title}
              style={estilos.img}
            />
            <h3>{cafe.title}</h3>
            <p style={estilos.desc}>{cafe.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const estilos = {
  contenedor: {
    textAlign: "center",
    fontFamily: "sans-serif",
    padding: "20px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px",
    marginTop: "20px",
  },
  card: {
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "10px",
    background: "#fff",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
  img: {
    width: "100%",
    borderRadius: "8px",
  },
  desc: {
    fontSize: "0.9em",
    color: "#444",
  },

*/
<h2>Contenido</h2>
};
export default Contenido