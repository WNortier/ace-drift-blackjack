

export const bustPlayer = () => {
    const playerBusts = document.querySelector('.player-busts') as HTMLDivElement;
    playerBusts.style.display = 'block';
    playerBusts.classList.add('animate')
    setTimeout(() => {
        playerBusts.classList.remove('animate')
        playerBusts.style.display = 'none';
    }, 4000)
}

export const bustDealer = () => {
    const playerBusts = document.querySelector('.dealer-busts') as HTMLDivElement;
    playerBusts.style.display = 'block';
    playerBusts.classList.add('animate')
    setTimeout(() => {
        playerBusts.classList.remove('animate')
        playerBusts.style.display = 'none';
    }, 4000)
}

export const playerWins = () => {
    const playerBusts = document.querySelector('.player-wins') as HTMLDivElement;
    playerBusts.style.display = 'block';
    playerBusts.classList.add('animate')
    setTimeout(() => {
        playerBusts.classList.remove('animate')
        playerBusts.style.display = 'none';
    }, 4000)
}

export const dealerWins = () => {
    const playerBusts = document.querySelector('.dealer-wins') as HTMLDivElement;
    playerBusts.style.display = 'block';
    playerBusts.classList.add('animate')
    setTimeout(() => {
        playerBusts.classList.remove('animate')
        playerBusts.style.display = 'none';
    }, 4000)
}

export const playerBlackjack = () => {
    const playerBusts = document.querySelector('.player-blackjack') as HTMLDivElement;
    playerBusts.style.display = 'block';
    playerBusts.classList.add('animate')
    setTimeout(() => {
        playerBusts.classList.remove('animate')
        playerBusts.style.display = 'none';
    }, 4000)
}

export const dealerBlackjack = () => {
    const dealerBlackjack = document.querySelector('.dealer-blackjack') as HTMLDivElement;
    dealerBlackjack.style.display = 'block';
    dealerBlackjack.classList.add('animate')
    setTimeout(() => {
        dealerBlackjack.classList.remove('animate')
        dealerBlackjack.style.display = 'none';
    }, 4000)
}

export const playOutcomes = () => {
    bustPlayer();
    bustDealer();
    playerWins();
    dealerWins();
    playerBlackjack();
    dealerBlackjack();
    dealerWins();
}