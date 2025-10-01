import React, { useState } from "react";

const PokemonDetails = (props) => {

  const { pname, pimage, plevel, pelement } = props.pinfo;


  return (
    <div>
      <hr />
      <h1>POKEMON DETAILS</h1>
      <hr />
      <h2>IMAGE: <img src={pimage} width={100} height={100} alt="test" /></h2>
      <h2>NAME: {pname}</h2>
      <h2>LEVEL: {plevel}</h2>
      <h2>ELEMENT: {pelement}</h2>
      <button onClick={props.onDelete}>DELETE</button>
      <button onClick={props.onEdit}>EDIT</button>
    </div>
  )
}
export default PokemonDetails
