function Experiencia() {
  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>Mi Experiencia Realizando la Tarea</h2>

      <p>
        En este video explico cómo desarrollé esta aplicación usando React.
      </p>

      <div style={{ marginTop: "20px" }}>
    <iframe 
        width="560" 
        height="315" 
        src="https://www.youtube.com/embed/qy_WS36QwPQ"
        title="YouTube video player"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen>
    </iframe>
      </div>
    </div>
  );
}

export default Experiencia;