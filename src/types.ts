export enum CardType {
  SOUND = 'sound',
  IMAGE = 'image',
}

export interface Animal {
  id: string;
  name: string;
  scientificName: string;
  description: string;
  iconName: string;
  imageUrl: string;
  soundType: 'growl' | 'chirp' | 'splash' | 'roar' | 'click' | 'hiss';
}

export interface Card {
  id: string;
  animalId: string;
  type: CardType;
  isFlipped: boolean;
  isMatched: boolean;
}

export enum GameState {
  START = 'start',
  PLAYING = 'playing',
  FINISHED = 'finished',
}

export enum Difficulty {
  EASY = 'easy',
  MEDIUM = 'medium',
  HARD = 'hard',
}