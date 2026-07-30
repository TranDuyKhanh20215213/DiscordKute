import React from 'react';

interface LinkPreviewEmbedProps {
  preview: {
    siteName?: string;
    title: string;
    description?: string;
    url: string;
    image?: string;
  };
}

export const LinkPreviewEmbed: React.FC<LinkPreviewEmbedProps> = ({ preview }) => {
  return (
    <div className="mt-2 bg-[#2b2d31] border-l-4 border-[#00a8fc] rounded-r-lg p-3 max-w-xl shadow-md flex items-center justify-between gap-3">
      <div className="space-y-1 flex-1 min-w-0">
        <span className="text-[10px] uppercase font-bold text-[#949ba4] block">
          {preview.siteName || 'Google Docs'}
        </span>
        <a
          href={preview.url}
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold text-sm text-[#00a8fc] hover:underline block truncate"
        >
          {preview.title}
        </a>
        {preview.description && (
          <p className="text-xs text-[#949ba4] line-clamp-2">
            {preview.description}
          </p>
        )}
      </div>
      {preview.image && (
        <img
          src={preview.image}
          alt="Preview"
          className="w-16 h-16 rounded border border-[#3f4147] object-cover shrink-0"
        />
      )}
    </div>
  );
};
