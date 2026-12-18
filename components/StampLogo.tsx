import Image from 'next/image';

// The postage-stamp logo: a sunset over Pikes Peak and the downtown Colorado Springs
// skyline, with the city and founding year on ribbons. The image is transparent outside
// the perforated edge, so it sits directly on the dark header and footer.

interface Props {
  className?: string;
  priority?: boolean;
}

export default function StampLogo({ className = '', priority = false }: Props) {
  return (
    <Image
      src="/images/brand/their-names-carry-on-stamp-logo.webp"
      alt="Their Names Carry On"
      width={880}
      height={547}
      priority={priority}
      className={`w-auto ${className}`}
    />
  );
}
