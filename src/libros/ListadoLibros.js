import axios from 'axios';
import React, { useEffect, useState } from 'react'

export default function ListadoLibros() {

    const urlBase = "http://localhost:8080/libreria-app/libros";

    const [libros, setLibros] = useState([]);

    useEffect(() => {
        cargarLibros();
    }, []);

    const cargarLibros = async () => {
        const resultado = await axios.get(urlBase);
        console.log("Resultado cargar libros");
        console.log(resultado.data);
        setLibros(resultado.data);
    }

    return (
        <div className='container'>
            <div className='container text-center' style={{ margin: "30px" }}>
                <h3>Sistema Libreria</h3>
            </div>

            <table className="table table-hover table-striped aligned-middle">
                <thead className='table-dark'>
                    <tr>
                        <th scope="col">Id</th>
                        <th scope="col">ISBN</th>
                        <th scope="col">Nombre</th>
                        <th scope="col">Autor</th>
                        <th scope="col">Editorial</th>
                        <th scope="col">Año</th>
                        <th scope="col">Precio</th>
                    </tr>
                </thead>
                <tbody>

                    {
                        //iteramos el arreglo de libros
                        libros.map((libro, indice) => (

                            <tr key={indice}>
                                <th scope="row">{libro.id}</th>
                                <td>{libro.isbn}</td>
                                <td>{libro.nombre}</td>
                                <td>{libro.autor}</td>
                                <td>{libro.editorial}</td>
                                <td>{libro.anio}</td>
                                <td>{libro.precio}</td>
                            </tr>
                        ))

                    }
                </tbody>
            </table>
        </div>


    )
}
