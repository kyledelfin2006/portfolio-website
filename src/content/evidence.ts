import { contentId, getEntries } from './load';

export type Source = { id: string; kind: 'project' | 'role'; label: string; shortLabel: string; href: string; logo?: string };

// "Java 21+" and "PostgreSQL 18" compare as "Java" and "PostgreSQL"; a trailing "s" is ignored so "REST APIs" finds "REST API".
const bare = (name: string) => name.replace(/\s+v?\d[\d.]*\+?$/i, '').toLowerCase();
const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Finds where a skill was used, from the content itself: project and role stacks and write-ups, and experience facts. */
export async function getEvidence() {
  const base = import.meta.env.BASE_URL;
  const asset = (path?: string) => path && base + path.replace(/^\//, '');
  const [projects, roles] = await Promise.all([getEntries('project'), getEntries('experience')]);
  const records = [
    ...projects.map((project) => {
      const { data } = project;
      const id = contentId(project).split('/').at(-1)!;
      const source: Source = { id, kind: 'project', label: data.title, shortLabel: data.shortTitle ?? data.title, href: `${base}projects/${id}/`, logo: asset(data.logo?.path) };
      return { source, stack: data.stack.map(bare), text: [project.body, data.description].join(' ') };
    }),
    ...roles.map((role) => {
      const { data } = role;
      const source: Source = { id: contentId(role).split('/').at(-1)!, kind: 'role', label: data.organization, shortLabel: data.organization, href: `${base}#experience`, logo: asset(data.logo?.path) };
      return { source, stack: (data.stack ?? []).map(bare), text: [role.body, ...(data.facts ?? []).map(({ label }) => label)].join(' ') };
    }),
  ];
  return {
    sources: records.map(({ source }) => source),
    usedIn: (skill: string): Source[] => {
      const name = bare(skill);
      const mention = new RegExp('\\b' + escapeRegExp(name.replace(/s$/, '')) + 's?\\b', 'i');
      return records.filter(({ stack, text }) => stack.includes(name) || mention.test(text)).map(({ source }) => source);
    },
  };
}
