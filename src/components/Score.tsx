import React from 'react';

interface ScoreProps {
    playerScore: string;
    dealerScore: string;
}

const Score: React.FC<ScoreProps> = ({ playerScore, dealerScore }) => (
    <div className="player-game-state">
        <h5>Player: {playerScore}</h5>
        <h5>Dealer: {dealerScore}</h5>
    </div>
);

export default Score;