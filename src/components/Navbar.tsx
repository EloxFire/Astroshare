import { routes } from '../helpers/routes';
import '../styles/components/navbar.scss';
import { useState } from 'react';

const Navbar = () => {
	const [isOpen, setIsOpen] = useState(false);
	return (
		<header id={"navbar"}>
			<a href={routes.home.path} aria-label="Astroshare, accueil" className="logo-link">
				<img src="/images/logos/logo_white.png" alt="Logo Astroshare" className="logo" />
			</a>

			<nav id={"navbar-links"} className={`links ${isOpen ? 'open' : ''}`} aria-label="Navigation principale">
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
				<button className="cta-download mobile" onClick={() => window.open(routes.appstore.path, '_blank')}>
					Télécharger l'app
				</button>
			</nav>

			<div className="navbar-actions">
				<button className="cta-download desktop" onClick={() => window.open(routes.appstore.path, '_blank')}>
					Télécharger l'app
				</button>
				<button
					className={"menu-toggle"}
					aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
					aria-expanded={isOpen}
					aria-controls={"navbar-links"}
					onClick={() => setIsOpen(v => !v)}
				>
					{isOpen ? (
						<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
							<path d="M18 6 6 18" />
							<path d="m6 6 12 12" />
						</svg>
					) : (
						<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
							<path d="M4 12h16" />
							<path d="M4 6h16" />
							<path d="M4 18h16" />
						</svg>
					)}
				</button>
			</div>
		</header>
	);
};

export default Navbar;
