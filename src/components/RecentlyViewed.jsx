'use client';

// components/RecentlyViewed.js
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const RECENTLY_VIEWED_KEY = 'recently_viewed_products';

// This component shows the last 3 recently viewed products from localStorage
const RecentlyViewed = () => {
  const [recent, setRecent] = useState([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Read from localStorage when the component mounts
    const stored = JSON.parse(localStorage.getItem(RECENTLY_VIEWED_KEY) || '[]');
    setRecent(stored.slice(0, 3));
  }, []);

  if (!mounted || !recent.length) return null;

  return (
    <div className="my-6">
      <h4 className="font-semibold mb-2">Recently Viewed</h4>
      <div className="flex gap-4">
        {recent.map((prod) => (
          <Link
            key={prod.id}
            href={`/products/${prod.id}`}
            className="block w-20"
          >
            {/* Only render Image if prod.image exists and is not empty */}
            {prod.image ? (
              <Image
                src={prod.image}
                alt={prod.name}
                width={80}
                height={80}
                className="rounded"
              />
            ) : (
              <div className="w-[80px] h-[80px] bg-gray-200 rounded flex items-center justify-center text-xs text-gray-500">
                No Image
              </div>
            )}
            <div className="text-xs mt-1">{prod.name}</div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default RecentlyViewed;
