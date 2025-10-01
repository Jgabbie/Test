import React, { useState } from "react";
import PokemonDetails from "./PokemonDetails";

const NewPokemon = () => {
    const [getPname, setPname] = useState("");
    const [getPimg, setPimg] = useState("");
    const [getPlevel, setPlevel] = useState(0);
    const [getPelement, setPelement] = useState("");

    const changePname = (text) => {
        setPname(text)
    }
    const changePimg = (text) => {
        setPimg(text)
    }
    const changePlevel = (text) => {
        setPlevel(text)
    }
    const changePelement = (text) => {
        setPelement(text)
    }

    const [getNewPokemon, setNewPokemon] = useState({});
    const [getAllPokemon, setAllPokemon] = useState([]);

    const createNewPokemon = () => {
        const theNewPokemon = {
            pname: getPname,
            pimage: getPimg,
            plevel: getPlevel,
            pelement: getPelement
        };

        const newSetofPokemon = [...getAllPokemon, theNewPokemon]
        setNewPokemon(theNewPokemon);
        setAllPokemon(newSetofPokemon);
    };

    const deleteInfo = (index) => {
        const updatedPokemonList = getAllPokemon.filter((_, i) => i !== index);
        setAllPokemon(updatedPokemonList);
    };

    const [isEditing, setIsEditing] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(null);

    const editInfo = (index) => {
        const pokemonToEdit = getAllPokemon[index]
        setPname(pokemonToEdit.pname)
        setPimg(pokemonToEdit.pimage)
        setPlevel(pokemonToEdit.plevel)
        setPelement(pokemonToEdit.pelement)
        setIsEditing(true)
        setCurrentIndex(index)
    }

    const updatePokemon = () => {
        const updatedPokemon = {
            pname: getPname,
            pimage: getPimg,
            plevel: getPlevel,
            pelement: getPelement
        };
        const updatedPokemonList = getAllPokemon.map((pokemon, index) =>
            index === currentIndex ? updatedPokemon : pokemon
        );
        setAllPokemon(updatedPokemonList);
        setIsEditing(false);
        setCurrentIndex(null);
        setPname("");
        setPimg("");
        setPlevel(0);
        setPelement("");
    };


    return (
        <>
            <h1 align="center" >POKEMON REGISTRATION FORM</h1>
            <hr />
            <div>POKEMON NAME: <input type="text" onChange={(e) => changePname(e.target.value)} /></div>
            <div>POKEMON IMAGE: <input type="text" onChange={(e) => changePimg(e.target.value)} /></div>
            <div>POKEMON LEVEL: <input type="number" onChange={(e) => changePlevel(e.target.value)} /></div>
            <div>POKEMON ELEMENT:
                <select onChange={(e) => changePelement(e.target.value)}>
                    <option value="" disabled>Select an element</option>
                    <option>FIRE</option>
                    <option>WATER</option>
                    <option>ROCK</option>
                    <option>GHOST</option>
                </select>
            </div>

            <div>
                {isEditing ? ( //Ternary Condition
                    <button onClick={updatePokemon}>UPDATE</button>
                ) : (
                    <button onClick={createNewPokemon}>CREATE</button>
                )}
                <button>CLEAR</button>
            </div>

            {
                getAllPokemon.map((element, index) => {
                    return (
                        <PokemonDetails key={index} pinfo={element} onDelete={() => deleteInfo(index)} onEdit={() => editInfo(index)}
                        />
                    )
                })
            }
        </>
    )
}

export default NewPokemon