export function ProgramSection() {
  return (
    <section
      id='program'
      className='py-6 md:py-13 bg-gray-50 relative overflow-hidden'
    >
      <div className='absolute inset-0'>
        <div className='absolute left-1/4 top-0 bottom-0 w-px bg-gray-300'></div>
        <div className='absolute left-1/2 top-0 bottom-0 w-px bg-gray-300'></div>
        <div className='absolute left-3/4 top-0 bottom-0 w-px bg-gray-300'></div>
        <div className='absolute right-1/4 top-0 bottom-0 w-px bg-gray-300'></div>
      </div>

      <div className='px-6 md:px-16 lg:px-32 relative z-10'>
        <div className='grid lg:grid-cols-2 gap-6 md:gap-8 md:gap-16 items-start'>
          {/* Left side - Program Overview */}
          <div className='flex md:block'>
            <h2 className='text-2xl md:text-3xl font-normal text-black md:mb-4 leading-tight'>
              Program&ensp;
            </h2>
            <h2 className='text-2xl md:text-3xl font-normal text-black md:mb-4 leading-tight'>
              Overview
            </h2>
          </div>

          {/* Right side - Modules List */}
          <div className='space-y-6 md:space-y-8'>
            <div className='text-3xl md:text-5xl lg:text-6xl font-normal text-black leading-tight'>
              Design Basics
            </div>
            <div className='text-3xl md:text-5xl lg:text-6xl font-normal text-black leading-tight'>
              Typography & Colors
            </div>
            <div className='text-3xl md:text-5xl lg:text-6xl font-normal text-black leading-tight'>
              UI/UX Principles
            </div>
            <div className='text-3xl md:text-5xl lg:text-6xl font-normal text-black leading-tight'>
              Tools & Software
            </div>
            <div className='text-3xl md:text-5xl lg:text-6xl font-normal text-black leading-tight'>
              Projects & Portfolio
            </div>
            <div className='text-3xl md:text-5xl lg:text-6xl font-normal text-black leading-tight'>
              Career Guidance
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
