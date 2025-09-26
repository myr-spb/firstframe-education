import { Button } from '@/components/ui/button';

export function HeroSection() {
  return (
    <section className='relative overflow-hidden min-h-0 py-18 md:min-h-[80vh] flex items-center'>
      <div className='absolute inset-0 bg-gradient-to-br from-blue-200/30 via-yellow-200/40 to-yellow-300/50'></div>

      <div className='absolute inset-0 opacity-20'>
        <div className='h-full w-full relative'>
          <div className='absolute left-1/4 top-0 w-px h-full bg-gray-400'></div>
          <div className='absolute left-1/2 top-0 w-px h-full bg-gray-400'></div>
          <div className='absolute left-3/4 top-0 w-px h-full bg-gray-400'></div>
        </div>
      </div>

      <div className='relative z-10 w-full px-6 md:px-16 pb-0'>
        <div className='max-w-4xl'>
          <h1 className='text-4xl md:text-5xl lg:text-7xl xl:text-8xl font-normal text-foreground leading-tight mb-3'>
            Design Your Future
          </h1>

          <p className='text-2xl md:text-2xl text-black leading-6 mb-8 md:mb-10 max-w-2xl'>
            Unleash your creativity, master modern tools, and create your first
            projects — all for free.
          </p>

          <div className='flex'>
            <Button
              size='lg'
              className='text-base md:text-lg px-6 md:px-8 py-4 md:py-6 shadow-md hover:shadow-lg transition-shadow uppercase rounded-none'
            >
              APPLY NOW
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
