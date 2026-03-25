import React from 'react';
import { TodoProvider } from './context/TodoContext';
import Header from './components/Header/Header';
import List from './components/List/List';
import Sort from './components/Sort/Sort';
import './App.css';

function App() {
  return (
    <TodoProvider>
      <div className="app-container">
        <Header />
        <main style={{ padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Sort />
          <List />
        </main>
      </div>
    </TodoProvider>
  );
}

export default App;