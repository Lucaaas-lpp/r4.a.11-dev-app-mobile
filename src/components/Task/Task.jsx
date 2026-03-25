import React, { useState } from 'react';
import { useTodo } from '../../context/TodoContext';
import './Task.css';

const Task = ({ tache }) => {
    // Le Cerveau nous donne la fonction pour trouver les dossiers de CETTE tâche
    const { getDossiersForTache } = useTodo();
    
    // État local : false = Mode Simple, true = Mode Complet
    const [isComplet, setIsComplet] = useState(false);

    // On récupère les vrais objets "dossiers" (avec leurs couleurs et titres)
    const dossiersDeLaTache = getDossiersForTache(tache.id);

    // Règle du prof : Mode simple = 2 dossiers max. Mode complet = Tous les dossiers.
    const dossiersAAfficher = isComplet ? dossiersDeLaTache : dossiersDeLaTache.slice(0, 2);

    return (
        <div className={`task-card ${isComplet ? 'complet' : 'simple'}`}>
            <div className="task-header">
                <div className="task-info">
                    <h3>{tache.title}</h3>
                    <span className="task-date">Échéance : {tache.date_echeance}</span>
                </div>
                
                <div className="task-actions">
                    <span className="task-badge">{tache.etat}</span>
                    {/* Le fameux triangle qui inverse la valeur de isComplet au clic */}
                    <button className="toggle-btn" onClick={() => setIsComplet(!isComplet)}>
                        {isComplet ? '▲' : '▼'}
                    </button>
                </div>
            </div>

            {/* Affichage des dossiers avec leur couleur */}
            <div className="task-folders">
                {dossiersAAfficher.map(dossier => (
                    <span 
                        key={dossier.id} 
                        className="folder-badge" 
                        style={{ backgroundColor: dossier.color }}
                    >
                        {dossier.title}
                    </span>
                ))}
                {/* Petit bonus visuel si on est en mode simple et qu'il y a plus de 2 dossiers */}
                {!isComplet && dossiersDeLaTache.length > 2 && (
                    <span className="folder-badge more">+{dossiersDeLaTache.length - 2}</span>
                )}
            </div>

            {/* MODE COMPLET : Ce bloc ne s'affiche que si on a cliqué sur le triangle */}
            {isComplet && (
                <div className="task-details">
                    <hr />
                    <p><strong>Description :</strong> {tache.description || "Aucune description."}</p>
                    
                    {/* On affiche les équipiers s'il y en a */}
                    {tache.equipiers && tache.equipiers.length > 0 && (
                        <p><strong>Équipiers :</strong> {tache.equipiers.map(e => e.name).join(', ')}</p>
                    )}
                </div>
            )}
        </div>
    );
};

export default Task;