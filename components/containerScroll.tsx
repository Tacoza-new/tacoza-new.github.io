"use client";
import React from "react";
import { ContainerScroll } from "@/components/ui/containerScrollAnimation";
import Image from "next/image";
import OrderScreen from "@/public/images/app/order.webp";

export function HeroScrollDemo() {
  return (
    <div className="flex flex-col overflow-hidden">
      <ContainerScroll
        titleComponent={
          <>
            <h1 className="text-4xl font-semibold text-black">
              Easy.Faster.Beautiful <br />
              <span className="text-4xl md:text-[6rem] font-bold mt-1 leading-none">
                Point of Sale
              </span>
            </h1>
          </>
        }
      >
        <Image
          src={OrderScreen}
          alt="Tacoza point of sale order screen"
          className="block w-full h-auto rounded-xl"
          draggable={false}
        />
      </ContainerScroll>
    </div>
  );
}
