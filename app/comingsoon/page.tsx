'use client';

import { X, Bell, ShoppingBag, Heart } from "lucide-react";

interface ComingSoonModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ComingSoonModal({
  open,
  onClose,
}: ComingSoonModalProps) {
  if (!open) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
    >
      <div
  onClick={(e) => e.stopPropagation()}
  className="relative w-full max-w-xl h-150 rounded-3xl bg-gradient-to-br from-[#FFFDF9] via-[#FFF9F2] to-[#FDF2E8] shadow-2xl overflow-hidden"
>
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-5 top-5 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow hover:bg-gray-100 transition"
        >
          <X size={20} />
        </button>

        {/* Decorative Corners */}
        <div className="absolute left-6 top-5 text-7xl text-[#d6b37c] opacity-20 rotate-[-20deg]">
          ❀
        </div>

        <div className="absolute right-6 top-5 text-7xl text-[#d6b37c] opacity-20 rotate-[20deg]">
          ❀
        </div>

        <div className="px-8 py-12 md:px-16 md:py-16 text-center">

          {/* Circle Icon */}
          <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full border-2 border-dashed border-[#d8b27a]">
            <ShoppingBag
              size={42}
              className="text-[#6b1028]"
              strokeWidth={1.8}
            />
          </div>

          {/* Title */}
          <h1 className="mt-8 font-serif text-5xl md:text-6xl font-bold text-[#6b1028]">
            Coming Soon
          </h1>

          {/* Divider */}
          <div className="mt-6 flex items-center justify-center gap-3">
            <div className="h-px w-28 bg-[#d8b27a]" />
            <Heart className="text-[#d8b27a]" size={18} />
            <div className="h-px w-28 bg-[#d8b27a]" />
          </div>

          {/* Description */}
          <p className="mt-8 text-lg md:text-2xl leading-relaxed text-gray-700">
            We're working on something special
            <br />
            just for you. Our new collection
            <br />
            is on the way!
          </p>

          {/* Notification Card */}
          <div className="mx-auto mt-10 flex max-w-2xl flex-col md:flex-row items-center justify-between gap-6 rounded-2xl bg-[#FDF5EE] p-6 shadow">

            <div className="flex items-center gap-4">

              <div className="rounded-full bg-white p-4 shadow">
                <Bell
                  className="text-[#6b1028]"
                  size={30}
                />
              </div>

              <div className="text-left">
                <h3 className="text-2xl font-semibold text-[#6b1028]">
                  Stay Updated!
                </h3>

                <p className="text-gray-600">
                  Be the first to know when we launch.
                </p>
              </div>

            </div>

            

          </div>

          {/* Bottom Text */}
          <div className="mt-10 flex items-center justify-center gap-3">
            <div className="h-px w-20 bg-[#d8b27a]" />
            <Heart size={18} className="text-[#d8b27a]" />
            <div className="h-px w-20 bg-[#d8b27a]" />
          </div>

          <p className="mt-4 text-gray-600">
            Thank you for your patience and love.
          </p>

        </div>
      </div>
    </div>
  );
}