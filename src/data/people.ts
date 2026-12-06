import { familyTree, type Person } from "./family-tree";
import { ancestryHajoTree, hajoTree } from "./hajo-tree";
import { texts, type Text } from "./texts";

export const isNamed = (person: Person) => person.name !== "Unknown";

export const slugify = (name: string) =>
  name
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

/** The page for a person, or undefined when their name isn't known. */
export const personPath = (person: Person) =>
  isNamed(person) ? `/people/${slugify(person.name)}/` : undefined;

export interface FamilyTreeRef {
  title: string;
  href: string;
}

export interface PersonRecord {
  person: Person;
  slug: string;
  /** Their parent in the family tree. */
  parent?: Person;
  /** Spouses listed on this person, or the person they are a spouse of. */
  spouses: Person[];
  children: Person[];
  siblings: Person[];
  /** Books on the Texts pages written by this person. */
  works: Text[];
  /** Trees this person appears on. */
  trees: FamilyTreeRef[];
}

export const familyTrees: { title: string; href: string; root: Person }[] = [
  { title: "Samkough family tree", href: "/family-tree/", root: familyTree },
  { title: "Hajo family tree", href: "/extended-family/hajo/", root: hajoTree },
  {
    title: "Hajo family on Ancestry",
    href: "/extended-family/hajo-ancestry/",
    root: ancestryHajoTree,
  },
];

const personScore = (person: Person) =>
  (person.summary?.length ?? 0) * 10 +
  (person.children?.length ?? 0) * 5 +
  (person.spouses?.length ?? 0) +
  (person.href ? 2 : 0) +
  (person.born || person.died || person.birthplace ? 1 : 0);

const uniquePeople = (list: Person[]) => {
  const seen = new Set<string>();
  const out: Person[] = [];
  for (const person of list) {
    const key = isNamed(person)
      ? slugify(person.name)
      : `unknown:${person.label ?? ""}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(person);
  }
  return out;
};

function collect(): PersonRecord[] {
  const bySlug = new Map<string, PersonRecord>();

  const add = (
    record: Omit<PersonRecord, "slug" | "works"> & { trees: FamilyTreeRef[] },
  ) => {
    if (!isNamed(record.person)) return;
    const slug = slugify(record.person.name);
    const existing = bySlug.get(slug);
    if (!existing) {
      bySlug.set(slug, {
        ...record,
        slug,
        works: texts.filter((text) => text.author === record.person.name),
      });
      return;
    }
    if (personScore(record.person) > personScore(existing.person)) {
      existing.person = record.person;
    }
    if (!existing.parent && record.parent) existing.parent = record.parent;
    existing.spouses = uniquePeople([...existing.spouses, ...record.spouses]);
    existing.children = uniquePeople([...existing.children, ...record.children]);
    existing.siblings = uniquePeople([...existing.siblings, ...record.siblings]);
    existing.trees = uniqueTrees([...existing.trees, ...record.trees]);
  };

  const walk = (
    person: Person,
    tree: FamilyTreeRef,
    parent?: Person,
    siblings: Person[] = [],
  ) => {
    const spouses = person.spouses ?? [];
    const children = person.children ?? [];
    add({ person, parent, spouses, children, siblings, trees: [tree] });
    for (const spouse of spouses) {
      add({
        person: spouse,
        spouses: [person],
        children: [],
        siblings: [],
        trees: [tree],
      });
    }
    for (const child of children) {
      walk(
        child,
        tree,
        person,
        children.filter((other) => other !== child),
      );
    }
  };

  for (const tree of familyTrees) {
    walk(tree.root, { title: tree.title, href: tree.href });
  }

  return [...bySlug.values()];
}

const uniqueTrees = (list: FamilyTreeRef[]) => {
  const seen = new Set<string>();
  const out: FamilyTreeRef[] = [];
  for (const tree of list) {
    if (seen.has(tree.href)) continue;
    seen.add(tree.href);
    out.push(tree);
  }
  return out;
};

export const people = collect();

export const getPersonRecord = (slug: string) =>
  people.find((record) => record.slug === slug);
