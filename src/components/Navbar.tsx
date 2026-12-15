import { routes } from '../helpers/routes';
import '../styles/components/navbar.scss';
import { useState } from 'react';

const Navbar = () => {
	const [isOpen, setIsOpen] = useState(false);
	return (
		<div id={"navbar"}>
			<img src="/images/logos/logo_white.png" alt="Logo Astroshare" className="logo" />
			<button
				className={"menu-toggle"}
				aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
				aria-expanded={isOpen}
				aria-controls={"navbar-links"}
				onClick={() => setIsOpen(v => !v)}
			>
				Menu
			</button>
			<nav id={"navbar-links"} className={`links ${isOpen ? 'open' : ''}`}>
				<ul>
					{
						Object.keys(routes).map((key) => {
							if(!routes[key as keyof typeof routes].navbarVisible) return null;
							return (
								<li key={key}>
									<a href={routes[key as keyof typeof routes].path} onClick={() => setIsOpen(false)}>
										{routes[key as keyof typeof routes].label}
									</a>
								</li>
							)
						})
					}
				</ul>
			</nav>
			<button className="cta-download" onClick={() => window.open(routes.appstore.path, '_blank')}>
					Télécharger l'app
				</button>
		</div>
	);
};

export default Navbar;
