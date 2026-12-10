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
 *   - an all-time count of officers killed on duty (the home page already shows the
 *     Officer Down Memorial Page figure for 1926 to 2026);
 *   - a 2026 statewide count of police shootings (the home page shows this site's own
 *     documented count for three cities);
 *   - an all-time count of lawsuits won against police (no such count appears to exist;
 *     the Denver figures below are the closest confirmed substitutes).
 */
export interface ColoradoStat {
  id: 'homicides' | 'violent-crimes' | 'foster-care' | 'denver-payouts' | 'denver-verdict' | 'missing-children';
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
    value: '221',
    label: 'Homicides reported in Colorado',
    period: '2025',
    note: 'Down from 266 in 2024. Counts reported by Colorado law enforcement agencies; the state revises these figures as agencies update their reports.',
    sourceName: 'Colorado Division of Criminal Justice, Crime Trends report (CBI data)',
    sourceUrl: CRIME_TRENDS,
  },
  {
    id: 'violent-crimes',
    value: '28,212',
    label: 'Violent crimes reported in Colorado',
    period: '2025',
    note: 'Down from 31,584 in 2024, a drop of 10.7 percent in the violent crime rate.',
    sourceName: 'Colorado Division of Criminal Justice, Crime Trends report (CBI data)',
    sourceUrl: CRIME_TRENDS,
  },
  {
    id: 'foster-care',
    value: '2,978',
    label: 'Children who entered foster care in Colorado',
    period: 'Fiscal year 2024',
    note: 'Entries into care during the year, not every child investigated. 3,912 children were in care on September 30, 2024.',
    sourceName: 'Child Welfare League of America, Colorado 2026 fact sheet',
    sourceUrl: 'https://www.cwla.org/wp-content/uploads/2026/04/Colorado-2026.pdf',
  },
  {
    id: 'denver-payouts',
    value: 'Almost $25 million',
    label: 'Paid out by Denver in claims related to the 2020 protests',
    period: 'As of June 2026',
    note: 'One city and one set of events. The total includes settlements, which are not court findings of wrongdoing.',
    sourceName: 'The Denver Gazette',
    sourceUrl: DENVER_GAZETTE,
  },
  {
    id: 'denver-verdict',
    value: '$14 million',
    label: 'Jury verdict for 12 protesters against Denver',
    period: '2022 verdict, upheld on appeal',
    note: 'The jury found that officers violated the civil rights of 12 people during the May 2020 protests. A federal appeals court affirmed the verdict and ordered the city to pay.',
    sourceName: 'The Denver Gazette',
    sourceUrl: DENVER_GAZETTE,
  },
  {
    id: 'missing-children',
    value: '5,759',
    label: 'Reports of missing children in Colorado',
    period: '2024',
    note: 'Children under 18 only, and a count of reports rather than of individual children: a child reported missing twice is counted twice. Most reports involved teenagers aged 14 to 17.',
    sourceName: 'Colorado Bureau of Investigation, missing children report for 2024',
    sourceUrl: 'https://cbi.colorado.gov/missing-children-annual-report',
  },
];
