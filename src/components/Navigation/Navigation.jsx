import React from 'react';
import { useTodo } from '../../context/TodoContext';
import './Navigation.css';

const Navigation = () => {
    const { viewMode, setViewMode } = useTodo();

    return (
        <div className="nav-container">
            <button 
                className={`nav-btn ${viewMode === 'taches' ? 'active' : ''}`}
                onClick={() => setViewMode('taches')}
            >
                Mes Tâches
            </button>
            <button 
                className={`nav-btn ${viewMode === 'dossiers' ? 'active' : ''}`}
                onClick={() => setViewMode('dossiers')}
            >
                Mes Dossiers
            </button>
        </div>
    );
};

export default Navigation;