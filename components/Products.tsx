'use client';
import localFont from "next/font/local"
import Image from "next/image";
import { Badge } from '@/components/ui/badge';
import React from "react";

const integralCf = localFont({
    src: '../lib/fonts/integralcf-bold.otf'
})

interface ProductSectionProps {
    title: string;
    children?: React.ReactNode;
}

export function ProductSection({ title, children }: ProductSectionProps) {
    const sliderRef = React.useRef<HTMLDivElement | null>(null);

    // variables to store scroll related values
    const isDown = React.useRef(false);
    const startX = React.useRef(0);
    const scrollLeft = React.useRef(0);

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

    return (
        <section className="pt-12.5 lg:pt-13" >
            <h2 className={`${integralCf.className} text-2xl lg:text-5xl mb-8 lg:mb-13.75 text-center`}>{title}</h2>
            <div
                className="flex relative gap-5 overflow-x-scroll px-4 lg:px-25 cursor-grab active:cursor-grabbing select-none no-scrollbar"
                ref={sliderRef}
                onMouseDown={mouseDown}
                onMouseMove={mouseMove}
                onMouseUp={mouseUp}
                onMouseLeave={mouseLeave}
            >
                {children}
            </div>
        </section>
    )
}

interface RatingProps {
    rating: number;
    showLabel?: boolean;
    size?: 'md' | 'lg';
}

export function Rating({ rating, showLabel = true, size = 'md' }: RatingProps) {
    return (
        <div className="flex gap-3.25">
            <div className="flex gap-[5.31px]">
                {
                    Array.from({ length: Math.floor(rating) }, (_, i) => i).map((index) => (
                        <Image src='/fullStar.svg' key={index} height={size == 'md' ? 15.47 : 19.19} width={size == 'md' ? 15.47 : 19.19} className={`lg:h-[${size === 'md' ? '18.49px' : '22.58px'}] lg:w-[${size === 'md' ? '18.49px' : '22.58px'}]`} alt="Full Star" />
                    ))
                }
                {
                    (rating % 2) != 0 &&
                    <Image src='/halfStar.svg' height={size == 'md' ? 13.99 : 17.71} width={size == 'md' ? 7.36 : 11.08} className={`lg:h-[${size == 'md' ? '16.72' : '20.81'}] lg:w-[${size === 'md' ? '8.79' : '12.88'}]`} alt="Full Star" />
                }
            </div>
            {
                showLabel && <span className="text-xs lg:text-sm">{rating.toFixed(1)}/<span className="text-muted">5</span></span>
            }
        </div>
    )
}

interface ProductProps {
    image: string;
    title: string;
    price: string;
    priceBefore?: string;
    offer?: string;
}

export function Product({ image, title, rating, price, priceBefore, offer }: ProductProps & RatingProps) {
    return (
        <div className="static cursor-pointer group">
            <figure className="lg:group-hover:scale-105 origin-top transition-all h-50 w-49.5 lg:h-74.5 lg:w-73.75 relative rounded-[20px] overflow-hidden">
                <Image src={image} fill alt='Product Image' draggable={false} className="object-cover" sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw" />
            </figure>
            <h3 className="text-base lg:text-lg mt-4 font-bold mb-2">{title}</h3>
            <Rating rating={rating} />
            <div className="mt-2 flex gap-2.5 items-center">
                <span className="text-lg lg:text-xl font-bold leading-5">{price}</span>
                {
                    priceBefore && <span className="text-lg lg:text-xl font-bold opacity-40 line-through leading-5">{priceBefore}</span>
                }
                {
                    offer && <Badge variant={'destructive'} className="h-5 w-10.5 lg:h-7 lg:w-14.5 text-[10px] lg:text-xs">{offer}</Badge>
                }
            </div>
        </div>
    )
}