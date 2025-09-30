import React from "react";

const titulo = "Tienda de Béisbol";

function Header() {
    const saludar = () => {
        alert("Bienvenido a la tienda de béisbol!");
    };

    return (
        <nav className="navbar navbar-dark bg-dark mb-4">
            <div className="container-fluid">
                <span className="navbar-brand mb-0 h1">{titulo}</span>
                <button className="btn btn-outline-light" onClick={saludar}>
                    Saludar
                </button>
            </div>
        </nav>
    );
}

export default Header;
