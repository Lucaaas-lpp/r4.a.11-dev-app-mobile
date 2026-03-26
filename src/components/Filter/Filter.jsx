import React from 'react';
import { useTodo } from '../../context/TodoContext';
import './Filter.css';

const Filter = () => {
    const { filterStatus, setFilterStatus, dossiers, selectedFolders, setSelectedFolders } = useTodo();

    const filtresStatut = ['En cours', 'Terminées', 'Toutes'];

    const toggleFolder = (folderId) => {
        if (selectedFolders.includes(folderId)) {
            setSelectedFolders(selectedFolders.filter(id => id !== folderId));
        } else {
            setSelectedFolders([...selectedFolders, folderId]);
        }
    };

    return (
        <div className="filter-container">
            <div className="filter-group">
                <span className="filter-label">Statut :</span>
                {filtresStatut.map(filtre => (
                    <button 
                        key={filtre}
                        className={`filter-button ${filterStatus === filtre ? 'active' : ''}`}
                        onClick={() => setFilterStatus(filtre)}
                    >
                        {filtre}
                    </button>
                ))}
            </div>

            <div className="filter-group" style={{ borderLeft: '2px solid rgba(58,26,107,0.1)', paddingLeft: '15px' }}>
                <span className="filter-label">Dossiers :</span>
                {dossiers.map(dossier => {
                    const isSelected = selectedFolders.includes(dossier.id);
                    return (
                        <button 
                            key={dossier.id}
                            style={isSelected ? { backgroundColor: dossier.color, color: 'white' } : {}}
                            className={`filter-button ${isSelected ? 'folder-active' : ''}`}
                            onClick={() => toggleFolder(dossier.id)}
                        >
                            {dossier.title}
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

export default Filter;