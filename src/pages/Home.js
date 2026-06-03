function Home() {
  return (
    <div
      style={{
        height: "100vh",
        background: "linear-gradient(135deg, #1e3c72, #2a5298)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
      }}
    >
      <div
        style={{
          background: "white",
          color: "#333",
          padding: "30px",
          borderRadius: "15px",
          textAlign: "center",
          width: "300px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
        }}
      >
        <img
          src="/foto.jpeg"
          alt="mi foto"
          style={{
            width: "120px",
            height: "120px",
            borderRadius: "50%",
            marginBottom: "15px",
            border: "3px solid #2a5298",
          }}
        />

        <h2 style={{ margin: "10px 0" }}>Mayelin Mireya</h2>
        <p><strong>Apellido:</strong> Segura Osoria</p>
        <p><strong>Correo:</strong> seguramayelin7@gmail.com</p>
      </div>
    </div>
  );
}

export default Home;