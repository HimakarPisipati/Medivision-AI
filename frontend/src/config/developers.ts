export interface DeveloperProfile {
  id: string;
  name: string;
  role: string;
  description: string;
  initials: string;
  avatarUrl?: string;
  links: {
    github?: string;
    linkedin?: string;
    portfolio?: string;
    other?: string;
  };
}

/**
 * Developer Profile Configuration
 * 
 * Primary Developer:
 * P.V.S.R.S.HIMAKAR
 */
export const DEVELOPERS: DeveloperProfile[] = [
  {
    id: 'himakar',
    name: 'P.V.S.R.S.HIMAKAR',
    role: 'Computer Vision / AI & ML / Project Development',
    initials: 'PH',
    description:
      'Focusing on deep learning architecture development, model optimization, transfer learning workflows, and intelligent clinical decision-support system engineering.',
    links: {
      github: 'https://github.com/HimakarPisipati',
      linkedin: 'https://www.linkedin.com/in/pisipatihimakar',
      portfolio: '', // Add Portfolio URL when available
      other: '',
    },
  },
];
