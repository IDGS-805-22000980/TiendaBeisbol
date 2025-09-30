import React from "react";
import Swal from "sweetalert2";

const descuentoGlobal = 10;
const calcularDescuento = (precio, d) => precio - (precio * d) / 100;

function Producto({ nombre, precio, img }) {
    const precioConDescuento = calcularDescuento(precio, descuentoGlobal);

    const mostrarAlerta = () => {
        Swal.fire({
            title: "¡Producto agregado!",
            text: `Agregaste ${nombre} al carrito`,
            icon: "success",
            confirmButtonText: "Aceptar",
            confirmButtonColor: "#0d7dfdff",
        });
    };

    return (
        <div className="col-md-4">
            <div className="card shadow-sm">
                <img src={img} className="card-img-top" alt={nombre} />
                <div className="card-body">
                    <h5 className="card-title">{nombre}</h5>
                    <p className="card-text">Precio: ${precio} MXN</p>
                    <p className="text-success">Con descuento: ${precioConDescuento}</p>
                    <button className="btn btn-primary" onClick={mostrarAlerta}>
                        Agregar al carrito
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Producto;
