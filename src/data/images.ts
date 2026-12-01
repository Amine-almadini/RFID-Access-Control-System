export const imageRegistry = {
  hero: {
    file: 'image1.png',
    width: 1200,
    height: 800,
    ratio: '3 / 2',
  },
  arduino: {
    file: 'image2.png',
    width: 800,
    height: 600,
    ratio: '4 / 3',
  },
  rc522: {
    file: 'image3.png',
    width: 800,
    height: 600,
    ratio: '4 / 3',
  },
  card: {
    file: 'image4.png',
    width: 800,
    height: 600,
    ratio: '4 / 3',
  },
  servo: {
    file: 'image5.png',
    width: 800,
    height: 600,
    ratio: '4 / 3',
  },
  ledGreen: {
    file: 'image6.png',
    width: 800,
    height: 600,
    ratio: '4 / 3',
  },
  ledRed: {
    file: 'image7.png',
    width: 800,
    height: 600,
    ratio: '4 / 3',
  },
  buzzer: {
    file: 'image8.png',
    width: 800,
    height: 600,
    ratio: '4 / 3',
  },
  power: {
    file: 'image9.png',
    width: 800,
    height: 600,
    ratio: '4 / 3',
  },
  lcd: {
    file: 'image10.png',
    width: 800,
    height: 600,
    ratio: '4 / 3',
  },
  proteus: {
    file: 'image11.png',
    width: 1200,
    height: 800,
    ratio: '3 / 2',
  },
} as const;

export type ImageId = keyof typeof imageRegistry;

export function getImageSrc(id: ImageId): string {
  return `${import.meta.env.BASE_URL}IMG/${imageRegistry[id].file}`;
}
