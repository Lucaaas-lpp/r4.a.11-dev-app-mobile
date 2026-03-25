import React from 'react';
import { useTodo } from '../../context/TodoContext';
import { ETAT_TERMINE } from '../../constants/enums';
import Task from '../Task/Task';
import './List.css';

const List = () => {
    const { taches, filterStatus, sortBy } = useTodo();

    // 1. Filtrage dynamique
    const tachesFiltrees = taches.filter(tache => {
        if (filterStatus === 'En cours') {
            return !ETAT_TERMINE.includes(tache.etat);
        }
        return true; // Pour l'instant on gère juste "En cours", on ajoutera les autres après
    });

    // 2. Tri dynamique
    const tachesTriees = [...tachesFiltrees].sort((a, b) => {
        if (sortBy === 'title') return a.title.localeCompare(b.title);
        // Pour les dates, on trie du plus récent au plus ancien (décroissant)
        return new Date(b[sortBy]) - new Date(a[sortBy]);
    });

    return (
        <div className="list-container">
            {tachesTriees.map(tache => (
                <Task key={tache.id} tache={tache} />
            ))}
        </div>
    );
};

export default List;