import { RefObject } from 'react';

// ...existing code...
export function handlePlayerHit(
    playerDealtCards: number[],
    dealerDealtCards: number[],
    setPlayerDealtCards: React.Dispatch<React.SetStateAction<number[]>>,
    cardSoundRef: React.RefObject<HTMLAudioElement>,
    shuffledCards: { name: string, value: number | number[] }[],
    getNextCardIndex: (allDealtCards: number[], shuffledCards: any[]) => number,
    handlePlayerStand?: (
        playerDealtCards: number[],
        dealerDealtCards: number[],
        shuffledCards: { name: string, value: number | number[] }[],
        setDealerDealtCards: React.Dispatch<React.SetStateAction<number[]>>,
        cardSoundRef: React.RefObject<HTMLAudioElement>,
        handleDealerHit: (
            playerDealtCards: number[],
            dealerDealtCards: number[],
            shuffledCards: { name: string, value: number | number[] }[],
            getNextCardIndex: (allDealtCards: number[], shuffledCards: any[]) => number,
            cardSoundRef: React.RefObject<HTMLAudioElement>
        ) => number,
        handleFlipDealerCard: () => void,
        evaluateCards: (playerDealtCards: number[], dealerDealtCards: number[]) => void,
        getNextCardIndex: (allDealtCards: number[], shuffledCards: any[]) => number,
        determineOutcomeOfRound: (playerScore: string, dealerScore: string) => void
    ) => void,
    setDealerDealtCards?: React.Dispatch<React.SetStateAction<number[]>>,
    handleDealerHit?: (
        playerDealtCards: number[],
        dealerDealtCards: number[],
        shuffledCards: { name: string, value: number | number[] }[],
        getNextCardIndex: (allDealtCards: number[], shuffledCards: any[]) => number,
        cardSoundRef: React.RefObject<HTMLAudioElement>
    ) => number,
    handleFlipDealerCard?: () => void,
    evaluateCards?: (playerDealtCards: number[], dealerDealtCards: number[]) => void,
    determineOutcomeOfRound?: (playerScore: string, dealerScore: string) => void
) {
    if (cardSoundRef.current) {
        cardSoundRef.current.play();
    }
    const allDealtCards = [...playerDealtCards, ...dealerDealtCards];
    const nextCardIndex = getNextCardIndex(allDealtCards, shuffledCards);
    if (nextCardIndex !== -1) {
        setPlayerDealtCards((prevCards) => {
            const newCards = [...prevCards, nextCardIndex];

            // Calculate player score after hit
            let score = 0;
            let aceCount = 0;
            newCards.forEach(index => {
                const cardValue = shuffledCards[index].value;
                if (Array.isArray(cardValue)) {
                    score += 11;
                    aceCount += 1;
                } else {
                    score += cardValue;
                }
            });
            while (score > 21 && aceCount > 0) {
                score -= 10;
                aceCount -= 1;
            }

            // If player busts, immediately conclude round
            if (score > 21 && handlePlayerStand && setDealerDealtCards && handleDealerHit && handleFlipDealerCard && evaluateCards && determineOutcomeOfRound) {
                setTimeout(() => {
                    handlePlayerStand(
                        newCards,
                        dealerDealtCards,
                        shuffledCards,
                        setDealerDealtCards,
                        cardSoundRef,
                        handleDealerHit,
                        handleFlipDealerCard,
                        evaluateCards,
                        getNextCardIndex,
                        determineOutcomeOfRound
                    );
                }, 2000); // Small delay for UX
            }

            return newCards;
        });
    }
}
// ...existing code...

export function handlePlayerStand(
    playerDealtCards: number[],
    dealerDealtCards: number[],
    shuffledCards: { name: string, value: number | number[] }[],
    setDealerDealtCards: React.Dispatch<React.SetStateAction<number[]>>,
    cardSoundRef: RefObject<HTMLAudioElement>,
    handleDealerHit: (
        playerDealtCards: number[],
        dealerDealtCards: number[],
        shuffledCards: { name: string, value: number | number[] }[],
        getNextCardIndex: (allDealtCards: number[], shuffledCards: any[]) => number,
        cardSoundRef: RefObject<HTMLAudioElement>
    ) => number,
    handleFlipDealerCard: () => void,
    evaluateCards: (playerDealtCards: number[], dealerDealtCards: number[]) => void,
    getNextCardIndex: (allDealtCards: number[], shuffledCards: any[]) => number,
    determineOutcomeOfRound: (playerScore: string, dealerScore: string) => void
) {
    // 1. Flip the dealer's hidden card
    handleFlipDealerCard();

    // 2. Wait for the flip animation to finish before starting dealer hits
    setTimeout(() => {
        let tempDealerDealtCards = [...dealerDealtCards];

        const calculateScore = (dealtCards: number[]) => {
            let score = 0;
            let aceCount = 0;
            dealtCards.forEach(index => {
                const cardValue = shuffledCards[index].value;
                if (Array.isArray(cardValue)) {
                    score += 11;
                    aceCount += 1;
                } else {
                    score += cardValue;
                }
            });
            while (score > 21 && aceCount > 0) {
                score -= 10;
                aceCount -= 1;
            }
            return score;
        };

        function dealToDealer() {
            let dealerScore = calculateScore(tempDealerDealtCards);
            if (dealerScore >= 17) {
                setDealerDealtCards([...tempDealerDealtCards]);
                setTimeout(() => {
                    // evaluateCards(playerDealtCards, tempDealerDealtCards);
                    const playerScoreStr = calculateScore(playerDealtCards).toString();
                    const dealerScoreStr = dealerScore.toString();
                    determineOutcomeOfRound(playerScoreStr, dealerScoreStr);
                }, 500);
                return;
            }
            // Play sound and get next card
            const nextCardIndex = handleDealerHit(
                playerDealtCards,
                tempDealerDealtCards,
                shuffledCards,
                getNextCardIndex,
                cardSoundRef
            );
            if (nextCardIndex !== -1) {
                tempDealerDealtCards.push(nextCardIndex);
                setDealerDealtCards([...tempDealerDealtCards]);
                setTimeout(dealToDealer, 500); // Delay before next card
            } else {
                setDealerDealtCards([...tempDealerDealtCards]);
                setTimeout(() => {
                    evaluateCards(playerDealtCards, tempDealerDealtCards);
                }, 500);
            }
        }

        dealToDealer();
    }, 1300); // Adjust this delay to match your flip animation duration
}