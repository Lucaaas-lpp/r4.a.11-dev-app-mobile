import React, { useState } from 'react';
import { useTodo } from '../../context/TodoContext';
import './FolderList.css';

const FolderCard = ({ dossier }) => {
    const { modifierDossier, supprimerDossier } = useTodo();

    const [isEditing, setIsEditing] = useState(false);
    const [editTitle, setEditTitle] = useState(dossier.title);
    const [editColor, setEditColor] = useState(dossier.color);

    const handleSave = () => {
        modifierDossier(dossier.id, { title: editTitle, color: editColor });
        setIsEditing(false);
    };

    const handleCancel = () => {
        setEditTitle(dossier.title);
        setEditColor(dossier.color);
        setIsEditing(false);
    };

    return (
        <div className="folder-card">
            {isEditing ? (
                <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
                    <input 
                        type="color" 
                        value={editColor} 
                        onChange={(e) => setEditColor(e.target.value)} 
                        style={{ border: 'none', width: '50px', height: '50px', borderRadius: '50%', cursor: 'pointer', background: 'transparent' }}
                    />
                    
                    <input 
                        type="text" 
                        value={editTitle} 
                        onChange={(e) => setEditTitle(e.target.value)}
                        style={{ padding: '8px', borderRadius: '10px', border: 'none', textAlign: 'center', width: '90%', boxShadow: 'inset 3px 3px 6px #bebebe, inset -3px -3px 6px #ffffff', outline: 'none' }}
                    />
                    
                    <div className="folder-actions" style={{ marginTop: '10px' }}>
                        <button className="btn-edit-action save" onClick={handleSave}>✔</button>
                        <button className="btn-edit-action cancel" onClick={handleCancel}>✖</button>
                    </div>
                </div>
            ) : (
                <>
                    <div className="folder-color-dot" style={{ backgroundColor: dossier.color }}></div>
                    <div className="folder-title">{dossier.title}</div>
                    
                    <div className="folder-actions">
                        <button className="btn-edit-action start-edit" onClick={() => setIsEditing(true)}>✏️</button>
                        <button className="btn-edit-action delete" onClick={() => supprimerDossier(dossier.id)}>🗑️</button>
                    </div>
                </>
            )}
        </div>
    );
};

export default FolderCard;