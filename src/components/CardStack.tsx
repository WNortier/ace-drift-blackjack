import React from 'react';
import { cardBack } from '../assets/assets';

interface CardStackProps {
    shuffledCards: { name: string, value: number | number[] }[];
    playerDealtCards: number[];
    dealerDealtCards: number[];
    cardStackRef: React.RefObject<HTMLDivElement>;
}

const CardStack: React.FC<CardStackProps> = ({
    shuffledCards,
    playerDealtCards,
    dealerDealtCards,
    cardStackRef,
}) => {
    return (
        <div className="card-stack" ref={cardStackRef}>
            {shuffledCards.map((card, index) => {
                const playerIndex = playerDealtCards.indexOf(index);
                const dealerIndex = dealerDealtCards.indexOf(index);
                const isPlayerCard = playerIndex !== -1;
                const isDealerCard = dealerIndex !== -1;
                const isFirstDealerCard = isDealerCard && dealerIndex === 0;

                return (
                    <div
                        key={index}
                        className={`card-stack-card
                    ${isPlayerCard ? `deal-card-player-${playerIndex + 1}`
                                : isDealerCard ? `deal-card-dealer-${dealerIndex + 1} ${isFirstDealerCard ? 'first-dealer-card' : ''}`
                                    : ''
                            }`}
                        style={isPlayerCard ? { zIndex: playerIndex + 1 } :
                            isDealerCard ? { zIndex: dealerIndex + 1 } : {}}
                    >
                        <div className={` card-stack-card-${index} card-inner`}>
                            <div className={`card-front ${isFirstDealerCard ? 'hidden' : ''}`}>
                                <img src={`/cards/${card.name}`} alt={card.name} style={{ border: '0.1px solid grey' }} />
                            </div>
                            <div className={`card-back ${isFirstDealerCard ? '' : 'hidden'}`}>
                                <img src={cardBack} style={{ border: '0.1px solid grey' }} alt="card-back" />
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default CardStack;
