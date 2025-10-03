import { Card, CardContent } from '@/components/ui/card';

const instructors = [
  {
    name: 'Ivan Petrov',
    role: 'UI/UX Designer',
    bio: 'UI/UX Designer with 7+ years of experience in international startups.',
    image: '/ph1.png',
  },
  {
    name: 'Olena Koval',
    role: 'Graphic Designer',
    bio: 'Graphic Designer specializing in branding and visual identity.',
    image: '/ph2.jpg',
  },
];

export function InstructorsSection() {
  return (
    <section
      id='instructors'
      className='pb-7 md:pb-26 pt-6 md:pt-13 bg-gray-50 relative overflow-hidden'
    >
      <div className='absolute inset-0'>
        <div className='absolute left-1/4 top-0 bottom-0 w-px bg-gray-300'></div>
        <div className='absolute left-2/4 top-0 bottom-0 w-px bg-gray-300'></div>
        <div className='absolute left-3/4 top-0 bottom-0 w-px bg-gray-300'></div>
      </div>

      <div className='px-6 md:px-20 relative z-10'>
        <div className='text-center mb-8 md:mb-16'>
          <h2 className='text-2xl md:text-3xl font-normal text-black mb-4 md:mb-8'>
            Meet Your Instructors
          </h2>
        </div>

        <div className='flex flex-col md:flex-row justify-center py-4 md:gap-12'>
          {instructors.map((instructor, index) => (
            <Card
              key={index}
              className='bg-transparent border-none shadow-none text-center'
            >
              <CardContent className='p-0'>
                <div className='mb-4 md:mb-6'>
                  <img
                    src={instructor.image || '/placeholder.svg'}
                    alt={instructor.name}
                    className='w-60 h-60 md:w-80 md:h-80 object-cover mx-auto'
                  />
                </div>
                <h3 className='text-lg md:text-xl font-normal text-black mb-2'>
                  {instructor.name}
                </h3>
                <p className='text-sm md:text-base font-normal text-black mb-3 md:mb-4'>
                  {instructor.role}
                </p>
                <p className='text-sm md:text-base font-normal text-gray-600 leading-relaxed max-w-xs mx-auto'>
                  {instructor.bio}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
