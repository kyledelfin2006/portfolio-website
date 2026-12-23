export const resumeSections = ['education', 'experience', 'projects', 'honors', 'skills'] as const;
export const aboutSections = ['introduction', 'timeline', 'technical-skills', 'workshops', 'resume-and-contact'] as const;
export const projectSections = ['projects'] as const;

export type SectionId = typeof resumeSections[number] | typeof aboutSections[number];
