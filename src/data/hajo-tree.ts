import type { Person } from "./family-tree";

const ancestryList: Person["sources"] = [
  {
    label: "Ancestry, HajoFamilyTree (list of people, surname Hajo)",
    href: "https://www.ancestry.com/family-tree/tree/190090523/listofallpeople?rows=100&surname=Hajo",
  },
];

const ancestryChart: Person["sources"] = [
  {
    label: "Ancestry, HajoFamilyTree (vertical chart)",
    href: "https://www.ancestry.com/family-tree/tree/190090523",
  },
];

const ancestryNote =
  "Dates and places are taken from the Ancestry list view, as written there. Parent-child links are taken from the vertical Ancestry chart. Only people Ancestry listed with the surname Hajo are named here; spouses with other surnames are copied from the chart as spouses, not as extra Hajo records.";

function listed(person: Person): Person {
  return {
    ...person,
    note: [person.note, ancestryNote].filter(Boolean).join(" "),
    sources: [
      ...(person.sources ?? []),
      ...ancestryList,
      ...ancestryChart,
    ],
  };
}

export const sadiehHajo: Person = {
  name: "Sadieh Hajo",
  gender: "female",
  otherSpellings: ["Saedia", "Sadea", "Said Hajo"],
  born: "1915",
  birthplace: "Quneitra, Syrian Arab Republic",
  spouses: [
    {
      name: "Amin Samkough",
      href: "/people/amin-samkough/",
      born: "1900",
      died: "May 1952",
      birthplace: "Quneitra, Syria",
    },
  ],
  summary: [
    "Sadieh Hajo married Amin Samkough. Ancestry lists her as Saedia Hajo, born 1915 in Quneitra. Family knowledge treats Saedia and Sadieh as the same person. Bibard Samkough’s 2019 funeral notice spells the name Said Hajo.",
    "Ancestry’s vertical chart places her among the children of Omar Hajo (1878–1949), next to Mohammed Fakhri Hajo. Family knowledge already treated Fakhri as her brother. Ancestry pairs Omar with Ilman Lawej (1890–1917); that death year is before several of Omar’s children’s listed births, so Ilman is not treated here as a settled mother of Sadieh.",
  ],
  note: "Ancestry’s list also gives a death year of 1918 in Quneitra. That cannot be right if she is Amin Samkough’s wife: Amin died in 1952, and their son Zaramouk was born in 1933. The 1918 death is kept here as what Ancestry shows, not as a settled fact.",
  sources: [...ancestryList, ...ancestryChart],
};

export const fakhriHajou: Person = {
  name: "Fakhri Hajou",
  gender: "male",
  arabicName: "فخري حاجو",
  otherSpellings: [
    "Mohammed Fakhri Hajo",
    "Fahri Khazhu",
    "Fakhri Khazhu",
    "Fahri Xazhu",
    "Khazhu Fakhri",
    "Фахри Хажу",
  ],
  label: "Brother of Sadieh Hajo",
  born: "1921",
  died: "2012",
  birthplace: "Quneitra, Syrian Arab Republic",
  deathplace: "New Jersey",
  href: "/people/fakhri-hajou/",
  summary: [
    "Fakhri Hajou taught at the Circassian national school in Quneitra in the 1930s, the school opened by Amin Samkough’s circle. Kushkhabiev lists him among the staff from Quneitra, together with Amin Samkough, Ahmed Kat, Latif Ujukh and Charlotte Gutuk. Mirzoev’s article on the school also names him as a teacher and as one of the teacher-poets, with Amin Samkough, Ahmad Kat, Ibrahim Tsey, Sheikh-Said Shapsug and Harun Batoko (Blanao).",
    "Ancestry lists him as Mohammed Fakhri Hajo, born 1921 in Quneitra and died 2012 in New Jersey. Family knowledge treats Mohammed Fakhri Hajo and Fakhri Hajou as the same person.",
    "He belongs to the Hajo family, which is extended family of the Samkoughs: his sister Sadieh Hajo (also written Saedia, Sadea, and, in Bibard Samkough’s 2019 funeral notice, Said Hajo) married Amin Samkough. School lists name Fakhri as Amin’s colleague, not as kin. The brother relationship is family knowledge added on this site. Ancestry’s vertical chart also places him and Saedia as children of Omar Hajo (1878–1949).",
    "A birth year of 1921 would make him young to teach at the school in the early 1930s. That date comes from Ancestry and still needs checking against the school sources.",
  ],
  note: "Do not confuse him with Fahri Huvaj, a later Circassian writer in Turkey. The poem titles cited by Mirzoev come from an informant and from Mukhamed Khafitse’s 2000 book, which has not been checked firsthand.",
  sources: [
    {
      label: "Kushkhabiev, Circassian community in Syria (summary)",
      href: "/people/amin-samkough/research/kushkhabiev-circassian-community-in-syria/",
    },
    {
      label: "Mirzoev, Circassian school in Syria (full translation)",
      href: "/people/amin-samkough/research/circassian-school-in-syria-full-translation/",
    },
    {
      label: "Jineps, Circassian school and Samkough Emin",
      href: "/people/amin-samkough/research/jineps-circassian-school-and-samkough-emin/",
    },
    ...ancestryList,
    ...ancestryChart,
  ],
};

const ilmanLawej: Person = {
  name: "Ilman Lawej",
  gender: "female",
  born: "1890",
  died: "1917",
  note: "Shown on Ancestry as the spouse of Omar Hajo (1878–1949), labelled as Nabil’s great-grandmother. Her listed death year of 1917 is before several of Omar’s children’s listed births. Copied as the chart shows the couple; not treated as a settled mother of those later children.",
};

const omarHajo1878: Person = listed({
  name: "Omar Hajo (1878)",
  gender: "male",
  otherSpellings: ["Omar Hajo"],
  born: "1878",
  birthplace: "Inebol, Bursa, Turkey",
  died: "1949",
  deathplace: "Kuneitra, Syria",
  label: "Father of Sadieh Hajo and Fakhri Hajou",
  note: "Ancestry lists two people named Omar Hajo. This one was born in 1878. The vertical chart places him as a child of Osman Ibrahim Hajo and Naoe, and as Nabil’s great-grandfather, paired with Ilman Lawej.",
  spouses: [ilmanLawej],
});

/**
 * Sadieh Hajo and Fakhri Hajou. Ancestry’s chart names Omar Hajo (1878–1949)
 * as their father. Shown on the extended family trees page, not on the
 * Samkough tree.
 */
export const hajoTree: Person = {
  ...omarHajo1878,
  children: [sadiehHajo, fakhriHajou],
};

const nabilYadekHajo = listed({
  name: "Nabil Yadek Hajo",
  gender: "male",
  born: "30 July 1962",
  birthplace: "Damascus, Syria",
  living: true,
  spouses: [
    {
      name: "Catherine A Moran",
      gender: "female",
      born: "1960",
      living: true,
    },
  ],
  children: [
    listed({
      name: "Margaret Fariha Hajo",
      gender: "female",
      otherSpellings: ["Margaret F Hajo"],
      born: "17 December 1996",
      birthplace: "Englewood, New Jersey",
      living: true,
    }),
  ],
});

const yadinMHajo = listed({
  name: "Yadin M Hajo",
  gender: "male",
  otherSpellings: ["Yadig M. Hajo"],
  born: "22 March 1937",
  birthplace: "Quneitra, Syrian Arab Republic",
  died: "25 October 2016",
  deathplace: "Haledon, Passaic, New Jersey, USA",
  label: "Nabil’s father on the Ancestry chart",
  spouses: [
    {
      name: "Fatima Shojokov",
      gender: "female",
      born: "1938",
      living: true,
    },
  ],
  children: [
    nabilYadekHajo,
    listed({
      name: "Fadi Hajo",
      gender: "male",
      born: "14 April 1965",
      birthplace: "Jableh, Syria",
      living: true,
    }),
    listed({
      name: "Ziyad Hajo (1967)",
      gender: "male",
      otherSpellings: ["Zyid Hajo"],
      born: "21 July 1967",
      birthplace: "Damascus, Syria",
      living: true,
      note: "Ancestry lists two people named Ziyad Hajo. This one was born in 1967. The chart spells the name Zyid.",
      spouses: [
        {
          name: "Maryam O Abdallah",
          gender: "female",
          born: "1973",
          living: true,
        },
      ],
    }),
    listed({
      name: "Nancy Hajo",
      gender: "female",
      born: "1 September 1974",
      birthplace: "Paterson, New Jersey, USA",
      living: true,
    }),
  ],
});

const mohamedShukriHajo = listed({
  name: "Mohamed Shukri Hajo",
  gender: "male",
  otherSpellings: ["Mohamed S Hajo"],
  born: "about 1918",
  birthplace: "Quneitra, Syrian Arab Republic",
  died: "9 September 1936",
  deathplace: "Quneitra, Syrian Arab Republic",
  label: "Nabil’s grandfather on the Ancestry chart",
  note: "Ancestry hangs Yadin M Hajo (born 1937) under Mohamed Shukri Hajo, whose listed death is 9 September 1936. Copied as the chart shows; the dates are not treated as settled. The chart also shows Omar M, Emad, and Mona Moussaibek on this branch; they are not named Hajo, so they are not added as records here.",
  spouses: [
    {
      name: "Hidieh Kousha",
      gender: "female",
      otherSpellings: ["Hadieh Kousha"],
      born: "1920",
      died: "1991",
    },
  ],
  children: [yadinMHajo],
});

const ramziHajo = listed({
  name: "Ramzi Hajo",
  gender: "male",
  born: "8 October 1920",
  birthplace: "Syria",
  died: "15 February 1998",
  deathplace: "Palisades, New Jersey",
  spouses: [
    {
      name: "Huria Libzo",
      gender: "female",
      born: "1928",
      living: true,
    },
  ],
  note: "The vertical chart marks children under Ramzi, but that branch was collapsed in the screenshot, so those children are not placed.",
});

const omarHajoOnChart: Person = {
  ...omarHajo1878,
  children: [
    sadiehHajo,
    ramziHajo,
    fakhriHajou,
    listed({
      name: "Aisha Hajo",
      gender: "female",
      born: "1924",
      birthplace: "Quneitra, Syrian Arab Republic",
      died: "2008",
      deathplace: "New Jersey",
    }),
    listed({
      name: "Aniseh Hajo",
      gender: "female",
      born: "30 July 1931",
      birthplace: "Quneitra, Syrian Arab Republic",
      died: "5 December 2019",
      deathplace: "Haledon, Passaic, New Jersey, USA",
    }),
    mohamedShukriHajo,
  ],
};

const osmanIbrahimHajo = listed({
  name: "Osman Ibrahim Hajo",
  gender: "male",
  otherSpellings: ["Osman I Hajo"],
  born: "1826",
  birthplace: "Caucasus",
  died: "Unknown",
  deathplace: "Quneitra, Syrian Arab Republic",
  label: "Nabil’s 2nd great-grandfather on the Ancestry chart",
  spouses: [
    {
      name: "Naoe",
      gender: "female",
      born: "1855",
    },
  ],
  children: [
    listed({
      name: "Bashir Hajo",
      gender: "male",
      otherSpellings: ["Bokriali Hajo"],
      born: "1881",
      birthplace: "Batley",
    }),
    listed({
      name: "Ismail Hajo",
      gender: "male",
      born: "1883",
      birthplace: "Batley",
    }),
    omarHajoOnChart,
  ],
});

const ibrahimHajo = listed({
  name: "Ibrahim Hajo",
  gender: "male",
  born: "about 1805",
  birthplace: "Caucasus",
  label: "Nabil’s 3rd great-grandfather on the Ancestry chart",
  children: [
    listed({
      name: "Musa Ibrahim Hajo",
      gender: "male",
      otherSpellings: ["Musa I Hajo"],
      born: "1823",
      birthplace: "Caucasus",
      deathplace: "Caucasus",
      deceased: true,
    }),
    listed({
      name: "Saeed Ibrahim Hajo",
      gender: "male",
      otherSpellings: ["Saeed I Hajo"],
      born: "1829",
      birthplace: "Caucasus",
    }),
    osmanIbrahimHajo,
    listed({
      name: "Mohamed Hajo (1838)",
      gender: "male",
      born: "1838",
      birthplace: "Caucasus",
      note: "Ancestry lists two people named Mohamed Hajo. This one has a birth year of 1838.",
    }),
    listed({
      name: "Mahmoud Hajo",
      gender: "male",
      otherSpellings: ["Mahmod Hajo"],
      born: "1850",
      birthplace: "Caucasus",
      spouses: [
        {
          name: "Karizat",
          gender: "female",
          note: "Ancestry shows this spouse as “? Karizat”.",
        },
      ],
    }),
  ],
});

const unplacedOnChart: Person[] = [
  listed({
    name: "Adam Hajo",
    gender: "male",
    born: "21 March 2001",
    birthplace: "New Jersey, USA",
  }),
  listed({ name: "Albert Hajo", gender: "male" }),
  listed({ name: "Bastian Hajo", born: "1962" }),
  listed({
    name: "Daniel Hajo",
    gender: "male",
    born: "3 May 1954",
    birthplace: "New Jersey, USA",
  }),
  listed({
    name: "Fawaz Hajo",
    gender: "male",
    born: "1930",
    birthplace: "Kuneitra, Syria",
  }),
  listed({ name: "Janti Hajo" }),
  listed({
    name: "Lana Hajo",
    gender: "female",
    born: "2 March 1957",
  }),
  listed({
    name: "Mohamed Hajo (dates unknown)",
    gender: "male",
    note: "Ancestry lists two people named Mohamed Hajo. This one has no birth or death date in the list view.",
  }),
  listed({
    name: "Nadia Fatima Hajo",
    gender: "female",
    born: "18 October 1999",
  }),
  listed({
    name: "Nart Hajo",
    born: "1961",
  }),
  listed({
    name: "Natasha T Hajo",
    gender: "female",
    born: "May 1997",
    birthplace: "New Jersey, USA",
  }),
  listed({
    name: "Nawaf R Hajo",
    gender: "male",
    born: "28 November 1967",
    birthplace: "Quneitra, Syrian Arab Republic",
  }),
  listed({
    name: "Nores Hajo",
    born: "1967",
  }),
  listed({
    name: "Omar Hajo (1958)",
    gender: "male",
    born: "12 October 1958",
    birthplace: "Quneitra, Syrian Arab Republic",
    note: "Ancestry lists two people named Omar Hajo. This one was born in 1958.",
  }),
  listed({
    name: "Salam Hajo",
    born: "10 March 2007",
    birthplace: "New Jersey, USA",
  }),
  listed({ name: "Salchit Hajo" }),
  listed({
    name: "Shan O Hajo",
    born: "16 September 1966",
    birthplace: "Kuneitra, Syrian Arab Republic",
  }),
  listed({
    name: "Shawkat Hajo",
    born: "24 June 1969",
  }),
  listed({ name: "Yeddin Hajo" }),
  listed({ name: "Yousef Hajo", gender: "male" }),
  listed({
    name: "Zaher B Hajo",
    gender: "male",
    born: "27 August 1964",
    birthplace: "Quneitra, Syria",
  }),
  listed({
    name: "Zawer Hajo",
    born: "1965",
  }),
  listed({
    name: "Ziyad Hajo (1960)",
    gender: "male",
    born: "25 July 1960",
    birthplace: "Quneitra, Syrian Arab Republic",
    note: "Ancestry lists two people named Ziyad Hajo. This one was born in 1960.",
  }),
];

/**
 * Everyone Ancestry listed with the surname Hajo (44 people). Parent-child
 * links follow the vertical Ancestry chart. People on the Hajo list who
 * were not shown as a child on that chart sit in a separate group so they
 * are not attached to Ibrahim by guesswork.
 */
export const ancestryHajoTree: Person = {
  name: "Unknown",
  label: "Hajo family on Ancestry (44 people named Hajo)",
  note: "Taken from the Ancestry list filtered to surname Hajo (44 of 44 people). Parent-child links follow the vertical chart: Ibrahim Hajo is the root of that chart. People who appear on the Hajo list but were not shown as a child on this screenshot are listed separately, not attached as Ibrahim’s children.",
  sources: [...ancestryList, ...ancestryChart],
  children: [
    ibrahimHajo,
    {
      name: "Unknown",
      label:
        "On the Ancestry Hajo list, not shown as a child on this vertical chart",
      note: "These people are on Ancestry’s surname-Hajo list. The vertical chart screenshot does not show a parent for them (some branches were collapsed). They are not attached to Ibrahim Hajo.",
      children: unplacedOnChart,
    },
  ],
};
