import { useState, useEffect, useContext } from 'react';
import { StarWarsAPIContext } from '../context/StarWarsAPIContext';
import { useParams } from 'react-router-dom'

function DetailedCard() {
    const { getDetails } = useContext(StarWarsAPIContext); // Lo que se exporta del provider
    const { resource, id } = useParams();  // ---> useParams permite acceder a los parámetros dinámicos de la URL
    const [itemDetails, setItemDetails] = useState(null);

    useEffect(() => {
        getDetails(resource, id).then(setItemDetails);
    }, [resource, id, getDetails]);
    console.log(itemDetails)
    console.log(resource) // ------------------------------------FILTRAR POR TYPE (IF TYPE=FILM ESTRUCTURA HTML DE FILM)


    if (itemDetails) {
        switch (resource) {
            case "people":
                return (
                    <div className="detailedCardContainer">
                        <div className="detailedCardImg"></div>
                        <div className="detailedCardContent">
                            <p>Name: {itemDetails.result.properties.name == "R2-D2" ? 
                            (itemDetails.result.properties.name +" (ALIAS ''Arturito'')") :
                             (itemDetails.result.properties.name)}
                            </p>
                            <p>Birth Year: {itemDetails.result.properties.birth_year}</p>
                            <p>Gender: {itemDetails.result.properties.gender}</p>
                            <p>Skin Color: {itemDetails.result.properties.skin_color}</p>
                            <p>Hair Color: {itemDetails.result.properties.hair_color}</p>
                            <p>Height: {itemDetails.result.properties.height} cm.</p>
                            <p>Weight: {itemDetails.result.properties.mass} kgs.</p>
                        </div>
                    </div>
                );
                break;
            case "films":
                return (
                    <div className="detailedCardContainer">
                        <div className="detailedCardImg"></div>
                        <div className="detailedCardContent">
                            <p>Title: {itemDetails.result.properties.title}</p>
                            <p>Directed by: {itemDetails.result.properties.director}</p>
                            <p>Release Date: {itemDetails.result.properties.release_date}</p>
                            <p>Episode: {itemDetails.result.properties.episode_id}</p>
                            <p className="openingCrawl">Sinopsis: {itemDetails.result.properties.opening_crawl}</p>
                        </div>
                    </div>
                );
                break;
            case "planets":
                return (
                    <div className="detailedCardContainer">
                        <div className="detailedCardImg"></div>
                        <div className="detailedCardContent">
                            <p>Name: {itemDetails.result.properties.name}</p>
                            <p>Diameter: {itemDetails.result.properties.diameter}</p>
                            <p>Population: {itemDetails.result.properties.population}</p>
                            <p>Terrain: {itemDetails.result.properties.terrain}</p>
                            <p>Climate: {itemDetails.result.properties.climate}</p>
                            <p>Gravity: {itemDetails.result.properties.gravity}</p>
                        </div>
                    </div>
                );
                break;
        }
    };
}

export default DetailedCard;

// <h2>{itemDetails.result.properties.name}</h2>