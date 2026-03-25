import React, { createContext, useState, useContext } from 'react';
import { ETAT_TERMINE } from '../constants/enums';
import data from '../data/data.json'; 

const TodoContext = createContext();

export const TodoProvider = ({ children }) => {
    // State principal
    const [taches, setTaches] = useState(data.taches);
    const [dossiers] = useState(data.dossiers);
    const [relations] = useState(data.relations);

    // États pour le Tri et Filtre
    const [filterStatus, setFilterStatus] = useState('En cours');
    const [sortBy, setSortBy] = useState('date_echeance');

    // Fonction utilitaire pour lier Tâches et Dossiers
    const getDossiersForTache = (tacheId) => {
        const relationsDeLaTache = relations.filter(rel => rel.tache === tacheId);
        return relationsDeLaTache.map(rel => {
            return dossiers.find(d => d.id === rel.dossier);
        }).filter(d => d !== undefined);
    };

    const nbTotalTaches = taches.length;
    const nbTachesNonFinies = taches.filter(tache => !ETAT_TERMINE.includes(tache.etat)).length;

    return (
        <TodoContext.Provider value={{
            taches, setTaches,
            dossiers,
            getDossiersForTache,
            nbTotalTaches,
            nbTachesNonFinies,
            filterStatus, setFilterStatus,
            sortBy, setSortBy
        }}>
            {children}
        </TodoContext.Provider>
    );
};

export const useTodo = () => useContext(TodoContext);