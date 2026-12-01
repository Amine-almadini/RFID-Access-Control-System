export const teamMembers = [
  'Amine Elmadini',
  'Osama Edaeboz',
  'Imran Elmontasir',
  'Abdesamad eddakoni',
] as const;

export type TeamMember = (typeof teamMembers)[number];
