import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import React from 'react';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function useScrollBehaviour() {
  const sliderRef = React.useRef<HTMLDivElement | null>(null);

  // variables to store scroll related values
  let isDown = React.useRef(false);
  let startX = React.useRef(0);
  let scrollLeft = React.useRef(0);

  // mouse down event
  const mouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!sliderRef.current) return;
    isDown.current = true;
    startX.current = e.pageX - sliderRef.current?.offsetLeft;
    scrollLeft.current = sliderRef.current?.scrollLeft || 0;
  }

  // stop dragging behaviour
  const mouseUp = () => {
    isDown.current = false;
  }

  const mouseLeave = () => {
    isDown.current = false;
  }

  // mouse move event
  const mouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDown.current || !sliderRef.current) return;
    e.preventDefault();

    const x = e.pageX - sliderRef.current?.offsetLeft;
    const walk = (x - startX.current) * 1.5;

    sliderRef.current.scrollLeft = scrollLeft.current - walk;
  }

  return { sliderRef, mouseDown, mouseUp, mouseLeave, mouseMove }
}