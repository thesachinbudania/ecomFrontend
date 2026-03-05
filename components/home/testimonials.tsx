'use client'
import localFont from "next/font/local";
import { Rating } from "../Products";
import Image from "next/image";
import { ArrowRight, ArrowLeft, Car } from "lucide-react";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    type CarouselApi
} from '@/components/ui/carousel'
import React from 'react';

const integralCf = localFont({
    src: '../../lib/fonts/integralcf-bold.otf'
})

interface TestimonialProps {
    rating: number;
    name: string;
    comment: string;
}

function Testimonial({ rating, name, comment }: TestimonialProps) {
    return (
        <div className="w-full h-full flex-1 border border-black/10 rounded-[20px] lg:px-8 lg:py-7 p-6">
            <Rating showLabel={false} rating={rating} size="lg" />
            <div className="flex gap-1 mt-3 lg:mt-4 items-center">
                <span className="text-base lg:text-lg font-bold">{name}</span>
                <Image src='/home/tick.svg' height={15.4} width={15.4} alt="Checkmark" className="lg:h-[19.5px] lg:w-[19.5px]" />
            </div>
            <p className="mt-3 opacity-60 text-base">
                &quot;{comment}&quot;
            </p>

        </div>
    )
}

const testimonials = [
    {
        rating: 4.5,
        name: "Alex K.",
        comment:
            "As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The selection of clothes is diverse and always on-point with the latest trends.",
    },
    {
        rating: 5,
        name: "Sarah M.",
        comment:
            "Shop.co has completely changed how I shop online. Everything fits perfectly, delivery was fast, and the quality honestly surprised me in the best way.",
    },
    {
        rating: 4,
        name: "James R.",
        comment:
            "I was skeptical at first, but the customer support and product quality won me over. The styles are modern without being overpriced.",
    },
    {
        rating: 4.8,
        name: "Priya S.",
        comment:
            "The variety here is insane. I found outfits for work, casual weekends, and even a wedding event — all in one place. Super smooth experience.",
    },
    {
        rating: 5,
        name: "Daniel T.",
        comment:
            "The packaging, the quality, the fit — everything felt premium. Shop.co is now my go-to for wardrobe upgrades.",
    },
    {
        rating: 4.2,
        name: "Emily W.",
        comment:
            "I love how easy it is to discover new styles. The website is clean, checkout is quick, and the clothes look even better in person.",
    },
    {
        rating: 4.7,
        name: "Mohit A.",
        comment:
            "Shop.co nails it with trendy designs and affordable pricing. I’ve already recommended it to my friends and they loved it too.",
    },
    {
        rating: 5,
        name: "Olivia B.",
        comment:
            "I’ve ordered multiple times and every single piece has been amazing. The quality is consistent, which is rare for online shopping.",
    },
    {
        rating: 4.3,
        name: "Chris J.",
        comment:
            "The clothes feel stylish without trying too hard. Great balance between comfort and fashion. Delivery could be slightly faster, but overall excellent.",
    },
    {
        rating: 4.9,
        name: "Ananya P.",
        comment:
            "I’m obsessed. The collection feels curated and fresh, not like random items thrown together. Everything looks classy and modern.",
    },
    {
        rating: 4.6,
        name: "Michael L.",
        comment:
            "What impressed me most was the attention to detail. The fabric quality and stitching are top-notch for the price.",
    },
    {
        rating: 5,
        name: "Sophia H.",
        comment:
            "Shopping here feels effortless. The designs are unique, and I always get compliments whenever I wear something from Shop.co.",
    },
    {
        rating: 4.4,
        name: "Ravi N.",
        comment:
            "The return process was super smooth, and the replacement fit perfectly. That level of service makes me trust this brand even more.",
    },
    {
        rating: 4.8,
        name: "Isabella C.",
        comment:
            "Shop.co is one of those rare stores where you can actually feel the quality through the screen. Everything I bought exceeded expectations.",
    },
]



export function Testimonials() {
    const [api, setApi] = React.useState<CarouselApi>();
    return (
        <section
            className={`mt-12.5 lg:mt-20`}
        >
            <Carousel setApi={setApi}>
                <div className="flex gap-2 items-end justify-between px-4 lg:px-25 mb-6 lg:mb-10">
                    <h2 className={`${integralCf.className} text-2xl lg:text-5xl`}>OUR HAPPY CUSTOMERS</h2>
                    <div className="flex gap-4">
                        <ArrowLeft onClick={() => {
                            api?.scrollPrev();
                        }} className="cursor-pointer transition-all hover:opacity-70" />
                        <ArrowRight
                            onClick={() => api?.scrollNext()}
                            className="cursor-pointer transition-all hover:opacity-70" />
                    </div>
                </div>
                <div className="relative">
                    <CarouselContent
                        className="px-4 mr-4 lg:mr-25 lg:px-25 select-none"
                    >
                        {
                            testimonials.map((item, index) => (
                                <CarouselItem key={index} className="shrink-0 snap-center w-full lg:max-w-100">
                                    <Testimonial {...item} />
                                </CarouselItem>
                            ))
                        }
                    </CarouselContent>
                </div>
            </Carousel>
        </section>
    )
}