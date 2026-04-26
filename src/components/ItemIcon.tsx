import { useState } from 'react';
import { getItemIconUrl } from '../data/items';

interface ItemIconProps {
  itemId: string;
  quality?: number;
  size?: number;
  className?: string;
}

export function ItemIcon({ itemId, quality = 1, size = 32, className = '' }: ItemIconProps) {
  const [failed, setFailed] = useState(false);
  const src = getItemIconUrl(itemId, quality, size);

  if (failed) {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-md bg-gray-100 dark:bg-white/10 text-[10px] text-gray-500 ${className}`}
        style={{ width: size, height: size }}
      >
        {itemId.slice(0, 2)}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={itemId}
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      fetchPriority="low"
      referrerPolicy="no-referrer"
      className={`rounded-md object-cover ${className}`}
      onError={() => setFailed(true)}
    />
  );
}