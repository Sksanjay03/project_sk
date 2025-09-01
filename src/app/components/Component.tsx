"use client";

import React from "react";

interface ComponentProps {
  className?: string;
  property1?: string;
}

export const Component: React.FC<ComponentProps> = ({ className, property1 }) => {
  return (
    <div className={`p-4 bg-white text-black rounded-xl shadow ${className}`}>
      <p className="font-bold">Get Started with your Career Plan</p>
    </div>
  );
};
