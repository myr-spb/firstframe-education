'use client';

import { Button } from '@/components/ui/button';

export function Header() {
  return (
    <header className='sticky top-0 z-50 w-full bg-white'>
      <div className='container mx-auto flex h-16 items-center justify-between px-6 md:px-20 w-full'>
        <div className='flex items-center'>
          <span className='text-lg md:text-xl text-foreground'>FIRSTFRAME</span>
        </div>

        <nav className='hidden md:flex items-center space-x-6 absolute left-1/2 transform -translate-x-1/2'>
          <a
            href='#about'
            className='text-muted-foreground hover:text-foreground transition-colors'
          >
            About
          </a>
          <a
            href='#program'
            className='text-muted-foreground hover:text-foreground transition-colors'
          >
            Program
          </a>
          <a
            href='#instructors'
            className='text-muted-foreground hover:text-foreground transition-colors'
          >
            Instructors
          </a>
          <a
            href='#faq'
            className='text-muted-foreground hover:text-foreground transition-colors'
          >
            FAQ
          </a>
        </nav>

        <div className='flex items-center gap-4'>
          <Button
            asChild
            className='bg-black hover:bg-black/90 text-white rounded-none text-sm md:text-base px-4 md:px-6'
          >
            <a href='#application'>APPLY NOW</a>
          </Button>
        </div>
      </div>
    </header>
  );
}
