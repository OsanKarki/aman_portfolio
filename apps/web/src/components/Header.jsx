import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Menu } from 'lucide-react';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { site } from '@/data/site';
import { EASE } from '@/lib/motion';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Work of Art', path: '/work-of-art' },
  { name: 'Magazine', path: '/magazine' },
  { name: 'Register', path: '/register' },
];

/**
 * The bar is deliberately static: same height, same backdrop, on every page and
 * at every scroll position. It previously shrank from 80px to 60px and faded
 * from transparent to solid as you scrolled, which meant the one element that
 * should be a fixed reference point was the one element always moving.
 *
 * It stays translucent so the hero footage still reads behind it.
 */
function Header() {
  const location = useLocation();
  const reduced = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/65">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <Link to="/" className="flex items-center group" aria-label={`${site.name} — home`}>
            <img
              src={site.images.logo}
              alt={`${site.name} logo`}
              className="h-10 w-auto transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          <nav className="hidden md:flex items-center gap-9">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative py-1.5 text-sm font-medium tracking-wide transition-colors duration-200 hover:text-primary ${
                  isActive(link.path) ? 'text-primary' : 'text-foreground'
                }`}
              >
                {link.name}

                {/* One shared underline that slides between links, rather than
                    four separate borders blinking on and off. */}
                {isActive(link.path) && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-primary"
                    transition={{ duration: reduced ? 0 : 0.45, ease: EASE }}
                  />
                )}
              </Link>
            ))}
          </nav>

          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" aria-label="Open menu">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] bg-card border-border">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <nav className="flex flex-col gap-2 mt-10">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.path}
                    initial={reduced ? { opacity: 0 } : { opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: reduced ? 0 : 0.06 * i, duration: 0.5, ease: EASE }}
                  >
                    <Link
                      to={link.path}
                      onClick={() => setIsOpen(false)}
                      className={`block py-2 text-2xl font-bold tracking-tight transition-colors duration-200 hover:text-primary ${
                        isActive(link.path) ? 'text-primary' : 'text-foreground'
                      }`}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

export default Header;
