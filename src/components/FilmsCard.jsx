import { useContext, useState } from 'react'
import { Link } from "react-router-dom";
import { StarWarsAPIContext } from '../context/StarWarsAPIContext';

function FilmsCard() {
    const { items, getFilms, addFavorites } = useContext(StarWarsAPIContext); // Lo que se exporta del provider
    const [isOpen, setIsOpen] = useState(false);


    return (
        <div className="cardsContainer">
            <h1 onClick={() => {
                setIsOpen(!isOpen);
                if (!isOpen && items.films.length === 0) {
                    getFilms()
                }
            }
            }>
                Películas {isOpen ? null : "(Click para mostrar)"}
            </h1>
            {isOpen ? (
                items.films.map((data) => (
                    <div key={data.uid} className="cardContent">
                        <div>
                            <Link to={`/films/${data.uid}`}>
                                <div className="cName">{data.properties.title}</div>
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

export default FilmsCard;