// News links shown on /news. Every item points to the original report; the
// summary is our own short description, not a quotation. Add an item only after
// reading the source, and keep newest first.
export interface NewsItem {
  date: string;
  title: string;
  source: string;
  url: string;
  summary: string;
  topic: 'Police accountability' | 'Courts' | 'Legislation' | 'Missing persons';
  caseSlug?: string;
}

export const newsLastChecked = 'November 29, 2026';

export const newsItems: NewsItem[] = [
  {
    date: 'November 24, 2026',
    title: 'Court motion delays release of video from the November 4 Colorado Springs police shooting',
    source: 'Colorado Springs Gazette',
    url: 'https://gazette.com/2026/11/24/cspd-briefing-on-shooting-of-homicide-suspect-delayed-by-court-motion/',
    summary:
      'Police say a pending motion by the lawyers for Davijo Velarde, 27, temporarily blocks the department from releasing its briefing video of officers shooting him at the Aviator Apartments. The department normally releases such videos within three weeks. Velarde is charged in a separate homicide and has not been convicted.',
    topic: 'Police accountability',
  },
  {
    date: 'November 19, 2026',
    title: 'Man shot by Colorado Springs police on November 13 identified as Ramon McKoy, 41',
    source: 'Colorado Springs Gazette',
    url: 'https://gazette.com/2026/11/19/man-shot-injured-by-colorado-springs-police-identified-as-41-year-old/',
    summary:
      'Court documents say officers were called to the Shadow Mountain Apartments by a woman who reported that a man had threatened her, and that he broke free when officers tried to arrest him. McKoy survived and faces weapon, resisting-arrest and obstruction charges. The account comes from police court filings and has not been tested in court.',
    topic: 'Police accountability',
  },
  {
    date: 'November 17, 2026',
    title: 'Woman killed by Colorado Springs police at a Circle K identified as Kathy Straub, 61',
    source: 'Colorado Springs Gazette',
    url: 'https://gazette.com/2026/11/17/alleged-robber-killed-by-police-in-colorado-springs-identified/',
    summary:
      'The El Paso County Sheriff\'s Office says Straub pointed a gun at officers responding to a reported armed robbery on November 12 and did not drop it. A fundraising page for her funeral says she was in a mental health crisis. She had no public criminal case history in Colorado. A police briefing video is expected by December 3.',
    topic: 'Police accountability',
  },
  {
    date: 'November 13, 2026',
    title: 'Colorado Springs police shoot a man near Austin Bluffs Parkway, the third police shooting in nine days',
    source: 'Colorado Springs Gazette',
    url: 'https://gazette.com/2026/11/13/officers-responding-to-police-shooting-around-north-nevada-avenue/',
    summary:
      'Police say officers responding to a report that a man threatened to shoot a woman in her car fought with him, and that an officer fired when he reached for his own gun. He was hospitalized in critical but stable condition. It was the department\'s sixth police shooting of the year. The El Paso County Sheriff\'s Office is investigating all three November shootings, and the district attorney will decide whether each was justified.',
    topic: 'Police accountability',
  },
  {
    date: 'November 12, 2026',
    title: 'Woman killed by a Colorado Springs officer at a Circle K on Austin Bluffs Parkway',
    source: 'Colorado Springs Gazette',
    url: 'https://gazette.com/2026/11/12/woman-dies-in-officer-involved-shooting-at-colorado-springs-circle-k/',
    summary:
      'Responding to a reported armed robbery shortly after midnight, police say they found a woman holding a gun who pointed it at officers and did not drop it. One officer fired, and she died at the scene. She has not been publicly identified.',
    topic: 'Police accountability',
  },
  {
    date: 'November 10, 2026',
    title: 'Teen charged as an adult gets 34 years for shooting a Pueblo police captain',
    source: 'Colorado Springs Gazette',
    url: 'https://gazette.com/2026/11/10/juvenile-charged-as-adult-sentenced-in-shooting-pueblo-police-captain/',
    summary:
      'The 10th Judicial District Attorney\'s Office says a person who was 16 at the time pleaded guilty to first-degree assault and attempted first-degree assault for an April 28, 2025 shooting during a police pursuit in Pueblo. The captain and the teen were both wounded and both survived.',
    topic: 'Courts',
  },
  {
    date: 'November 5, 2026',
    title: 'Four Lakewood police agents shot on an RTD bus; Agent Nic Graham killed',
    source: 'Colorado Springs Gazette',
    url: 'https://gazette.com/2026/11/05/lakewood-police-investigating-officer-shooting-near-colfax-avenue/',
    summary:
      'Lakewood police say a man opened fire as agents tried to contact him on a bus at West Colfax Avenue and Wadsworth Boulevard. Agent Nic Graham, who joined the department in 2019, was killed, three other agents and a civilian were wounded, and the man was shot and died at the scene.',
    topic: 'Police accountability',
  },
  {
    date: 'November 4, 2026',
    title: 'Man seriously injured in gunfire with a Colorado Springs fugitive task force on North Murray Boulevard',
    source: 'Colorado Springs Gazette',
    url: 'https://gazette.com/2026/11/04/colorado-springs-officers-involved-in-shooting/',
    summary:
      'Police say a wanted man fired at task-force vehicles in an apartment parking lot and officers, including a sheriff\'s deputy, returned fire. He was hospitalized in serious but stable condition and taken into custody. No officers or bystanders were hurt.',
    topic: 'Police accountability',
  },
  {
    date: 'August 28, 2026',
    title: 'Federal judge dismisses excessive-force lawsuit against Colorado Springs and an officer',
    source: 'Colorado Politics',
    url: 'https://www.coloradopolitics.com/2026/08/28/federal-judge-dismisses-excessive-force-lawsuit-against-colorado-springs-officer/',
    summary:
      'A federal judge dismissed a lawsuit brought by a man shot by a Colorado Springs officer in June 2024, ruling the officer was protected by qualified immunity and that the complaint did not show a city policy caused the injury.',
    topic: 'Courts',
  },
  {
    date: 'August 17, 2026',
    title: 'District attorney rules the fatal shooting of Benjamin Greenfield justified',
    source: 'KRDO',
    url: 'https://krdo.com/news/2026/08/17/cspd-deadly-force-ruled-justified/',
    summary:
      'The 4th Judicial District Attorney cleared three Colorado Springs officers who fired 39 rounds in a McDonald\'s parking lot on North Academy Boulevard in April.',
    topic: 'Police accountability',
    caseSlug: 'benjamin-greenfield',
  },
  {
    date: 'June 25, 2026',
    title: 'Family sues Colorado Springs police over the shooting of Alex Martinez-Sarmiento',
    source: 'Colorado Springs Gazette',
    url: 'https://gazette.com/2026/06/25/colorado-springs-police-sued-after-deadly-shooting/',
    summary:
      'The sister of a 26-year-old man shot in the back while running from an officer downtown in July 2025 filed a lawsuit alleging a long-standing failure to train and discipline officers. The district attorney had ruled the shooting justified.',
    topic: 'Police accountability',
  },
  {
    date: 'June 10, 2026',
    title: 'Appeals court rejects deputies\' appeal in the Richard Ward lawsuit',
    source: 'Colorado Politics',
    url: 'https://www.coloradopolitics.com/2026/06/10/10th-circuit-tosses-pueblo-county-sheriff-defendants-appeal-in-fatal-shooting-lawsuit/',
    summary:
      'The Tenth Circuit left in place a ruling denying immunity to Pueblo County deputies over the 2022 shooting of Richard Ward outside a middle school.',
    topic: 'Courts',
    caseSlug: 'richard-ward',
  },
  {
    date: 'June 3, 2026',
    title: 'New Colorado law gives families faster access to body-camera footage',
    source: 'Colorado Freedom of Information Coalition',
    url: 'https://coloradofoic.org/senate-bill-provides-quicker-access-to-bodycam-footage-for-families-of-people-killed-by-law-enforcement/',
    summary:
      'Senate Bill 26-190, signed June 3, requires an agency to give the immediate family of a person killed by an officer\'s use of force all recordings of the death within 21 days, without the family having to file a misconduct complaint.',
    topic: 'Legislation',
  },
  {
    date: 'April 24, 2026',
    title: 'Body-camera footage released from the stop that ended in Benjamin Greenfield\'s death',
    source: 'Colorado Springs Gazette',
    url: 'https://gazette.com/2026/04/24/alleged-drug-deal-led-police-to-stop-man-before-trading-fire-killing-him-body-cam-shows/',
    summary:
      'Footage from one officer\'s camera shows the stop in the McDonald\'s parking lot, including an officer asking whether a noise he heard was a gunshot.',
    topic: 'Police accountability',
    caseSlug: 'benjamin-greenfield',
  },
  {
    date: 'February 4, 2026',
    title: 'Colorado Missing Persons Day observed at the State Capitol',
    source: 'Colorado Bureau of Investigation',
    url: 'https://cbi.colorado.gov/news-article/colorado-missing-persons-day-february-4-2026-ceremony-to-be-held-at-state-capitol',
    summary:
      'The state\'s annual day of recognition for missing Coloradans and their families, with a ceremony at the Capitol.',
    topic: 'Missing persons',
  },
];
