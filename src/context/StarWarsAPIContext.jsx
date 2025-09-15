//En el context se guarda la "lógica", es decir las funciones y datos que luego se van a compartir con los demás componentes
import { createContext, useState, useEffect } from 'react';

// Se define el nombre del contexto
export const StarWarsAPIContext = createContext();

// Se define el Context Provider
function StarWarsAPIContextProvider({ children }) {
    const [items, setItems] = useState({
        people: [],
        films: [],
        planets: [],
        vehicles: []
    });
    const [loading, setLoading] = useState(true);
    const [favorites, setFavorites] = useState([]);
    // const [peopleItem, setPeopleItem] = useState([])

    async function addFavorites(item, resource) {
        if (!favorites.find(fav => fav.uid === item.uid && fav.resource === resource)) {
            setFavorites([...favorites, {
                name: item.name,
                uid: item.uid,
                resource: resource
            }]);
        }
    }
    console.log(favorites);

    async function getDetails(resource, id) {
        const response = await fetch(`https://www.swapi.tech/api/${resource}/${id}`)
        const data = await response.json();
        return data;
    }

    async function getPeople() {
        const response = await fetch("https://www.swapi.tech/api/people/");
        const data = await response.json();
        setItems({
            ...items,
            people: data.results
        })
        // console.table(data.results)
        console.log(data.results)
        // console.log(data.results.map(person => person.name));
    };

    async function getFilms() {
        const response = await fetch("https://www.swapi.tech/api/films/");
        const data = await response.json();
        setItems({
            ...items,
            films: data.result
        })
        // console.table(data.results)
        console.log(data.result)
        // console.log(data.results.map(person => person.name));
    };

    async function getPlanets() {
        const response = await fetch("https://www.swapi.tech/api/planets/");
        const data = await response.json();
        setItems({
            ...items,
            planets: data.results
        })
        // console.table(data.results)
        console.log(data.results)
    };

    async function getSpecies() {
        const response = await fetch("https://www.swapi.tech/api/species/");
        const data = await response.json();
        setItems(data.results)
        // console.table(data.results)
        // console.log(data.results)
        // console.log(data.results.map(person => person.name));
    };

    async function getStarships() {
        const response = await fetch("https://www.swapi.tech/api/starhips/");
        const data = await response.json();
        setItems(data.results)
        // console.table(data.results)
        // console.log(data.results)
        // console.log(data.results.map(person => person.name));
    };

    async function getVehicles() {
        const response = await fetch("https://www.swapi.tech/api/vehicles/");
        const data = await response.json();
        setItems(data.results)
        // console.table(data.results)
        // console.log(data.results)
        // console.log(data.results.map(person => person.name));
    };

    return (
        <StarWarsAPIContext.Provider value={{ items, getDetails, getPeople, getFilms, getPlanets, getStarships, getVehicles, getSpecies, loading, setLoading, addFavorites, favorites }}>
            {children}
        </StarWarsAPIContext.Provider>
    )
}
export default StarWarsAPIContextProvider;
