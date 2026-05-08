import { motion } from 'motion/react';

import { Volume2 } from 'lucide-react';

import {
  Card as CardType,
  CardType as CType,
  Animal,
} from '../types';

interface CardProps {
  card: CardType;
  animal: Animal;
  onClick: () => void;
  disabled: boolean;
}

export function Card({
  card,
  animal,
  onClick,
  disabled,
}: CardProps) {

  const isSound =
    card.type === CType.SOUND;

  const handleClick = () => {

    if (
      disabled ||
      card.isFlipped ||
      card.isMatched
    ) {
      return;
    }

    onClick();
  };

  return (
    <div
      className="perspective-1000 h-44 cursor-pointer"
      onClick={handleClick}
    >

      <motion.div
        className="relative w-full h-full preserve-3d"
        animate={{
          rotateY:
            card.isFlipped || card.isMatched
              ? 180
              : 0,
        }}
        transition={{
          duration: 0.5,
        }}
      >

        {/* Frente */}
        <div className="absolute inset-0 backface-hidden rounded-3xl overflow-hidden bg-natural-primary text-white flex items-center justify-center">
          <div className="w-10 h-10 rounded-full bg-natural-border opacity-50" />

        </div>

        {/* Verso */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl overflow-hidden bg-natural-primary text-white">

          {isSound ? (

            <div className="w-full h-full flex flex-col items-center justify-center gap-4">

              <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">

                <Volume2 className="w-8 h-8" />

              </div>

              <span className="font-bold">
                Som
              </span>

            </div>

          ) : (

            <img
                src={animal.imageUrl}
                alt={animal.name}
                className="w-full h-full object-cover rounded-3xl"
            />

          )}

        </div>

      </motion.div>

    </div>
  );
}
