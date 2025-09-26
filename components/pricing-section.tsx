export function PricingSection() {
  return (
    <section className='bg-black text-white'>
      <div className='flex flex-col md:flex-row min-h-[200px]'>
        {/* Left side */}
        <div className='flex-1 flex items-center justify-center px-6 md:px-20 py-8 md:py-16'>
          <p className='text-lg md:text-2xl lg:text-3xl font-normal text-center md:text-left'>
            An investment in your creative future — clear pricing, no hidden
            costs.
          </p>
        </div>

        {/* White divider line - horizontal on mobile, vertical on desktop */}
        <div className='h-px md:h-auto md:w-px bg-white'></div>

        {/* Right side */}
        <div className='flex-1 flex items-center justify-center px-6 md:px-20 py-8 md:py-16'>
          <div className='text-center'>
            <p className='text-lg md:text-xl lg:text-2xl font-normal mb-4 md:mb-6'>
              Course Fee:
            </p>
            <p className='text-3xl md:text-4xl lg:text-6xl font-semibold'>
              $300
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
