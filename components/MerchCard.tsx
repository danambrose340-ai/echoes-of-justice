import { useState } from 'react';
import Image from 'next/image';
import { apparelOffer } from '@/data/merch';
import type {
  AccessoryItem,
  ApparelItem,
  MerchColor,
  MerchOffer,
  MerchSide,
  MerchStyle,
} from '@/data/merch';

const SIZES = '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw';

const STYLES: { value: MerchStyle; label: string }[] = [
  { value: 'tee', label: 'Tee' },
  { value: 'hoodie', label: 'Hoodie' },
];
const COLORS: { value: MerchColor; label: string }[] = [
  { value: 'white', label: 'White' },
  { value: 'gray', label: 'Gray' },
  { value: 'black', label: 'Black' },
];
const SIDES: { value: MerchSide; label: string }[] = [
  { value: 'front', label: 'Front' },
  { value: 'back', label: 'Back' },
];

function Availability({ offer, label }: { offer?: MerchOffer; label: string }) {
  if (!offer || !offer.url.startsWith('https://')) {
    return (
      <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-gray-500">Coming soon</p>
    );
  }
  return (
    <div className="mt-4 flex items-center justify-between gap-3">
      <p className="text-lg font-bold text-white">
        {`$${offer.price.toFixed(2)}`}
        <span className="ml-2 text-xs font-normal text-gray-500">plus shipping and tax</span>
      </p>
      <a
        href={offer.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Buy ${label} (opens our print partner's store in a new tab)`}
        className="btn rounded-full bg-forest px-4 py-2 text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-forest-light"
      >
        Buy
      </a>
    </div>
  );
}

interface OptionGroupProps<T extends string> {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}

function OptionGroup<T extends string>({ label, options, value, onChange }: OptionGroupProps<T>) {
  return (
    <div role="group" aria-label={label} className="flex items-center gap-2">
      <span className="w-12 text-xs uppercase tracking-wider text-gray-500">{label}</span>
      <div className="flex flex-wrap gap-1">
        {options.map((opt) => {
          const selected = opt.value === value;
          return (
            <button
              key={opt.value}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(opt.value)}
              className={`min-h-[36px] rounded border px-3 text-sm font-semibold transition ${
                selected
                  ? 'border-gold bg-forest text-white'
                  : 'border-gray-700 bg-black/30 text-gray-300 hover:border-gray-500 hover:text-white'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function ApparelCard({ item }: { item: ApparelItem }) {
  const [style, setStyle] = useState<MerchStyle>('tee');
  const [color, setColor] = useState<MerchColor>('black');
  const [side, setSide] = useState<MerchSide>(item.mainSide);

  const print = side === 'front' ? item.frontPrint : item.backPrint;
  const line = side === 'front' ? item.frontLine : item.backLine;
  const src = `/images/merch/${style === 'tee' ? 'tees' : 'hoodies'}/${print}_${style}-${color}.webp`;

  return (
    <article className="brand-panel flex flex-col rounded-2xl p-4">
      <div className="relative mb-4 aspect-square overflow-hidden rounded bg-gray-200">
        <Image
          src={src}
          alt={`${item.name} ${style} in ${color}, ${side} view showing ${line}`}
          fill
          sizes={SIZES}
          className="object-contain"
        />
      </div>
      <div className="mb-4 space-y-2">
        <OptionGroup label="Style" options={STYLES} value={style} onChange={setStyle} />
        <OptionGroup label="Color" options={COLORS} value={color} onChange={setColor} />
        <OptionGroup label="View" options={SIDES} value={side} onChange={setSide} />
      </div>
      <h3 className="font-serif text-lg font-bold">{item.name}</h3>
      <p className="mt-1 text-sm text-gray-400">{item.description}</p>
      <ul className="mt-3 flex-1 space-y-1 text-sm text-gray-400">
        <li>
          <span className="font-semibold text-gray-300">Front:</span> {item.frontLine}
        </li>
        <li>
          <span className="font-semibold text-gray-300">Back:</span> {item.backLine}
        </li>
      </ul>
      <Availability
        offer={apparelOffer(item, style, color)}
        label={`${item.name} ${style} in ${color}`}
      />
    </article>
  );
}

export function AccessoryCard({ item }: { item: AccessoryItem }) {
  return (
    <article className="brand-panel flex flex-col rounded-2xl p-4">
      <div className="relative mb-4 aspect-square overflow-hidden rounded bg-gray-200">
        <Image src={item.img} alt={item.name} fill sizes={SIZES} className="object-contain" />
      </div>
      <h3 className="font-serif text-lg font-bold">{item.name}</h3>
      <p className="mt-1 flex-1 text-sm text-gray-400">{item.description}</p>
      <Availability offer={item.offer} label={item.name} />
    </article>
  );
}
