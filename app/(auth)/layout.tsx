import SocialAuthForm from '@/components/forms/SocialAuthForm';
import Navbar from '@/components/navigation/navbar';
import Image from 'next/image';
import { ReactNode } from 'react';

const AuthLayout = ({ children }: { children: ReactNode }) => {
  return (
    <main>
      <Navbar />
      <section className="flex min-h-screen items-center justify-center bg-auth-light dark:bg-auth-dark bg-cover bg-center bg-no-repeat px-4 py-10">
        <div className="light-border background-light800_dark200 shadow-light100_dark100 min-w-full rounded-[10px] border px-4 sm:px-8 py-10 shadow-md sm:min-w-130">
          <div className="flex items-center justify-between gap-2">
            <div className="space-y-2.5">
              <h1 className="h2-bold text-dark-100_ligtht900">Join StackUnderflow</h1>
              <p className="paragraph-regular text-dark500_light400">
                To get your questions answered
              </p>
            </div>
            <Image
              src="/images/site-logo.svg"
              alt="StackUnderflow"
              width={50}
              height={50}
              className="object-contain rounded-md"
            />
          </div>

          {children}
          <SocialAuthForm />
        </div>
      </section>
    </main>
  );
};

export default AuthLayout;
