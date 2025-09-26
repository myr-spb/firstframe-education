'use client';
import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

export function ApplicationSection() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      setIsSubmitting(true);
      const res = await fetch('https://api.staticforms.xyz/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        toast({
          title: 'Application sent',
          description: 'Thank you! We will contact you soon.',
        });
        form.reset();
      } else {
        let message = 'Please try again later.';
        try {
          const data = await res.json();
          message = (data as any)?.message || message;
        } catch (_) {
          // ignore
        }
        toast({
          title: 'Submission failed',
          description: message,
          variant: 'destructive',
        });
      }
    } catch (err) {
      toast({
        title: 'Network error',
        description: 'Could not submit the form.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  }
  return (
    <section
      id='application'
      className='pt-6 md:pt-13 pb-0 md:pb-20 bg-gray-50 relative'
    >
      <div className='absolute inset-0'>
        <div className='absolute left-1/4 top-0 bottom-0 w-px bg-gray-300'></div>
        <div className='absolute left-1/2 top-0 bottom-0 w-px bg-gray-300'></div>
        <div className='absolute left-3/4 top-0 bottom-0 w-px bg-gray-300'></div>
      </div>

      <div className='container mx-auto relative z-10'>
        <div className='mx-auto max-w-lg'>
          <div className='bg-black py-16 px-6 md:px-16'>
            <div className='text-left mb-8'>
              <h2 className='text-3xl font-normal text-white'>
                Ready to start your design journey?
              </h2>
            </div>
            <form onSubmit={onSubmit} className='space-y-6'>
              <input
                type='hidden'
                name='apiKey'
                value='sf_631661cg3n1i3k4890ake7nl'
              />

              <Input
                id='name'
                name='name'
                placeholder='Enter your full name'
                className='rounded-none bg-white border-0 text-black'
                required
              />
              <Input
                id='email'
                name='email'
                type='email'
                placeholder='Enter your email'
                className='rounded-none bg-white border-0 text-black'
                required
              />
              <Textarea
                id='motivation'
                name='message'
                placeholder='Tell us about your motivation and goals...'
                className='min-h-[120px] rounded-none bg-white border-0 text-black'
                required
              />
              <Button
                type='submit'
                className='w-full rounded-none bg-white hover:bg-gray-100 text-black text-lg py-6 font-normal'
                disabled={isSubmitting}
              >
                {isSubmitting ? 'SENDING…' : 'SUBMIT APPLICATION'}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
