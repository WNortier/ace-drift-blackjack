export function handleDealerHit(
    playerDealtCards: number[],
    dealerDealtCards: number[],
    shuffledCards: { name: string, value: number | number[] }[],
    getNextCardIndex: (allDealtCards: number[], shuffledCards: any[]) => number,
    cardSoundRef: React.RefObject<HTMLAudioElement>
): number {
    if (cardSoundRef.current) {
        cardSoundRef.current.play();
    }
    const allDealtCards = [...playerDealtCards, ...dealerDealtCards];
    const nextCardIndex = getNextCardIndex(allDealtCards, shuffledCards);
    return nextCardIndex;
}

export const handleFlipDealerCard = () => {
    // Assuming you have a reference to the first dealer card element
    const firstDealerCard = document.querySelector('.card-stack-card.deal-card-dealer-1.first-dealer-card') as HTMLDivElement;
    firstDealerCard.classList.add('flip-first-dealer-card')
    // console.log(firstDealerCard)
    // if (firstDealerCard) {
    //   firstDealerCard.style.translate = 'rotateY(0deg)';
    // }
}