import React from 'react';
import { useTodo } from '../../context/TodoContext';
import { ETAT_TERMINE } from '../../constants/enums';
import Task from '../Task/Task';
import './List.css';

const List = () => {
    const { 
        taches, 
        filterStatus, 
        sortBy, 
        selectedFolders, 
        getDossiersForTache 
    } = useTodo();

    const tachesFiltrees = taches.filter(tache => {
        
        let statusMatch = true;
        if (filterStatus === 'En cours') {
            statusMatch = !ETAT_TERMINE.includes(tache.etat);
        } else if (filterStatus === 'Terminées') {
            statusMatch = ETAT_TERMINE.includes(tache.etat);
        }

        let folderMatch = true;
        if (selectedFolders && selectedFolders.length > 0) {
            const dossiersDeLaTache = getDossiersForTache(tache.id);
            folderMatch = dossiersDeLaTache.some(dossier => 
                selectedFolders.includes(dossier.id)
            );
        }

        let dateMatch = true;
        
        if (tache.date_echeance) {
            const dateEcheance = new Date(tache.date_echeance);
            
            const dateLimite = new Date();
            dateLimite.setDate(dateLimite.getDate() - 7);
            
            if (dateEcheance < dateLimite) {
                dateMatch = false;
            }
        }

        return statusMatch && folderMatch && dateMatch;
    });

    const tachesTriees = [...tachesFiltrees].sort((a, b) => {
        if (sortBy === 'title') {
            return a.title.localeCompare(b.title);
        }
        return new Date(b[sortBy]) - new Date(a[sortBy]);
    });

    return (
        <div className="list-container">
            {tachesTriees.length === 0 ? (
                <p style={{ textAlign: 'center', color: '#7f8c8d', marginTop: '30px' }}>
                    Aucune tâche ne correspond à vos filtres.
                </p>
            ) : (
                tachesTriees.map(tache => (
                    <Task key={tache.id} tache={tache} />
                ))
            )}
        </div>
    );
};

export default List;