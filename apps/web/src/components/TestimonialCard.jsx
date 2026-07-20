import React from 'react';
import { Quote } from 'lucide-react';

/**
 * A single quote. Deliberately has no animation of its own — its parent
 * (a RevealGroup) decides when it appears, so a row of these arrives as one
 * staggered sequence instead of three cards racing each other.
 */
function TestimonialCard({ comment, author, role, image }) {
  return (
    <div className="group h-full bg-card rounded-2xl p-6 border border-border hover:border-primary/50 hover:-translate-y-1 transition-all duration-500">
      <Quote className="h-6 w-6 text-primary/50 mb-4 transition-colors duration-300 group-hover:text-primary" />

      <p className="text-sm text-muted-foreground italic leading-relaxed mb-6">
        &ldquo;{comment}&rdquo;
      </p>

      <div className="flex items-center gap-3">
        <img
          src={image}
          alt=""
          loading="lazy"
          className="w-11 h-11 rounded-full object-cover"
        />
        <div>
          <p className="font-semibold text-sm">{author}</p>
          <p className="text-xs text-muted-foreground">{role}</p>
        </div>
      </div>
    </div>
  );
}

export default TestimonialCard;
