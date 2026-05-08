import { Animal } from './types';

export const ANIMALS: Animal[] = [

  {
    id: 'onca',
    name: 'Onça-Pintada',
    scientificName: 'Panthera onca',

    description:
      'A onça-pintada é o maior felino das Américas e símbolo do Pantanal.',

    iconName: 'Cat',

    imageUrl: '/images/onca.jpg',

    soundType: 'roar',
  },

  {
    id: 'tuiuiu',
    name: 'Tuiuiú',
    scientificName: 'Jabiru mycteria',

    description:
      'O tuiuiú é a ave símbolo do Pantanal.',

    iconName: 'Bird',

    imageUrl: '/images/tuiuiu.jpeg',

    soundType: 'chirp',
  },

  {
    id: 'arara',
    name: 'Arara-Azul',
    scientificName:
      'Anodorhynchus hyacinthinus',

    description:
      'A arara-azul é uma das aves mais famosas do Pantanal.',

    iconName: 'Bird',

    imageUrl: '/images/arara.jpg',

    soundType: 'chirp',
  },

  {
    id: 'tucano',
    name: 'Tucano',
    scientificName: 'Ramphastos toco',

    description:
      'O tucano possui um grande bico colorido.',

    iconName: 'Bird',

    imageUrl: '/images/tucano.jpeg',

    soundType: 'chirp',
  },

];