import Image from "next/image";
import React from "react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid md:grid-cols-2 min-h-screen bg-indigo-500">
      {/* Left Section */}
      <div className="hidden md:flex items-center justify-center p-8 lg:p-12">
        <div className="flex flex-col items-center text-center space-y-6 max-w-2xl">
          <Image
            src="https://readymadeui.com/signin-image.webp"
            className="w-full max-w-sm object-contain mt-4"
            alt="login-image"
              width={400}
              height={400}
          />

          <div>
            <h1 className="text-white text-xl">
              "Automated Solutions for Employee Management"
            </h1>
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center justify-center p-6 sm:p-8 bg-white md:rounded-tl-[74px] md:rounded-bl-[74px] shadow-2xl">
        <div className="w-full max-w-lg">
          <div className="mb-6">
            <h1 className="text-2xl md:text-3xl lg:text-5xl font-bold text-indigo-500">
              Sajilo HR
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              Simplify HR, empower your team
            </p>
          </div>

          {children}
        </div>
      </div>
    </div>
  );
}
