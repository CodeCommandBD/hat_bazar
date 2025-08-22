import GoBack from "@/components/Common/GoBack";
import Logo from "@/components/Common/Logo";
import Link from "next/link";
import React from "react";

const NotFound = () => {
  return (
    <div className="bg-black/85 w-full h-screen relative">
      <GoBack></GoBack>
      <div className="max-w-md mx-auto">
        <div className="h-screen flex flex-col items-center justify-center text-center">
          <Logo className="mx-auto"></Logo>
          <h2 className="font-extrabold text-3xl leading-8 text-purple-500 my-3">
            Looking for something?
          </h2>
          <p className="font-medium text-white text-sm">
            We're sorry. The Web address you entered is not a functioning page
            on our site.
          </p>
          <Link className="w-full" href={'/'}>
            <button className="cursor-pointer font-semibold mt-3 w-full bg-purple-600 hover:bg-purple-700 text-white rounded-md py-2 px-2 duration-300">
              Go to HatBazar's home page
            </button>
          </Link>
          <Link className="w-full" href={'/help'}>
            <button className="cursor-pointer font-semibold mt-3 w-full bg-white text-black rounded-md py-2 px-2">
              Help
            </button>
          </Link>
          <div className="flex gap-2 mt-3 text-white">
            <p>Need help? Visit the </p>{" "}
            <Link href={'/help'} className="font-medium text-purple-500">Help Section</Link>{' '}
            or {' '}
            <Link href={'/contact'} className="font-medium text-purple-500">Contact Section</Link>

          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
