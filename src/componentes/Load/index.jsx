
import React from "react";
import './load.css';

export default function Load({ texto }) {


    return (
        <div className="modal-load">

            <div className="load-caixa">
                <div className="loader"></div>
                <div className="loader-texto">{texto}</div>
            </div>

        </div>
    )
}