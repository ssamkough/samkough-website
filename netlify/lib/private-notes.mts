export type NoteSummary = {
  date: string;
  title: string;
};

export type Note = NoteSummary & {
  html: string;
};

const DATE = /^\d{4}-\d{2}-\d{2}$/;

export function isNoteDate(value: string): boolean {
  return DATE.test(value);
}

/**
 * Dated private notes. The public /notes/ page does not include this text.
 * The API returns it only after the family password cookie is valid.
 *
 * The repository is public, so this file is still readable on GitHub.
 */
export const notes: Note[] = [
  {
    date: "2026-12-06",
    title: "Oral line of Abdul Samkough, and public web research",
    html: `
<p>
  Omar Samkough is not yet placed on the public Amin Samkough tree. His
  father is named Abdul Samkough. He described his father’s side as follows.
</p>
<p>
  His father’s father is Fakkradeen. His father’s mother is Asima. His
  grandfather on his father’s side is Ismail. His father’s uncle on the
  father’s side is Ibrahim, nickname Amja.
</p>
<p>
  The reading used here: “his” means Abdul. Ismail is treated as
  Fakkradeen’s father. Ibrahim is treated as Fakkradeen’s brother. Asima’s
  parents are unknown. Siblings of Abdul are unknown.
</p>

<h2>Oral family tree</h2>
<pre>
Ismail
├── Fakkradeen  ∞  Asima
│   └── Abdul Samkough
│       └── Omar Samkough
└── Ibrahim (Amja)
</pre>
<p>
  This tree comes from oral account. It is not a public record.
</p>

<h2>Named people</h2>
<table>
  <thead>
    <tr>
      <th>Name</th>
      <th>Role in the oral account</th>
      <th>Public web match</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Omar Samkough</td>
      <td>Son of Abdul; the relative who described this line</td>
      <td>Not placed on the public Amin Samkough tree.</td>
    </tr>
    <tr>
      <td>Abdul Samkough</td>
      <td>Father of Omar</td>
      <td>
        A business listing names Abdul Samkough as Director of Plant
        Operations at Just Packaging, South Plainfield, New Jersey. No
        public page names his parents as Fakkradeen and Asima.
      </td>
    </tr>
    <tr>
      <td>Fakkradeen</td>
      <td>Father of Abdul (also spelled Fakhradeen, Fakhreddin, Fakhr al-Din)</td>
      <td>Not found with the surname Samkough.</td>
    </tr>
    <tr>
      <td>Asima</td>
      <td>Mother of Abdul</td>
      <td>Not found with the surname Samkough.</td>
    </tr>
    <tr>
      <td>Ismail</td>
      <td>Grandfather of Abdul on the father’s side</td>
      <td>
        Not found with the surname Samkough. The documented father of Amin
        Samkough is Ayoub, not Ismail.
      </td>
    </tr>
    <tr>
      <td>Ibrahim (Amja)</td>
      <td>Uncle of Abdul on the father’s side</td>
      <td>Not found with the surname Samkough.</td>
    </tr>
  </tbody>
</table>

<h2>The surname on the public web</h2>
<p>
  English and Arabic pages treat Samkough as the Circassian family name
  سمكوغ. Sources place the name in the Abzakh (Abzeh) group, in
  al-Mansoura and Quneitra in the Golan, Syria. Other Latin forms in
  sources include Samgug, Semkough, and Semsugh.
</p>
<p>
  Arabic pages use سمكوغ. Forms such as سمكوح and Lebanese Samouh are not
  this name. FamilySearch and similar public trees did not return the oral
  line above.
</p>

<h2>Amin Samkough</h2>
<p>
  Public sources describe Amin Ayoub Samkough (أمين أيوب سمكوغ). He was a
  Syrian Circassian educator and politician from Mansoura near Quneitra.
  Sources give his birth as 1900 or 1903. Sources give his death as May
  1952 (one heading also uses 1953). He led Quneitra municipality. He
  served in the Syrian parliament. He ran a Circassian school and the
  newspaper Marge / Marje.
</p>
<p>Named relatives in public sources:</p>
<ul>
  <li>
    Father: Ayoub Samkough. He died in Tripoli, Libya, in 1911.
  </li>
  <li>
    Son: Burzaj (Barzaj) Amin Samkough. He wrote Circassian history and
    fiction.
  </li>
</ul>
<p>
  No public page lists Amin with Abdul, Fakkradeen, Asima, Ismail, or
  Ibrahim as kin.
</p>

<h2>Relation to Amin</h2>
<p>
  The oral tree and Amin’s public tree use different given names. The two
  trees do not join on any published page.
</p>
<p>
  Samkough is a rare Circassian name from the same region. A same-clan
  link is possible. A close link (father, uncle, grandfather, or brother
  of Abdul) has no public proof.
</p>
<p>
  A 2019 United States obituary names Bibard Samkough, born in Syria, son
  of Amin and Said Hajo Samkough, with burial in Totowa, New Jersey.
  Sources do not prove that this Amin is the Quneitra mayor.
</p>

<h2>Sources opened for this note</h2>
<ul>
  <li>
    <a href="https://ar.wikipedia.org/wiki/%D8%A3%D9%85%D9%8A%D9%86_%D8%A3%D9%8A%D9%88%D8%A8_%D8%B3%D9%85%D9%83%D9%88%D8%BA">Arabic Wikipedia: Amin Ayoub Samkough</a>
  </li>
  <li>
    <a href="https://www.croworld.org/amin-samkough-the-recipient-of-the-2024-cro-circassian-lifetime-achievement-award/">CRO biography of Amin Samkough</a>
  </li>
  <li>
    <a href="https://www.esyria.sy/2011/09/%D8%A3%D9%88%D9%84-%D8%B1%D8%A6%D9%8A%D8%B3-%D8%A8%D9%84%D8%AF%D9%8A%D8%A9-%D9%81%D9%8A-%D8%A7%D9%84%D9%82%D9%86%D9%8A%D8%B7%D8%B1%D8%A9">eSyria on Amin as Quneitra municipal head</a>
  </li>
  <li>
    <a href="https://jinepsgazetesi.com/2022/08/suriyedeki-cerkes-okulu-ve-samkough-emin/">Jineps: Circassian school and Samkough Emin</a>
  </li>
  <li>
    <a href="http://sana-adiga.blogspot.com/2018/07/blog-post_77.html">Circassian family-name list including سمكوغ</a>
  </li>
  <li>
    <a href="https://www.lehmanfuneralhome.com/obituary/BIBARD-SAMKOUGH-1">Bibard Samkough obituary</a>
  </li>
</ul>
<p>
  Next proof needs family papers, older relatives, or Circassian community
  records in Quneitra, Damascus, or New Jersey. Public web search cannot
  close that gap.
</p>
`.trim(),
  },
];

export function listNotes(): NoteSummary[] {
  return [...notes]
    .sort((a, b) => b.date.localeCompare(a.date))
    .map(({ date, title }) => ({ date, title }));
}

export function getNote(date: string): Note | undefined {
  return notes.find((note) => note.date === date);
}
