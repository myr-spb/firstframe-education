export function AboutSection() {
  return (
    <section
      id='about'
      className='py-12 md:py-26 pb-6 md:pb-13 relative bg-gray-50'
    >
      <div className='absolute inset-0 overflow-hidden'>
        <div className='absolute left-1/4 top-0 bottom-0 w-px bg-gray-300'></div>
        <div className='absolute left-1/2 top-0 bottom-0 w-px bg-gray-300'></div>
        <div className='absolute left-3/4 top-0 bottom-0 w-px bg-gray-300'></div>
      </div>

      <div className='px-6 md:px-32 relative z-10'>
        <div className='mx-auto max-w-4xl'>
          <div className='mx-0 md:mx-16'>
            <p className='text-xl md:text-[40px] leading-relaxed md:leading-[56px] text-black text-center font-normal mb-4 md:mb-8'>
              First Frame is a design bootcamp built for beginners who want to
              enter the creative industry.
            </p>
            <p className='text-xl md:text-[40px] leading-relaxed md:leading-[56px] text-black text-center font-normal'>
              You don't need prior experience — just curiosity and motivation.
              The course is completely free, supported by mentors and our
              community.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
