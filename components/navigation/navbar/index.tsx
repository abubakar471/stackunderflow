import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import Theme from './Theme';
import MobileNavigation from './MobileNavigation';

const Navbar = () => {
  return (
    <nav className="flex-between background-dark400_light900 fixed z-50 w-full gap-5 p-6 sm:px-12 shadow-light-300 dark:shadow-none">
      <Link href={'/'} className="flex items-center gap-2">
        <Image
          src={'/images/site-logo.svg'}
          width={30}
          height={30}
          alt="StackUnderflow"
          className="w-8 h-8 object-cover rounded-md"
        />

        <p className="">
          Stack
          <span className="text-primary-500 dark:text-primary-100 font-semibold">Underflow</span>
        </p>
      </Link>

      <p>Global search</p>

      <div className="flex-between gap-5">
        <Theme />
        <MobileNavigation />
      </div>
    </nav>
  );
};

export default Navbar;
