import { useContext, useState } from 'react'
import { Link } from "react-router-dom";
import { StarWarsAPIContext } from '../context/StarWarsAPIContext';


function PeopleCard() {
    const { items, getPeople, addFavorites } = useContext(StarWarsAPIContext); // Lo que se exporta del provider
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="cardsContainer">
            <h1 onClick={() => {
                setIsOpen(!isOpen);
                if (!isOpen && items.people.length === 0) {
                    getPeople()
                }
            }
            }> 
                Personajes {isOpen ? null : "(Click para mostrar)"}
            </h1>
            {isOpen ? (
                items.people.map((data) => (
                    <div key={data.uid} className="cardContent">
                        <div>
                            <Link to={`/people/${data.uid}`}>
                                <div className="cName">{data.name}</div>
                            </Link>
                            <div className="cardImg"></div>
                            <button onClick={() => addFavorites(data, "people")}>Añadir a Favoritos</button>
                        </div>
                    </div>
                ))
            ) : null}
        </div>
    )
}

export default PeopleCard;
