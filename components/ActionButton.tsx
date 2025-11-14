'use client';

import { useState } from 'react';
import { Loader2 } from 'lucide-react';

interface ActionButtonProps {
  onClick: () => Promise<void>;
  label: string;
  variant?: 'primary' | 'danger' | 'secondary';
  disabled?: boolean;
}

/**
 * Action button with loading state (for re use)
 * 
 * Handles async operations with visual feedback
 */
export function ActionButton({
  onClick,
  label,
  variant = 'primary',
  disabled = false,
}: ActionButtonProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = async () => {
    setIsLoading(true);
    try {
      await onClick();
    } finally {
      setIsLoading(false);
    }
  };

  const variantClasses = {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white',
    danger: 'bg-red-600 hover:bg-red-700 text-white',
    secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-900',
  };

  return (
    <button
      onClick={handleClick}
      disabled={disabled || isLoading}
      className={`
        px-3 py-1.5 text-sm rounded-md font-medium transition-colors
        disabled:opacity-50 disabled:cursor-not-allowed
        flex items-center gap-2
        ${variantClasses[variant]}
      `}
    >
      {isLoading && <Loader2 className="w-3 h-3 animate-spin" />}
      {label}
    </button>
  );
}
