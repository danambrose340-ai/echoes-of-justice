export type MerchStyle = 'tee' | 'hoodie';
export type MerchColor = 'white' | 'gray' | 'black';
export type MerchSide = 'front' | 'back';

// An item is for sale once it has an offer: the price charged on the print
// partner's store and the link to that product's page there. Checkout, sales
// tax and shipping all happen on the partner's site. Items without an offer
// show "Coming soon". A price here must match the partner store exactly.
export interface MerchOffer {
  price: number; // US dollars, before shipping and tax
  url: string; // https link to the product on the print partner's store
}

export type ApparelGroup ='The Collection' | 'Memorial' | 'Message Designs';

export interface ApparelItem {
  slug: string;
  name: string;
  group: ApparelGroup;
  description: string;
  frontLine: string;
  backLine: string;
  frontPrint: string;
  backPrint: string;
  mainSide: MerchSide;
  hidden?: boolean;
  storeSlug?: string; // start of this design's product links on the print partner's store
}

export interface AccessoryItem {
  slug: string;
  name: string;
  group: 'Accessories';
  description: string;
  img: string;
  offer?: MerchOffer;
}

// Flip to true once the print partner's shop is live. While false, every
// apparel item shows "Coming soon" and no Buy link is rendered.
export const ORDERING_OPEN = false;

const STORE_PRODUCTS = 'https://echoes-of-justice-shop.fourthwall.com/products';
const APPAREL_PRICES: Record<MerchStyle, number> = { tee: 29.99, hoodie: 49.99 };

// The store carries each design as two listings per garment, because one print
// file cannot suit both dark and light fabric: a "Black" listing with gold and
// red artwork, and a "White & Gray" listing with black and red artwork.
export function apparelOffer(
  item: ApparelItem,
  style: MerchStyle,
  color: MerchColor,
): MerchOffer | undefined {
  if (!ORDERING_OPEN || !item.storeSlug) return undefined;
  const listing = color === 'black' ? 'black' : 'white-gray';
  return {
    price: APPAREL_PRICES[style],
    url: `${STORE_PRODUCTS}/${item.storeSlug}-${style}-${listing}`,
  };
}

export const apparel: ApparelItem[] = [
  {
    slug: 'legacy',
    name: 'Legacy: Some Voices Never Fade',
    group: 'The Collection',
    description:
      'Some voices never fade. The Legacy piece puts Lady Justice on your back, standing over the city with her scales raised, framed by "Some Voices Never Fade. Justice Echoes Forever." A small EOJ logo sits on the left chest. Wear it for the people whose stories still need to be heard.',
    frontLine: 'EOJ left-chest logo',
    backLine:
      'Lady Justice illustration with "Some Voices Never Fade. Justice Echoes Forever." On white and gray it prints inside a black panel so the detail holds.',
    frontPrint: 'legacy-front',
    backPrint: 'legacy-back',
    mainSide: 'back',
    storeSlug: 'legacy-some-voices-never-fade',
  },
  {
    slug: 'loyalty',
    name: 'Loyalty: Every Voice Leaves a Mark',
    group: 'The Collection',
    description:
      'Every voice leaves a mark, and this design counts them. The back carries "Every Voice Leaves a Mark." over rows of tally marks, and the front wears the EOJ crest in bold blackletter. It is a quiet, steady statement for anyone who keeps showing up.',
    frontLine: 'blackletter EOJ crest with "Echoes of Justice LLC"',
    backLine: '"Every Voice Leaves a Mark." with tally marks',
    frontPrint: 'loyalty-front',
    backPrint: 'loyalty-back',
    mainSide: 'back',
    storeSlug: 'loyalty-every-voice-leaves-a-mark',
  },
  {
    slug: 'minimal',
    name: 'Minimal: Justice Echoes Forever',
    group: 'The Collection',
    description:
      'The cleanest piece in the line. A small EOJ mark on the chest, and on the back a round badge reading "Justice Echoes Forever" and "Some Voices Never Fade" around a sound wave. Easy to wear every day, and it still says something.',
    frontLine: 'small EOJ left-chest logo',
    backLine: 'circular "Justice Echoes Forever" badge with sound wave',
    frontPrint: 'minimal-front',
    backPrint: 'minimal-back',
    mainSide: 'back',
    storeSlug: 'minimal-justice-echoes-forever',
  },
  {
    slug: 'pressure',
    name: 'Pressure Creates Power',
    group: 'The Collection',
    description:
      'Pressure creates power. The front says it in heavy block and brushed script, and the back shows the scales of justice over the words "Wear the Movement." Made for the ones who push back and keep going.',
    frontLine: '"Pressure Creates Power"',
    backLine:
      'scales of justice with "Wear the Movement." On white and gray it prints inside a black panel.',
    frontPrint: 'pressure-front',
    backPrint: 'pressure-back',
    mainSide: 'front',
    storeSlug: 'pressure-creates-power',
  },
  {
    slug: 'truth',
    name: 'Truth: Built From Truth',
    group: 'The Collection',
    description:
      'Everything worth standing on is built from truth. The back reads "Built From Truth." in tall condensed letters over a sound wave, signed "Justice Echoes Forever." The front keeps it simple with a stacked Echoes of Justice chest mark.',
    frontLine: 'stacked "Echoes of Justice" left-chest logo',
    backLine: '"Built From Truth." with sound wave and "Justice Echoes Forever."',
    frontPrint: 'truth-front',
    backPrint: 'truth-back',
    mainSide: 'back',
    storeSlug: 'truth-built-from-truth',
  },
  {
    slug: 'justice-delayed',
    name: 'Justice Delayed Is Justice Denied',
    group: 'Message Designs',
    description:
      'The front carries the full Echoes of Justice crest, scales and sound waves, over "Truth. Accountability. Change." The back says what too many families already know: "Justice Delayed Is Justice Denied." A shirt that starts the conversation from both sides.',
    frontLine: 'EOJ scales crest with "Echoes of Justice LLC" and "Truth. Accountability. Change."',
    backLine: '"Justice Delayed Is Justice Denied" with the EOJ mark',
    frontPrint: 'blue-eoj-front',
    backPrint: 'justice-delayed-back',
    mainSide: 'back',
    storeSlug: 'justice-delayed-is-justice-denied',
  },
  {
    slug: 'every-voice-matters',
    name: 'Every Voice Matters',
    group: 'Message Designs',
    description:
      'Every voice matters, especially the ones that were silenced. The back shows the scales of justice rising out of a sound wave, with "Speak for Those Who Can\'t." The front pairs the Echoes of Justice name with a mountain range and "Justice Through Truth, Change Through Action."',
    frontLine:
      'Echoes of Justice LLC arc with scales, mountains and "Justice Through Truth, Change Through Action"',
    backLine: '"Every Voice Matters" with scales, sound wave and "Speak for Those Who Can\'t"',
    frontPrint: 'mountain-front',
    backPrint: 'every-voice-matters-back',
    mainSide: 'back',
    storeSlug: 'every-voice-matters',
  },
];

const accessory = (slug: string, name: string, description: string): AccessoryItem => ({
  slug,
  name,
  group: 'Accessories',
  description,
  img: `/images/merch/accessories/${slug}.webp`,
});

export const accessories: AccessoryItem[] = [
  accessory(
    'bumper-sticker',
    'Justice Through Truth Bumper Sticker',
    'Take the message on the road. Bold stacked lettering reads "Justice Through Truth, Change Through Action," signed with the EOJ mark. Black background, made to be read from the next lane.',
  ),
  accessory(
    'button-pin',
    "Speak for Those Who Can't Button Pin",
    'A round black pin that says it plainly: "Speak for Those Who Can\'t." Clip it to a jacket, bag or lanyard and carry the message wherever you go.',
  ),
  accessory(
    'coffee-mug',
    'EOJ Coffee Mug',
    'Start the day with a reminder of what you stand for. A black mug printed with the Echoes of Justice scales crest.',
  ),
  accessory(
    'keychain',
    'EOJ Keychain',
    'A round metal keychain with the Echoes of Justice crest. Small enough to carry every day, a quiet sign of the movement on your keys.',
  ),
  accessory(
    'memorial-bracelet',
    'Never Forgotten Memorial Bracelet',
    'Wear their memory on your wrist. A black band reading "Never Forgotten, Never Silenced" with the EOJ mark, for anyone who has lost someone and refuses to let their story end.',
  ),
  accessory(
    'memorial-candle',
    'Their Voices Live On Memorial Candle',
    'Light it for someone you love. The candle reads "Their Voices Live On. Their Lives Matter." with the EOJ mark, for vigils, memorials or a quiet moment at home.',
  ),
  accessory(
    'tumbler',
    'EOJ Tumbler',
    'A black tumbler with a lid, printed with the Echoes of Justice crest. Keeps you going at rallies, at work or on the drive.',
  ),
  accessory(
    'water-bottle',
    'EOJ Water Bottle',
    'A black water bottle with the Echoes of Justice crest. Fill it up and bring the message to the gym, the march or the office.',
  ),
  accessory(
    'window-decal',
    'EOJ Window Decal',
    'A round decal of the full Echoes of Justice crest, scales and all. Made for car windows, laptops and storefronts.',
  ),
  accessory(
    'yard-sign',
    'Every Voice Matters Yard Sign',
    'Put it where your neighbors can see it. The yard sign carries the Echoes of Justice crest and "Every Voice Matters," with stakes for the lawn.',
  ),
];
