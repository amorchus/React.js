import "./App.css";
import Mensaje from "./Mensaje.js";

//CREAR COMPONENTES, q no son mas que funciones
// const Mensaje = () => {
//   return <h2>Esto es un mensaje de un modulo</h2>
// }
const Descripcion = () => {
  return (
    <p>
      {" "}
      Esta es la descripcion del modulo anterior donde puedo agregar lo que yo
      quiera y renderizarlo, es genial todo el texto que puedo escribir estos
      saltos de lineas en realidad no existen en el html
    </p>
  );
};

function App() {
  console.log("Trabajando en App de React");
  const mensaje = "Hola Seba desde App";
  const hoy = new Date();
  return (
    <div className="App">
      <h1>Mi Aplicacion con React</h1>
      <div>
        {mensaje}
        <br></br>
        {"Hoy es: " + hoy.toDateString()}
      </div>
      
      <Mensaje name="Sebastian Naya" color="Green"></Mensaje>

      <Descripcion />
    </div>
  );
}
/*const App = () => (
  <div>
    <p>Hello world</p>
  </div>
)*/

export default App;
