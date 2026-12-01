export const demoCards = [
  {
    id: 'authorized',
    uid: '04:A2:1B:2C',
    authorized: true,
  },
  {
    id: 'denied',
    uid: '7B:31:9D:04',
    authorized: false,
  },
] as const;

export type DemoCardId = (typeof demoCards)[number]['id'];
