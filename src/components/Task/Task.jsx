import React, { useState } from 'react';
import { useTodo } from '../../context/TodoContext';
import './Task.css';

const Task = ({ tache }) => {
    const { getDossiersForTache, modifierTache, supprimerTache } = useTodo();
    
    const [isComplet, setIsComplet] = useState(false);
    
    const dossiersDeLaTache = getDossiersForTache(tache.id);
    const dossiersAAfficher = isComplet ? dossiersDeLaTache : dossiersDeLaTache.slice(0, 2);

    const [isEditing, setIsEditing] = useState(false);
    
    const [editTitle, setEditTitle] = useState(tache.title);
    const [editDateEcheance, setEditDateEcheance] = useState(tache.date_echeance);
    const [editDescription, setEditDescription] = useState(tache.description);

    const handleSave = () => {
        modifierTache(tache.id, {
            title: editTitle,
            date_echeance: editDateEcheance,
            description: editDescription
        });
        setIsEditing(false);
    };

    const handleCancel = () => {
        setEditTitle(tache.title);
        setEditDateEcheance(tache.date_echeance);
        setEditDescription(tache.description);
        setIsEditing(false);
    };

    return (
        <div className={`task-card ${isComplet ? 'complet' : 'simple'}`}>
            <div className="task-header">
                {isEditing ? (
                    <div className="task-info" style={{ width: '100%' }}>
                        <input 
                            type="text" 
                            className="task-edit-input task-edit-title" 
                            value={editTitle} 
                            onChange={(e) => setEditTitle(e.target.value)} 
                        />
                        <input 
                            type="date" 
                            className="task-edit-input" 
                            value={editDateEcheance} 
                            onChange={(e) => setEditDateEcheance(e.target.value)} 
                        />
                    </div>
                ) : (
                    <div className="task-info">
                        <h3>{tache.title}</h3>
                        <span className="task-date">Échéance : {tache.date_echeance}</span>
                    </div>
                )}
                
                {!isEditing && (
                    <div className="task-actions">
                        <span className="task-badge">{tache.etat}</span>
                        <button className="toggle-btn" onClick={() => setIsComplet(!isComplet)}>
                            {isComplet ? '▲' : '▼'}
                        </button>
                    </div>
                )}
            </div>

            <div className="task-folders">
                {dossiersAAfficher.map(dossier => (
                    <span key={dossier.id} className="folder-badge" style={{ backgroundColor: dossier.color }}>
                        {dossier.title}
                    </span>
                ))}
                {!isComplet && dossiersDeLaTache.length > 2 && (
                    <span className="folder-badge more">+{dossiersDeLaTache.length - 2}</span>
                )}
            </div>

            {isComplet && (
                <div className="task-details">
                    <hr />
                    
                    {isEditing ? (
                        <div>
                            <textarea 
                                className="task-edit-textarea" 
                                rows="3" 
                                value={editDescription} 
                                onChange={(e) => setEditDescription(e.target.value)}
                                placeholder="Ajouter une description..."
                            />
                            <div className="task-edit-actions">
                                <button className="btn-edit-action save" onClick={handleSave}>Sauvegarder</button>
                                <button className="btn-edit-action cancel" onClick={handleCancel}>Annuler</button>
                            </div>
                        </div>
                    ) : (
                        <div>
                            <p><strong>Description :</strong> {tache.description || "Aucune description."}</p>
                            
                            {tache.equipiers && tache.equipiers.length > 0 && (
                                <p><strong>Équipiers :</strong> {tache.equipiers.map(e => e.name).join(', ')}</p>
                            )}
                            
                            <div style={{ marginTop: '15px' }}>
                                <button className="btn-edit-action start-edit" onClick={() => setIsEditing(true)}>
                                    ✏️ Modifier
                                </button>
                                
                                <button className="btn-edit-action delete" onClick={() => supprimerTache(tache.id)}>
                                    🗑️ Supprimer
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default Task;