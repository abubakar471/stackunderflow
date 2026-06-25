'use client';

import React from 'react';
import { Button } from '../ui/button';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
// imported signIn from next-auth/react instead of @/auth because it is the client side wrapper and here we are using the sigIn in the client component, we use signIn from @/auth in the server side.
import { signIn } from 'next-auth/react';
import ROUTES from '@/constants/routes';

const SocialAuthForm = () => {
  const router = useRouter();

  const btnClass =
    'background-dark400_light900 body-medium text-dark200_light800 rounded-2 min-h-12 flex-1 px-4 py-3.5 dark:border-1 dark:border-neutral-800';

  const handleSignin = async (provider: 'github' | 'google') => {
    try {
      const res = await signIn(provider, {
        callbackUrl: ROUTES.HOME,
        redirect: false,
      });

      if (res.url) {
        router.push(res.url);
      } else {
        throw new Error('Sign in failed');
      }
    } catch (err) {
      console.log(err);
      toast.error('Sign in failed', {
        description: err instanceof Error ? err.message : 'An error occured during sign in',
      });
    }
  };

  return (
    <div className="mt-10 flex flex-wrap gap-2.5">
      <Button className={btnClass} onClick={() => handleSignin('google')}>
        <Image
          src={'/icons/google.svg'}
          alt="Google Sign in"
          width={20}
          height={20}
          className="invert-colors mr-2.5 object-contain"
        />

        <span>Sign in with Google</span>
      </Button>

      <Button className={btnClass} onClick={() => handleSignin('github')}>
        <Image
          src={'/icons/github.svg'}
          alt="Github Sign in"
          width={20}
          height={20}
          className="invert-colors mr-2.5 object-contain"
        />

        <span>Sign in with Github</span>
      </Button>
    </div>
  );
};

export default SocialAuthForm;
