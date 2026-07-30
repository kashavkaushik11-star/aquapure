import React, { useState } from 'react';
import { Package } from 'lucide-react';

interface ProductImageProps {
  product: {
    imageType?: string;
    imageUrl?: string;
    name?: string;
  };
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  className?: string;
  fitMode?: 'cover' | 'contain';
}

export const ProductImage: React.FC<ProductImageProps> = ({
  product,
  size = 'md',
  className = '',
  fitMode = 'cover',
}) => {
  const [imageError, setImageError] = useState(false);

  const containerSizes = {
    sm: 'h-32 w-28',
    md: 'h-44 w-36',
    lg: 'h-72 w-60',
    xl: 'h-80 w-64',
    full: 'w-full h-full',
  };

  const currentSizeClass = containerSizes[size] || containerSizes.md;

  const renderFallback = () => (
    <div className={`relative flex items-center justify-center ${currentSizeClass} ${className} group select-none`}>
      <div className="w-full h-full rounded-2xl bg-gradient-to-b from-sky-50 via-white to-blue-50 p-3 border border-sky-100 flex flex-col items-center justify-center text-sky-600 space-y-2 shadow-xs">
        <Package className="w-8 h-8 text-sky-400" />
        <span className="text-[10px] font-bold text-slate-500 text-center leading-tight">{product.name || 'Aquapure Water'}</span>
      </div>
    </div>
  );

  if (!product.imageUrl || imageError) {
    return renderFallback();
  }

  const fitClass = fitMode === 'contain' ? 'object-contain' : 'object-cover';

  return (
    <div className={`relative flex items-center justify-center ${currentSizeClass} ${className} group select-none`}>
      {/* Frame Container */}
      <div className="relative w-full h-full rounded-2xl overflow-hidden bg-slate-100 shadow-xs flex items-center justify-center transition-all duration-300">
        <img
          src={product.imageUrl}
          alt={product.name || 'Aquapure Mineral Water Bottle'}
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className={`w-full h-full ${fitClass} transition-transform duration-500 group-hover:scale-105`}
        />
      </div>
    </div>
  );
};



