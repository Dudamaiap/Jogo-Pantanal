import { motion, AnimatePresence } from 'motion/react';

import { X } from 'lucide-react';

import { Animal } from '../types';

interface InfoModalProps {
  animal: Animal | null;
  onClose: () => void;
}

export function InfoModal({
  animal,
  onClose,
}: InfoModalProps) {

  if (!animal) return null;

  return (
    <AnimatePresence>

      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">

        {/* Fundo */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        />

        {/* Modal */}
        <motion.div
          initial={{
            scale: 0.9,
            opacity: 0,
          }}
          animate={{
            scale: 1,
            opacity: 1,
          }}
          exit={{
            scale: 0.9,
            opacity: 0,
          }}
          className="relative z-10 bg-white rounded-3xl overflow-hidden max-w-md w-full p-6 shadow-2xl"
        >

          {/* Fechar */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4"
          >
            <X />
          </button>

          {/* Imagem */}
          <img
            src={animal.imageUrl}
            alt={animal.name}
            className="w-full h-64 object-cover rounded-2xl"
            referrerPolicy="no-referrer"
          />

          {/* Texto */}
          <h2 className="text-3xl font-bold mt-5">

            {animal.name}

          </h2>

          <p className="italic text-gray-500">

            {animal.scientificName}

          </p>

          <p className="mt-4 leading-relaxed">

            {animal.description}

          </p>

        </motion.div>

      </div>

    </AnimatePresence>
  );
}