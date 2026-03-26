import React from 'react';
import { useTodo } from '../../context/TodoContext';
import './Footer.css';

const Footer = () => {
    const { setIsModalOpen } = useTodo();

    return (
        <footer className="app-footer">
            <button 
                className="btn-add" 
                onClick={() => setIsModalOpen(true)}
                title="Ajouter une tâche"
            >
                +
            </button>
        </footer>
    );
};

export default Footer;