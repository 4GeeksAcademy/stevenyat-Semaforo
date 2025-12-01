import React from "react";
import { useState } from "react";

const TrafficLight = () => {

	const [color, setColor] = useState("");
	const [isPurpleOn, setIsPurpleOn] = useState(false);
	const colores = ["red","yellow","green","purple"]
	// const darClick = () => {
	// 	const indiceActual = colores.indexOf(color);
	// 	const siguienteIndice = (indiceActual + 1) % colores.length;
	// 	setColor(colores[siguienteIndice]);
  	// };

	return <div className="container-fluid pt-0 p-4">
		<div className="container-fluid bg-dark" style={{ width: "10px", height: "60px" }}> </div>
		<div className="container-fluid bg-dark p-4 rounded-4" style={{ width: "fit-content", height: "fit-content" }}>
			<div class="btn-group-vertical d-flex align-items" role="group" aria-label="Basic mixed styles example">
				<button
					onClick={() => setColor(colores[0])}
					type="button"
					class={"btn btn-danger my-2 rounded-circle " + (color == "red" ? "onred" : "")}
					style={{ width: "40px", height: "40px" }}>
				</button>
				<button
					onClick={() => setColor(colores[1])}
					type="button"
					class={"btn btn-warning my-2 rounded-circle " + (color == "yellow" ? "onyellow" : "")}
					style={{ width: "40px", height: "40px" }}>
				</button>
				<button
					onClick={() => setColor(colores[2])}
					type="button"
					class={"btn btn-success my-2 rounded-circle " + (color == "green" ? "ongreen" : "")}
					style={{ width: "40px", height: "40px" }}>
				</button>
				{isPurpleOn && <button
					onClick={() => setColor(colores[3])}
					type="button"
					class={"btn btn-purple my-2 rounded-circle " + (color == "purple" ? "onpurple" : "")}
					style={{ width: "40px", height: "40px" }}>
				</button>}
			</div>
		</div>
		<div class="mt-5 d-flex justify-content-center" role="group" aria-label="Basic mixed styles example">
			<button 
				onClick={() => setIsPurpleOn(!isPurpleOn)} 
				type="button" 
				class="btn btn-dark btn-lg mx-2">
					{isPurpleOn ? (<i class="fa-solid fa-circle-minus"></i>) : (<i class="fa-solid fa-circle-plus"></i>)}
			</button>
			<button 
				onClick={() => setColor (colores[Math.floor(Math.random() * 4)])}
				type="button" 
				class="btn btn-dark btn-lg mx-2">
					<i class="fa-solid fa-arrows-rotate"></i>
			</button>
		</div>
	</div>
};

export default TrafficLight;