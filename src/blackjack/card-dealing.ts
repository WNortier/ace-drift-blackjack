import { RefObject } from 'react';

export function getNextCardIndex(
    allDealtCards: number[],
    shuffledCards: { name: string, value: number | number[] }[]
): number {
    const dealtSet = new Set(allDealtCards);
    for (let i = shuffledCards.length - 1; i >= 0; i--) {
        if (!dealtSet.has(i)) {
            return i;
        }
    }
    return -1; // No more cards available
}

export function handleDealCardsToPlayer(
    playerDealtCards: number[],
    dealerDealtCards: number[],
    shuffledCards: { name: string, value: number | number[] }[],
    setPlayerDealtCards: React.Dispatch<React.SetStateAction<number[]>>,
    cardSoundRef: RefObject<HTMLAudioElement>
) {
    if (cardSoundRef.current) {
        cardSoundRef.current.volume = 0.1
        cardSoundRef.current.play();
    }
    const allDealtCards = [...playerDealtCards, ...dealerDealtCards];
    const nextCardIndex1 = getNextCardIndex(allDealtCards, shuffledCards);
    const nextCardIndex2 = getNextCardIndex([...allDealtCards, nextCardIndex1], shuffledCards);
    if (nextCardIndex1 !== -1 && nextCardIndex2 !== -1) {
        setPlayerDealtCards((prevCards) => [...prevCards, nextCardIndex1, nextCardIndex2]);
    }
}

export function handleDealCardsToDealer(
    playerDealtCards: number[],
    dealerDealtCards: number[],
    shuffledCards: { name: string, value: number | number[] }[],
    setDealerDealtCards: React.Dispatch<React.SetStateAction<number[]>>,
    cardSoundRef: RefObject<HTMLAudioElement>
) {
    if (cardSoundRef.current) {
        cardSoundRef.current.volume = 1
        cardSoundRef.current.play();
    }
    const allDealtCards = [...playerDealtCards, ...dealerDealtCards];
    const nextCardIndex1 = getNextCardIndex(allDealtCards, shuffledCards);
    const nextCardIndex2 = getNextCardIndex([...allDealtCards, nextCardIndex1], shuffledCards);
    if (nextCardIndex1 !== -1 && nextCardIndex2 !== -1) {
        setDealerDealtCards((prevCards) => [...prevCards, nextCardIndex1, nextCardIndex2]);
    }
}