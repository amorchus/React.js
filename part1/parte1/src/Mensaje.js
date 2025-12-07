const Mensaje = (props) => {
  console.log(props);
  return (
    <h2 style={{ color: props.color }}>
      Hola soy {props.name} aprendiendo React.Js
    </h2>
  );
};

export default Mensaje;
