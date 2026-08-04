import React from 'react';
import { MessageCircle, Repeat2, Heart, Share } from 'lucide-react';
import XLogo from './XLogo.jsx';

/**
 * A replica of Shah Rukh Khan's tweet, styled as a premium dark-mode card.
 * This is used on the homepage to display social proof with pixel-perfect
 * rendering and interactive states.
 */
function SRKTweetCard() {
  return (
    <div className="relative group max-w-xl mx-auto bg-[#1c1c1c]/60 backdrop-blur-md border border-white/10 rounded-2xl p-5 sm:p-6 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)] hover:border-primary/30 transition-all duration-500">
      {/* Background glow on hover */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-700 rounded-2xl" />

      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <img
            src="/srk-avatar.jpg"
            alt="Shah Rukh Khan"
            loading="lazy"
            className="w-12 h-12 rounded-full object-cover ring-2 ring-primary/10 group-hover:ring-primary/30 transition-all duration-500"
          />
          <div className="text-left">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-white text-base hover:underline cursor-pointer tracking-wide">
                Shah Rukh Khan
              </span>
              {/* Verified Badge */}
              <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#1d9bf0] text-white">
                <svg viewBox="0 0 24 24" className="w-2.5 h-2.5 fill-current">
                  <path d="M22.5 12.5c0-1.58-.875-2.95-2.148-3.6.154-.435.238-.905.238-1.4 0-2.21-1.71-3.99-3.818-3.99-.48 0-.944.09-1.37.26C14.75 2.5 13.483 1.5 12 1.5s-2.75 1-3.402 2.27c-.426-.17-.89-.26-1.37-.26-2.108 0-3.818 1.78-3.818 3.99 0 .495.084.965.238 1.4-1.273.65-2.148 2.02-2.148 3.6 0 1.58.875 2.95 2.148 3.6-.154.435-.238.905-.238 1.4 0 2.21 1.71 3.99 3.818 3.99.48 0 .944-.09 1.37-.26.652 1.27 1.918 2.27 3.402 2.27s2.75-1 3.402-2.27c.426.17.89.26 1.37.26 2.108 0 3.818-1.78 3.818-3.99 0-.495-.084-.965-.238-1.4 1.273-.65 2.148-2.02 2.148-3.6zm-12.72 4.19l-3.37-3.37 1.42-1.41 1.95 1.95 5.16-5.16 1.42 1.41-6.58 6.58z" />
                </svg>
              </span>
            </div>
            <p className="text-xs text-muted-foreground">@iamsrk · 16h</p>
          </div>
        </div>
        <XLogo className="w-5 h-5 text-muted-foreground/30 group-hover:text-muted-foreground/50 transition-colors duration-500" />
      </div>

      {/* Content */}
      <div className="mt-4 text-left">
        <p className="text-white/90 text-[15px] sm:text-[17px] font-normal leading-relaxed text-balance">
          Thank u my man&hellip; May u always remain this happy. Love the energy &amp; performance.
        </p>
      </div>

      {/* Divider */}
      <div className="my-4 border-t border-white/5" />

      {/* Footer Metrics */}
      <div className="flex items-center justify-between text-xs text-muted-foreground/75 px-1 text-left">
        <div className="flex gap-4">
          <span className="hover:text-white cursor-pointer transition-colors duration-200">
            <strong className="text-white font-semibold mr-1">98.8K</strong> Likes
          </span>
          <span className="hover:text-white cursor-pointer transition-colors duration-200">
            <strong className="text-white font-semibold mr-1">404</strong> Reposts
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-4 pt-3.5 border-t border-white/5 flex items-center justify-between text-muted-foreground/50 px-2 sm:px-4">
        <button className="hover:text-[#1d9bf0] active:scale-95 transition-all duration-200" aria-label="Reply">
          <MessageCircle className="w-4.5 h-4.5" />
        </button>
        <button className="hover:text-[#00ba7c] active:scale-95 transition-all duration-200" aria-label="Repost">
          <Repeat2 className="w-4.5 h-4.5" />
        </button>
        <button className="hover:text-[#f91880] active:scale-95 transition-all duration-200" aria-label="Like">
          <Heart className="w-4.5 h-4.5" />
        </button>
        <button className="hover:text-[#1d9bf0] active:scale-95 transition-all duration-200" aria-label="Share">
          <Share className="w-4.5 h-4.5" />
        </button>
      </div>
    </div>
  );
}

export default SRKTweetCard;
