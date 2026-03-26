import React, { createContext, useState, useContext } from 'react';
import { ETAT_TERMINE } from '../constants/enums';
import data from '../data/data.json'; 

const TodoContext = createContext();

export const TodoProvider = ({ children }) => {
    const [taches, setTaches] = useState(data.taches);
    const [dossiers, setDossiers] = useState(data.dossiers);
    const [relations] = useState(data.relations);

    const [filterStatus, setFilterStatus] = useState('En cours');
    const [sortBy, setSortBy] = useState('date_echeance');

    const [selectedFolders, setSelectedFolders] = useState([]);

    const [isModalOpen, setIsModalOpen] = useState(false);

    const [viewMode, setViewMode] = useState('taches');

    const ajouterTache = (nouvelleTache) => {
        setTaches([...taches, nouvelleTache]);
    };

    const modifierTache = (idTache, infosModifiees) => {
        setTaches(taches.map(tache => 
            tache.id === idTache ? { ...tache, ...infosModifiees } : tache
        ));
    };

    const resetTaches = () => {
        const confirmation = window.confirm("Êtes-vous sûr(e) de vouloir remettre à zéro toutes les données (tâches et dossiers) ?");
        
        if (confirmation) {
            setTaches(data.taches);
            setDossiers(data.dossiers);
            
            setFilterStatus('En cours');
            setSelectedFolders([]);
            setSortBy('date_echeance');
            setViewMode('taches');
        }
    }; 

    const supprimerTache = (idTache) => {
        const confirmation = window.confirm("Êtes-vous sûr(e) de vouloir supprimer définitivement cette tâche ?");
        
        if (confirmation) {
            setTaches(taches.filter(tache => tache.id !== idTache));
        }
    };

    const modifierDossier = (idDossier, infosModifiees) => {
        setDossiers(dossiers.map(dossier => 
            dossier.id === idDossier ? { ...dossier, ...infosModifiees } : dossier
        ));
    };

    const ajouterDossier = (nouveauDossier) => {
        setDossiers([...dossiers, nouveauDossier]);
    };

    const supprimerDossier = (idDossier) => {
        const confirmation = window.confirm("Êtes-vous sûr(e) de vouloir supprimer ce dossier ?");
        if (confirmation) {
            setDossiers(dossiers.filter(dossier => dossier.id !== idDossier));
        }
    };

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
            dossiers, setDossiers,
            getDossiersForTache,
            nbTotalTaches,
            nbTachesNonFinies,
            filterStatus, setFilterStatus,
            sortBy, setSortBy,
            selectedFolders, setSelectedFolders,
            isModalOpen, setIsModalOpen,
            ajouterTache,
            modifierTache,
            resetTaches,
            supprimerTache,
            modifierDossier,
            supprimerDossier,
            ajouterDossier,
            viewMode, setViewMode
        }}>
            {children}
        </TodoContext.Provider>
    );
};

export const useTodo = () => useContext(TodoContext);