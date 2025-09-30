import React, { useState } from "react";
import Header from "./components/Header";
import ListaProductos from "./components/ListaProductos";
import Footer from "./components/Footer";

function App() {
  const [alerta, setAlerta] = useState("");

  return (
    <div>
      <Header />
      {alerta && (
        <div className="alert alert-success alert-dismissible fade show" role="alert">
          {alerta}
          <button type="button" className="btn-close" onClick={() => setAlerta("")}></button>
        </div>
      )}
      <ListaProductos setAlerta={setAlerta} />
      <Footer />
    </div>
  );
}

export default App;
