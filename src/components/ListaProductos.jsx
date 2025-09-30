import React from "react";
import Producto from "./Producto";

function ListaProductos({ setAlerta }) {
    const productos = [
        { nombre: "Jersey Yankees", precio: 1200, img: "/static/JerseyYankees.png" },
        { nombre: "Jersey Dodgers", precio: 1200, img: "/static/JerseyDodgers.png" },
        { nombre: "Jersey Red Sox", precio: 1200, img: "/static/JerseyBoston.png" },
        { nombre: "Gorra Yankees", precio: 1200, img: "/static/GorraYankees.png" },
        { nombre: "Gorra Dodgers", precio: 600, img: "/static/GorraDodgers.png" },
        { nombre: "Gorra Red Sox", precio: 1200, img: "/static/GorraBoston.png" },
    ];

    return (
        <div className="row">
            {productos.map((p, i) => (
                <Producto key={i} {...p} setAlerta={setAlerta} />
            ))}
        </div>
    );
}

export default ListaProductos;
