import { useContext } from 'react'
import { Link } from "react-router-dom";
import { StarWarsAPIContext } from '../context/StarWarsAPIContext';

function Navbar() {
	const { favorites } = useContext(StarWarsAPIContext); // Lo que se exporta del provider

	return (
		<nav className="swNavbar">
			<div className="swNavbarContainer">
				<Link to="/" className="swMain">
					INICIO
				</Link>
				<div className="swMain">
					<div className="dropdown">
						<a className="btn swMain dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
							FAVORITOS
						</a>
						<ul className="dropdown-menu swMain">
							{favorites.map((fav, index) => (
							<li key={index}>
								<Link to={`/${fav.resource}/${fav.uid}`}>
									<div className="swMain">{fav.name}</div>
								</Link>
							</li>
							))}
						</ul>
					</div>
				</div>
			</div>
		</nav>
	);
}

export default Navbar;