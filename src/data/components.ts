import type { ImageId } from './images';

export const componentDefinitions = [
  { id: 'arduino', imageId: 'arduino', optional: false },
  { id: 'rc522', imageId: 'rc522', optional: false },
  { id: 'card', imageId: 'card', optional: false },
  { id: 'servo', imageId: 'servo', optional: false },
  { id: 'ledGreen', imageId: 'ledGreen', optional: false },
  { id: 'ledRed', imageId: 'ledRed', optional: false },
  { id: 'buzzer', imageId: 'buzzer', optional: false },
  { id: 'power', imageId: 'power', optional: false },
  { id: 'lcd', imageId: 'lcd', optional: true },
] as const;

export type ComponentId = (typeof componentDefinitions)[number]['id'];

export type ComponentImageId = ImageId;
