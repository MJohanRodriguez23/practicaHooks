import React, { use } from "react";
import { Link, useNavigate } from "react-router-dom";

function  HookUseNavigate() {
    const navigate = useNavigate();

    function GoRoute() {
        navigate('/useState');
    }

    return (
      <div className="container justify-content-center align-content-center vh-100">
            <div className="text-center">
                <h2>Ejemplos de useNavigate</h2>
                <div className="list-group">
                    <button onClick={GoRoute} className="btn-btn secundary">Ruta navegate a useState</button>
                    <Link to="/name-route" className="list-group-item">Ruta Ejemplo</Link>
                    <a href="/">Ir a home</a>
                    
                </div>
            </div>
        </div>
    );
  }

  export default HookUseNavigate;