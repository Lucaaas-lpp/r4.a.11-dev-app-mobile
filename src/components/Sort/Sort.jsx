import React from 'react';
import { useTodo } from '../../context/TodoContext';
import './Sort.css';

const Sort = () => {
    const { sortBy, setSortBy } = useTodo();

    return (
        <div className="sort-container">
            <span className="sort-label">Trier par :</span>
            
            <button 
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