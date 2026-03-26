import React from 'react';
import { TodoProvider, useTodo } from './context/TodoContext';
import Header from './components/Header/Header';
import Navigation from './components/Navigation/Navigation';
import List from './components/List/List';
import Sort from './components/Sort/Sort';
import Filter from './components/Filter/Filter';
import Footer from './components/Footer/Footer';
import Modal from './components/Modal/Modal';
import FolderList from './components/FolderList/FolderList';

import './App.css';

const MainContent = () => {
    const { viewMode } = useTodo();

    return (
        <main style={{ padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Navigation />
            {viewMode === 'taches' ? (
                <>
                    <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
                        <Filter />
                        <Sort />
                    </div>
                    <List />
                </>
            ) : (
                <>
                    <h2 style={{ color: '#3a1a6b', marginTop: '10px' }}>Gestion des Dossiers</h2>
                    <FolderList />
                </>
            )}
        </main>
    );
};

function App() {
    return (
        <TodoProvider>
            <div className="app-container">
                <Header />
                
                <MainContent />
                
                <Footer />
                <Modal />
            </div>
        </TodoProvider>
    );
}

export default App;