import { useContext, useState } from 'react'
import { Link } from "react-router-dom";
import { StarWarsAPIContext } from '../context/StarWarsAPIContext';

function PlanetsCard() {
    const { items, getPlanets, addFavorites } = useContext(StarWarsAPIContext); // Lo que se exporta del provider
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="cardsContainer">
            <h1 onClick={() => {
                setIsOpen(!isOpen);
                if (!isOpen && items.films.length === 0) {
                    getPlanets()
                }
            }
            }>
                PLANETAS {isOpen ? null : "(Click para mostrar)"}
            </h1>
            {isOpen ? (
                items.planets.map((data) => (
                    <div key={data.uid} className="cardContent">
                        <div>
                            <Link to={`/planets/${data.uid}`}>
                                <div className="cName">{data.name}</div>
                            </Link>
                            <div className="cardImg"></div>
                            <button onClick={() => addFavorites(data, "films")}>Añadir a Favoritos</button>
                        </div>
                    </div>
                ))
            ) : null}
        </div>
    )
}

export default PlanetsCard;