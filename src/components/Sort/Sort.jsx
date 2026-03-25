import React from 'react';
import { useTodo } from '../../context/TodoContext';
import './Sort.css';

const Sort = () => {
    const { sortBy, setSortBy } = useTodo();

    return (
        /* On utilise 'sort-container' pour l'effet de barre creusée */
        <div className="sort-container">
            <span className="sort-label">Trier par :</span>
            
            <button 
                /* On ajoute 'sort-button' à tous les boutons pour l'effet 3D */
                className={`sort-button ${sortBy === 'title' ? 'active' : ''}`} 
                onClick={() => setSortBy('title')}
            >
                Nom
            </button>
            
            <button 
                className={`sort-button ${sortBy === 'date_creation' ? 'active' : ''}`} 
                onClick={() => setSortBy('date_creation')}
            >
                Création
            </button>
            
            <button 
                className={`sort-button ${sortBy === 'date_echeance' ? 'active' : ''}`} 
                onClick={() => setSortBy('date_echeance')}
            >
                Échéance
            </button>
        </div>
    );
};

export default Sort;