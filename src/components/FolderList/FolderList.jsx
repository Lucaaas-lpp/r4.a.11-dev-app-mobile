import React from 'react';
import { useTodo } from '../../context/TodoContext';
import FolderCard from './FolderCard';
import './FolderList.css';

const FolderList = () => {
    const { dossiers } = useTodo();

    return (
        <div className="folder-grid">
            {dossiers.map(dossier => (
                <FolderCard key={dossier.id} dossier={dossier} />
            ))}
        </div>
    );
};

export default FolderList;