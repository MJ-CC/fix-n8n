import React from 'react';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  required?: boolean;
}

export const Textarea: React.FC<TextareaProps> = ({ label, required, className = '', ...props }) => {
  return (
    <div className="mb-4 relative">
      <label className="block text-gray-700 text-sm font-bold mb-2">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <div className="relative">
        <textarea
          className={`shadow-sm appearance-none border border-gray-300 rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent min-h-[100px] resize-y transition-all ${className}`}
          {...props}
        />
        {/* Decorative corner icon similar to the image */}
        <div className="absolute bottom-2 right-2 pointer-events-none text-gray-400">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3 h-3">
             <path fillRule="evenodd" d="M4.5 2A2.5 2.5 0 002 4.5v11A2.5 2.5 0 004.5 18h11a2.5 2.5 0 002.5-2.5v-11A2.5 2.5 0 0015.5 2h-11zm1 2.5a1 1 0 00-1 1v11a1 1 0 001 1h11a1 1 0 001-1v-11a1 1 0 00-1-1h-11zM14.5 14a.5.5 0 000 1h-9a.5.5 0 000-1h9z" clipRule="evenodd" />
          </svg>
        </div>
      </div>
    </div>
  );
};