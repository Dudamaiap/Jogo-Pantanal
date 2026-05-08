import { useEffect, useState } from 'react';

import { Card as CardComp } from './components/Card';

import { ScoreBoard } from './components/ScoreBoard';

import { InfoModal } from './components/InfoModal';

import { ANIMALS } from './constants';

import {
  Card,
  GameState,
  Animal,
} from './types';

import { shuffleCards } from './lib/utils';

import { SoundManager } from './lib/sounds';

export default function App() {

  const [gameState] =
    useState<GameState>(
      GameState.PLAYING
    );

  const [cards, setCards] =
    useState<Card[]>([]);

  const [selectedCards, setSelectedCards] =
    useState<number[]>([]);

  const [score, setScore] =
    useState(0);

  const [time, setTime] =
    useState(0);

  const [showInfoAnimal, setShowInfoAnimal] =
    useState<Animal | null>(null);

  const [isProcessing, setIsProcessing] =
    useState(false);

  // TIMER
  useEffect(() => {

    let interval: number;

    if (gameState === GameState.PLAYING) {

      interval = window.setInterval(() => {

        setTime(prev => prev + 1);

      }, 1000);
    }

    return () => clearInterval(interval);

  }, [gameState]);

  // START
  useEffect(() => {

    setCards(shuffleCards(3));

  }, []);

  // CLICK
  const handleCardClick = (
    index: number
  ) => {

    if (
      isProcessing ||
      selectedCards.includes(index) ||
      cards[index].isMatched
    ) {
      return;
    }

    const newCards = [...cards];

    newCards[index].isFlipped = true;

    setCards(newCards);

    const newSelected = [
      ...selectedCards,
      index,
    ];

    setSelectedCards(newSelected);

    if (newSelected.length === 2) {

      checkMatch(newSelected);

    }
  };

  // MATCH
  const checkMatch = (
    selected: number[]
  ) => {

    setIsProcessing(true);

    const [firstIdx, secondIdx] =
      selected;

    const firstCard =
      cards[firstIdx];

    const secondCard =
      cards[secondIdx];

    if (
      firstCard.animalId ===
        secondCard.animalId &&
      firstCard.type !==
        secondCard.type
    ) {

      setTimeout(() => {

        const updatedCards = [
          ...cards,
        ];

        updatedCards[
          firstIdx
        ].isMatched = true;

        updatedCards[
          secondIdx
        ].isMatched = true;

        setCards(updatedCards);

        setScore(prev => prev + 100);

        setSelectedCards([]);

        setIsProcessing(false);

        SoundManager.playSuccess();

        const animal =
          ANIMALS.find(
            a =>
              a.id ===
              firstCard.animalId
          );

        if (animal) {
          setShowInfoAnimal(animal);
        }

      }, 800);

    } else {

      setTimeout(() => {

        const updatedCards = [
          ...cards,
        ];

        updatedCards[
          firstIdx
        ].isFlipped = false;

        updatedCards[
          secondIdx
        ].isFlipped = false;

        setCards(updatedCards);

        setSelectedCards([]);

        setIsProcessing(false);

        SoundManager.playError();

      }, 1000);
    }
  };

  // RESET
  const resetGame = () => {

    setCards(shuffleCards(3));

    setScore(0);

    setTime(0);

    setSelectedCards([]);

  };

  return (
    <div className="min-h-screen bg-natural-bg p-6">

      <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-10">

        <div>

          <h1 className="text-5xl font-bold text-natural-primary">

            EcoSom Pantanal

          </h1>

          <p className="text-natural-text/70 mt-2">

            Descubra os sons da fauna pantaneira

          </p>

        </div>

        <ScoreBoard
          score={score}
          time={time}
          onReset={resetGame}
        />

      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">

        {cards.map((card, index) => {

          const animal =
            ANIMALS.find(
              a => a.id === card.animalId
            );

          if (!animal) return null;

          return (
            <CardComp
              key={card.id}
              card={card}
              animal={animal}
              onClick={() =>
                handleCardClick(index)
              }
              disabled={isProcessing}
            />
          );
        })}

      </div>

      <InfoModal
        animal={showInfoAnimal}
        onClose={() =>
          setShowInfoAnimal(null)
        }
      />

    </div>
  );
}