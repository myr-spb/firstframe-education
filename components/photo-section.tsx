export function PhotoSection() {
  return (
    <section className='w-full h-70 md:h-screen relative overflow-hidden'>
      <img
        src='/team.jpg'
        alt='Our team'
        className='absolute inset-0 w-full h-full object-cover'
      />
      <div className='absolute inset-0 bg-black/20' aria-hidden='true' />
    </section>
  );
}
