import React, { useState } from 'react';
import { useTodo } from '../../context/TodoContext';
import { ETATS } from '../../constants/enums';
import './Modal.css';

const Modal = () => {
    const { isModalOpen, setIsModalOpen, ajouterTache, viewMode, ajouterDossier } = useTodo();

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [dateEcheance, setDateEcheance] = useState('');
    const [etat, setEtat] = useState(ETATS.NOUVEAU);
    const [equipiersInput, setEquipiersInput] = useState('');

    const [folderTitle, setFolderTitle] = useState('');
    const [folderColor, setFolderColor] = useState('#3a1a6b'); // Couleur par défaut (Midnight Purple)

    if (!isModalOpen) return null;

    const handleTaskSubmit = (e) => {
        e.preventDefault();
        if (title.trim().length < 5) {
            alert("L'intitulé doit faire au moins 5 caractères !");
            return;
        }

        const equipiersArray = equipiersInput.split(',')
            .map(nom => ({ name: nom.trim() }))
            .filter(equipier => equipier.name !== "");

        const dateDuJour = new Date().toISOString().split('T')[0];

        const nouvelleTache = {
            id: Date.now(),
            title: title,
            description: description,
            date_creation: dateDuJour,
            date_echeance: dateEcheance,
            etat: etat,
            equipiers: equipiersArray
        };

        ajouterTache(nouvelleTache);

        setTitle(''); setDescription(''); setDateEcheance(''); setEtat(ETATS.NOUVEAU); setEquipiersInput('');
        setIsModalOpen(false);
    };

    const handleFolderSubmit = (e) => {
        e.preventDefault();
        if (folderTitle.trim().length < 2) {
            alert("Le nom du dossier doit faire au moins 2 caractères.");
            return;
        }

        const nouveauDossier = {
            id: "D" + Date.now(),
            title: folderTitle,
            color: folderColor
        };

        ajouterDossier(nouveauDossier);

        setFolderTitle('');
        setFolderColor('#3a1a6b');
        setIsModalOpen(false);
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h2>{viewMode === 'taches' ? 'Nouvelle Tâche' : 'Nouveau Dossier'}</h2>
                
                {viewMode === 'taches' ? (

                    <form onSubmit={handleTaskSubmit}>
                        <div className="form-group">
                            <label>Intitulé (min 5 car.) *</label>
                            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required minLength={5}/>
                        </div>
                        <div className="form-group">
                            <label>Description</label>
                            <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows="3"/>
                        </div>
                        <div className="form-group">
                            <label>Date d'échéance *</label>
                            <input type="date" value={dateEcheance} onChange={(e) => setDateEcheance(e.target.value)} required />
                        </div>
                        <div className="form-group">
                            <label>Statut</label>
                            <select value={etat} onChange={(e) => setEtat(e.target.value)}>
                                {Object.values(ETATS).map(statut => (
                                    <option key={statut} value={statut}>{statut}</option>
                                ))}
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Équipiers (séparés par une virgule)</label>
                            <input type="text" placeholder="ex: Paul, Alice, Bob" value={equipiersInput} onChange={(e) => setEquipiersInput(e.target.value)} />
                        </div>
                        <div className="modal-actions">
                            <button type="button" className="btn-cancel" onClick={() => setIsModalOpen(false)}>Annuler</button>
                            <button type="submit" className="btn-submit">Créer la tâche</button>
                        </div>
                    </form>

                ) : (

                    <form onSubmit={handleFolderSubmit}>
                        <div className="form-group">
                            <label>Nom du dossier *</label>
                            <input 
                                type="text" 
                                value={folderTitle} 
                                onChange={(e) => setFolderTitle(e.target.value)} 
                                required 
                                minLength={2}
                                placeholder="ex: Design, Administratif..."
                            />
                        </div>
                        
                        <div className="form-group" style={{ alignItems: 'center', marginTop: '20px' }}>
                            <label>Couleur du dossier</label>
                            <input 
                                type="color" 
                                value={folderColor} 
                                onChange={(e) => setFolderColor(e.target.value)} 
                                style={{ width: '80px', height: '80px', border: 'none', borderRadius: '50%', cursor: 'pointer', background: 'transparent' }}
                            />
                        </div>

                        <div className="modal-actions" style={{ marginTop: '40px' }}>
                            <button type="button" className="btn-cancel" onClick={() => setIsModalOpen(false)}>Annuler</button>
                            <button type="submit" className="btn-submit">Créer le dossier</button>
                        </div>
                    </form>

                )}
            </div>
        </div>
    );
};

export default Modal;