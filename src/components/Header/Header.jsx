import React from 'react';
import { useTodo } from '../../context/TodoContext';
import './Header.css'; // On importe le style

const Header = () => {
    // Magie du Context : on récupère les variables calculées !
    const { nbTotalTaches, nbTachesNonFinies } = useTodo();

    return (
        <header className="app-header">
            <div className="header-title">
                <h1>Ma ToDo-List</h1>
            </div>
            
            <div className="header-stats">
                <div className="stat-box">
                    <span className="stat-number">{nbTotalTaches}</span>
                    <span className="stat-label">Tâches au total</span>
                </div>
                <div className="stat-box warning">
                    <span className="stat-number">{nbTachesNonFinies}</span>
                    <span className="stat-label">À faire (non finies)</span>
                </div>
            </div>
            
            {/* Le bouton Reset et le Camembert viendront s'ajouter ici plus tard */}
        </header>
    );
};

export default Header;