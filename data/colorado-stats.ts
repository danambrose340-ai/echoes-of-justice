/**
 * Colorado figures shown on the home page, a few at a time between its sections.
 *
 * Every number here was read on the source document itself on the `checked` date, and each
 * entry says exactly what the number counts and the period it covers. Do not add a figure
 * that has only been seen in a search result or a second-hand summary.
 *
 * Asked for but NOT included, because no figure could be confirmed at the source:
 *   - missing ADULTS reported per year, and how many missing-person cases are resolved.
 *     The missing-children figure below was read from screenshots of the CBI report that
 *     the site owner supplied (the twelve monthly counts add up to the report's own total);
 *     the recovery section of those screenshots was too small to read;
 *   - a STATEWIDE all-time count of officers killed on duty is deliberately left out: the
 *     site covers Denver, Colorado Springs and Pueblo, so the three area counts below are
 *     shown instead. They were counted from the Officer Down Memorial Page's Colorado list
 *     (355 officers, 1862 to November 2026) as supplied in screenshots by the site owner on
 *     December 9, 2026: every card's agency was transcribed and the transcription totalled
 *     355. An area is the city's own agencies plus its county's:
 *       Denver: Denver Police Department 74, Denver Sheriff's Department 7, Denver Park
 *         Police Department 1. Suburbs (Aurora, Lakewood, Arvada and others) not included.
 *       Colorado Springs: Colorado Springs Police Department 12, El Paso County Sheriff's
 *         Office 6, Fountain Police Department 2, Manitou Springs Police Department 1,
 *         University of Colorado at Colorado Springs Police Department 1.
 *       Pueblo: Pueblo Police Department 12, Pueblo County Sheriff's Office 5, Pueblo
 *         Constable's Office 1, Central Pueblo Marshal's Office 1.
 *     State agencies (State Patrol, Corrections and others) cannot be placed in an area
 *     from the list and are in none of the three counts.
 *   - a 2026 statewide count of police shootings (the home page shows this site's own
 *     documented count for three cities);
 *   - an all-time count of lawsuits won against police (no such count appears to exist;
 *     the Denver figures below are the closest confirmed substitutes).
 */
export interface ColoradoStat {
  id: 'homicides' | 'violent-denver' | 'violent-colorado-springs' | 'violent-pueblo' | 'foster-care' | 'denver-payouts' | 'denver-verdict'
    | 'missing-children'
    | 'officers-denver'
    | 'officers-colorado-springs'
    | 'officers-pueblo';
  /** Where the figure applies: the whole state, or one of the areas the site covers. */
  scope: 'Statewide' | 'Denver' | 'Colorado Springs' | 'Pueblo' | 'Colorado Springs area' | 'Pueblo area';
  value: string;
  label: string;
  period: string;
  note: string;
  sourceName: string;
  sourceUrl: string;
}

export const coloradoStatsChecked = 'December 9, 2026';

const CRIME_TRENDS =
  'https://cdpsdocs.state.co.us/ors/docs/briefs/2026-07_COCrimeTrendsRpt-CY2025.pdf';
const DENVER_GAZETTE =
  'https://www.denvergazette.com/2026/06/09/denver-to-pay-nearly-3m-additional-in-settlements-related-to-2020-protests/';

export const coloradoStats: ColoradoStat[] = [
  {
    id: 'homicides',
    scope: 'Statewide',
    value: '221',
    label: 'Homicides reported in Colorado',
    period: '2025',
    note: 'Down from 266 in 2024. Counts reported by Colorado law enforcement agencies; the state revises these figures as agencies update their reports.',
    sourceName: 'Colorado Division of Criminal Justice, Crime Trends report (CBI data)',
    sourceUrl: CRIME_TRENDS,
  },
  {
    id: 'violent-denver',
    scope: 'Denver',
    value: '6,854',
    label: 'Violent crimes reported by Denver police',
    period: '2025',
    note: 'Down from 7,694 in 2024, a drop of 10.9 percent. Crimes recorded by the Denver Police Department only.',
    sourceName: 'Colorado Division of Criminal Justice, Crime Trends report (CBI data)',
    sourceUrl: CRIME_TRENDS,
  },
  {
    id: 'violent-colorado-springs',
    scope: 'Colorado Springs',
    value: '3,785',
    label: 'Violent crimes reported by Colorado Springs police',
    period: '2025',
    note: 'Down from 4,005 in 2024, a drop of 5.5 percent. Crimes recorded by the Colorado Springs Police Department only, not the sheriff or neighboring towns.',
    sourceName: 'Colorado Division of Criminal Justice, Crime Trends report (CBI data)',
    sourceUrl: CRIME_TRENDS,
  },
  {
    id: 'violent-pueblo',
    scope: 'Pueblo',
    value: '1,342',
    label: 'Violent crimes reported by Pueblo police',
    period: '2025',
    note: 'Down from 1,666 in 2024, a drop of 19.4 percent. Crimes recorded by the Pueblo Police Department only.',
    sourceName: 'Colorado Division of Criminal Justice, Crime Trends report (CBI data)',
    sourceUrl: CRIME_TRENDS,
  },
  {
    id: 'foster-care',
    scope: 'Statewide',
    value: '2,978',
    label: 'Children who entered foster care in Colorado',
    period: 'Fiscal year 2024',
    note: 'Entries into care during the year, not every child investigated. 3,912 children were in care on September 30, 2024.',
    sourceName: 'Child Welfare League of America, Colorado 2026 fact sheet',
    sourceUrl: 'https://www.cwla.org/wp-content/uploads/2026/04/Colorado-2026.pdf',
  },
  {
    id: 'denver-payouts',
    scope: 'Denver',
    value: 'Almost $25 million',
    label: 'Paid out by Denver in claims related to the 2020 protests',
    period: 'As of June 2026',
    note: 'One city and one set of events. The total includes settlements, which are not court findings of wrongdoing.',
    sourceName: 'The Denver Gazette',
    sourceUrl: DENVER_GAZETTE,
  },
  {
    id: 'denver-verdict',
    scope: 'Denver',
    value: '$14 million',
    label: 'Jury verdict for 12 protesters against Denver',
    period: '2022 verdict, upheld on appeal',
    note: 'The jury found that officers violated the civil rights of 12 people during the May 2020 protests. A federal appeals court affirmed the verdict and ordered the city to pay.',
    sourceName: 'The Denver Gazette',
    sourceUrl: DENVER_GAZETTE,
  },
  {
    id: 'missing-children',
    scope: 'Statewide',
    value: '5,759',
    label: 'Reports of missing children in Colorado',
    period: '2024',
    note: 'Children under 18 only, and a count of reports rather than of individual children: a child reported missing twice is counted twice. Most reports involved teenagers aged 14 to 17.',
    sourceName: 'Colorado Bureau of Investigation, missing children report for 2024',
    sourceUrl: 'https://cbi.colorado.gov/missing-children-annual-report',
  },
  {
    id: 'officers-denver',
    scope: 'Denver',
    value: '82',
    label: 'Officers who died in the line of duty',
    period: '1862 to 2026',
    note: 'Denver Police Department (74), Denver Sheriff\'s Department (7) and Denver Park Police (1), from all causes. Suburban departments are not included.',
    sourceName: 'Officer Down Memorial Page, Colorado',
    sourceUrl: 'https://www.odmp.org/search/browse/colorado',
  },
  {
    id: 'officers-colorado-springs',
    scope: 'Colorado Springs area',
    value: '22',
    label: 'Officers who died in the line of duty',
    period: '1862 to 2026',
    note: 'Colorado Springs Police Department (12), El Paso County Sheriff\'s Office (6), Fountain (2), Manitou Springs (1) and the university police at UCCS (1), from all causes.',
    sourceName: 'Officer Down Memorial Page, Colorado',
    sourceUrl: 'https://www.odmp.org/search/browse/colorado',
  },
  {
    id: 'officers-pueblo',
    scope: 'Pueblo area',
    value: '19',
    label: 'Officers who died in the line of duty',
    period: '1862 to 2026',
    note: 'Pueblo Police Department (12), Pueblo County Sheriff\'s Office (5), and the former Pueblo Constable\'s Office (1) and Central Pueblo Marshal\'s Office (1), from all causes.',
    sourceName: 'Officer Down Memorial Page, Colorado',
    sourceUrl: 'https://www.odmp.org/search/browse/colorado',
  },
];
