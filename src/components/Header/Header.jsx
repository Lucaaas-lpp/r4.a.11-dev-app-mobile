import React from 'react';
import { useTodo } from '../../context/TodoContext';
import { ETATS } from '../../constants/enums';
import './Header.css';

const Header = () => {
    const { taches, nbTotalTaches, nbTachesNonFinies, resetTaches } = useTodo();

    const couleursEtats = {
        [ETATS.NOUVEAU]: '#3498db',
        [ETATS.EN_COURS]: '#f1c40f',
        [ETATS.EN_ATTENTE]: '#e67e22',
        [ETATS.REUSSI]: '#2ecc71',
        [ETATS.ABANDONNE]: '#e74c3c'
    };

    const repartition = taches.reduce((acc, tache) => {
        acc[tache.etat] = (acc[tache.etat] || 0) + 1;
        return acc;
    }, {});

    let gradientString = "";
    let angleActuel = 0;

    Object.entries(repartition).forEach(([etat, count]) => {
        const pourcentage = (count / nbTotalTaches) * 100;
        const couleur = couleursEtats[etat] || '#95a5a6';
        
        gradientString += `${couleur} ${angleActuel}% ${angleActuel + pourcentage}%, `;
        
        angleActuel += pourcentage;
    });

    gradientString = gradientString.slice(0, -2);

    return (
        <header className="app-header">
            <div className="header-title">
                <h1>Ma ToDo-List</h1>
            </div>
            
            <div className="header-stats">
                <div className="stat-box">
                    <span className="stat-number">{nbTotalTaches}</span>
                    <span className="stat-label">Tâches</span>
                </div>
                <div className="stat-box warning">
                    <span className="stat-number">{nbTachesNonFinies}</span>
                    <span className="stat-label">À faire</span>
                </div>
                
                <button className="btn-reset" onClick={resetTaches} title="Remettre à zéro">
                    Reset
                </button>
            </div>

            {nbTotalTaches > 0 && (
                <div className="header-pie-container">
                    <div 
                        className="pie-chart" 
                        style={{ background: `conic-gradient(${gradientString})` }}
                        title="Répartition par statut"
                    ></div>
                    
                    <div className="pie-legend">
                        {Object.entries(repartition).map(([etat, count]) => (
                            <div key={etat} className="legend-item">
                                <span className="legend-color" style={{ backgroundColor: couleursEtats[etat] }}></span>
                                {etat} ({count})
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;