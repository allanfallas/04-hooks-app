import React, { useEffect, useState } from 'react'

interface Pokemon {

    id: number;
    name: string;
    imageUrl: string;
}


interface Props {
    id: number;
}

const usePokemon = ({ id }: Props) => {

    const [pokemon, setpokemon] = useState<Pokemon | null>();
    const [isLoading, setisLoading] = useState(true);

    const getPokemonId = async (id: number) => {
        setisLoading(true);
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
        const data = await response.json();

        setpokemon({
            id: id,
            name: data.name,
            imageUrl: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`
        })
        setisLoading(false);
    }

    useEffect(() => {
        getPokemonId(id)
    }, [id]);


    return {
        pokemon,

        isLoading,
        formattedId: id.toString().padStart(3, '0')

    }


}

export default usePokemon
