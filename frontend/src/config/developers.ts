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
 * Developer Profiles Configuration
 * 
 * Developer names appear exactly as required:
 * 1. P.V.S.R.S.HIMAKAR
 * 2. PARTH PATHAK
 * 
 * Note on links: If an actual URL has not been supplied or confirmed,
 * leave it empty or undefined so that broken or unverified links are not rendered.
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
      linkedin: '', // Add LinkedIn URL when available
      portfolio: '', // Add Portfolio URL when available
      other: '',
    },
  },
  {
    id: 'parth',
    name: 'PARTH PATHAK',
    role: 'Computer Vision / AI & ML / Project Development',
    initials: 'PP',
    description:
      'Specializing in convolutional neural networks, computer vision pipelines, medical image preprocessing, model benchmarking, and full-stack AI application integration.',
    links: {
      github: '', // Add Parth's GitHub URL when available
      linkedin: '', // Add LinkedIn URL when available
      portfolio: '', // Add Portfolio URL when available
      other: '',
    },
  },
];

