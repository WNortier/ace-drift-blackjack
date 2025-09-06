import React, { useState, useRef, useEffect } from 'react';
import './style/App.css';
import './style/CardStack.css';
import './style/DealCards.css';
import './style/DealCardsToDealer.css';
import './style/Insurance.css'
import './style/Controls.css'
import './style/Outcome.css'
import './style/Chips.css'
import { cards } from './assets/assets';
import Chips, { handleBank as bankHandleBank } from './components/Bank';
import InsuranceModal from './components/InsuranceModal';
import { shuffleArray } from './blackjack/shuffle-cards';
import CardStack from './components/CardStack';
import Score from './components/Score';
import Outcomes from './components/Outcomes';
import { handleSpeech } from './speech/speech';
// Game Logic
import { handlePlayerHit, handlePlayerStand } from './blackjack/player-actions';
import { handleDealerHit, handleFlipDealerCard } from './blackjack/dealer-actions'
import { bustPlayer, bustDealer, playOutcomes, playerWins, dealerWins, playerBlackjack, dealerBlackjack } from './blackjack/outcomes'; // playerWins, dealerWins 
import { getNextCardIndex, handleDealCardsToPlayer, handleDealCardsToDealer } from './blackjack/card-dealing';

function App() {
  const [playerDealtCards, setPlayerDealtCards] = useState<number[]>([]);
  const [dealerDealtCards, setDealerDealtCards] = useState<number[]>([]);
  const [shuffledCards, setShuffledCards] = useState<any[]>([]);
  const [openInsuranceModal, setOpenInsuranceModal] = useState(false);
  const cardSoundRef = useRef<HTMLAudioElement>(null)
  const cardStackRef = useRef<HTMLDivElement>(null);
  const [playerBank, setPlayerBank] = useState(1000);
  const [gameStarted, setGameStarted] = useState(false);
  const [playerScore, setPlayerScore] = useState('')
  const [dealerScore, setDealerScore] = useState('')
  const [disabledInteractions, setDisabledInteractions] = useState(false)
  // const [lastCardOfRound, setLastCardOfRound] = useState<null | number>(null)

  useEffect(() => {
    if (gameStarted && playerDealtCards.length === 2 && dealerDealtCards.length === 0) {
      setTimeout(() => {
        handleDealCardsToDealer(
          playerDealtCards,
          dealerDealtCards,
          shuffledCards,
          setDealerDealtCards,
          cardSoundRef
        )
      }, 2000)
    }
    // eslint-disable-next-line
  }, [playerDealtCards]);

  useEffect(() => {
    setShuffledCards(shuffleArray([...cards]));
  }, []);

  useEffect(() => {
    evaluateCards()
    // eslint-disable-next-line
  }, [playerDealtCards, dealerDealtCards, handlePlayerStand, handleDealCardsToDealer])

  const evaluateCards = (playerCards = playerDealtCards, dealerCards = dealerDealtCards) => {
    const calculateScore = (dealtCards: number[]) => {
      let score = 0;
      let aceCount = 0;

      dealtCards.forEach(index => {
        const cardValue = shuffledCards[index].value;
        if (Array.isArray(cardValue)) {
          // It's an ace
          score += 11;
          aceCount += 1;
        } else {
          score += cardValue;
        }
      });

      // Adjust for aces if score is over 21
      while (score > 21 && aceCount > 0) {
        score -= 10;
        aceCount -= 1;
      }

      return score;
    };

    const playerScore = calculateScore(playerCards);
    const dealerScore = calculateScore(dealerCards);

    // if (playerScore > 21) {
    //   bustPlayer();
    // }

    // if (dealerScore > 21) {
    //   bustDealer();
    // }

    // if (playerScore === 21 && playerDealtCards.length === 2) {
    //   playerBlackjack();
    // }

    // if (dealerScore === 21 && dealerDealtCards.length === 2) {
    //   dealerBlackjack();
    // }

    setPlayerScore(playerScore.toString());
    setDealerScore(dealerScore.toString());
  };

  const determineOutcomeOfRound = (playerScore: string, dealerScore: string) => {

    if (parseInt(playerScore) > 21) {
      bustPlayer();
    }

    if (parseInt(dealerScore) > 21) {
      bustDealer();
    }

    if (parseInt(playerScore) === 21 && playerDealtCards.length === 2) {
      playerBlackjack();
    }

    if (parseInt(dealerScore) === 21 && dealerDealtCards.length === 2) {
      dealerBlackjack();
    }

    // setPlayerScore(playerScore.toString());
    // setDealerScore(dealerScore.toString());
  };

  const concludeRound = () => {
    setShuffledCards((prev) => prev.filter((_, index) => ![...playerDealtCards, ...dealerDealtCards].includes(index)));
    setPlayerDealtCards([])
    setDealerDealtCards([])
  }

  const startRound = () => {
    setTimeout(() => {
      handleDealCardsToPlayer(
        playerDealtCards,
        dealerDealtCards,
        shuffledCards,
        setPlayerDealtCards,
        cardSoundRef
      );
    }, 1500)
  }

  const handleStartGame = () => {
    setGameStarted(true);
    startRound();
  };

  return (
    <div className="table">
      {!gameStarted && (
        <button onClick={handleStartGame}>Start Game</button>
      )}
      {gameStarted && (
        <>

          <button onClick={handleSpeech}>Speak</button>
          <Outcomes />
          <CardStack
            shuffledCards={shuffledCards}
            playerDealtCards={playerDealtCards}
            dealerDealtCards={dealerDealtCards}
            cardStackRef={cardStackRef}
          />
          {/* works */}
          <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
            {/* <button onClick={evaluateCards}>Eval</button> */}
            <button
              style={{ margin: '10px 10px', padding: '10px 20px' }}
              onClick={() => setOpenInsuranceModal(!openInsuranceModal)}>Insurance</button>
            <button
              style={{ margin: '10px 10px', padding: '10px 20px' }}
              onClick={playOutcomes}>Bust Player</button>
            <button
              style={{ margin: '10px 10px', padding: '10px 20px' }}
              onClick={concludeRound}>Conclude Round</button>
            <button
              style={{ margin: '10px 10px', padding: '10px 20px' }}
              onClick={startRound}>Start Round</button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-evenly' }}>
            <button
              style={{ margin: '10px 10px', padding: '10px 20px' }}
              onClick={() =>
                handlePlayerHit(
                  playerDealtCards,
                  dealerDealtCards,
                  setPlayerDealtCards,
                  cardSoundRef,
                  shuffledCards,
                  getNextCardIndex,
                  handlePlayerStand,
                  setDealerDealtCards,
                  handleDealerHit,
                  handleFlipDealerCard,
                  evaluateCards,
                  determineOutcomeOfRound
                )
              }
            >Hit</button>
            <button
              style={{ margin: '10px 10px', padding: '10px 20px' }}
              onClick={() =>
                handlePlayerStand(
                  playerDealtCards,
                  dealerDealtCards,
                  shuffledCards,
                  setDealerDealtCards,
                  cardSoundRef,
                  handleDealerHit,
                  handleFlipDealerCard,
                  evaluateCards,
                  getNextCardIndex, // <-- add this
                  determineOutcomeOfRound
                )
              }
            >
              Stand
            </button>
            {/* <button onClick={handleFlipDealerCard}>Flip Dealer Card</button> */}
          </div>
          {/* <div className="controls">
        <div className="controls-buttons">
        </div>
      </div> */}
          <InsuranceModal
            open={openInsuranceModal}
            onYes={() => setOpenInsuranceModal((prev) => !prev)}
            onNo={() => setOpenInsuranceModal((prev) => !prev)}
          />
          <Chips playerBank={playerBank} handleBank={(e, chip) => bankHandleBank(e, chip, setPlayerBank)} />
          <Score playerScore={playerScore} dealerScore={dealerScore} />
        </>
      )}
      <audio ref={cardSoundRef} src="/card-sound.mp3"></audio>
    </div>
  );
}

export default App;