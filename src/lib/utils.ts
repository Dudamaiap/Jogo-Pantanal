import { Card, CardType } from '../types';
import { ANIMALS } from '../constants';

export const shuffleCards = (numPairs: number): Card[] => {
  const selectedAnimals = [...ANIMALS]
    .sort(() => Math.random() - 0.5)
    .slice(0, numPairs);

  const cards: Card[] = [];

  selectedAnimals.forEach(animal => {
    cards.push({
      id: `${animal.id}-sound`,
      animalId: animal.id,
      type: CardType.SOUND,
      isFlipped: false,
      isMatched: false,
    });

    cards.push({
      id: `${animal.id}-image`,
      animalId: animal.id,
      type: CardType.IMAGE,
      isFlipped: false,
      isMatched: false,
    });
  });

  return cards.sort(() => Math.random() - 0.5);
};