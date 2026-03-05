import { Button } from "../ui/button"
import Image from "next/image"
import { Separator } from "@/components/ui/separator"

function Feature({ count, label }: { count: string, label: string }) {
    return (<div className="">
        <p className="text-xl lg:text-4xl h-8 lg:h-13.5 font-bold">{count}</p>
        <p className="text-muted text-xs lg:text-base">{label}</p>
    </div>)
}


function Features() {
    return (
        <>
            <div className="flex gap-8 justify-center lg:justify-start">
                <Feature
                    count={'200+'}
                    label={'International Brands'}
                />
                <Separator orientation="vertical" className="h-18.5" />
                <Feature
                    count={'2,000+'}
                    label={'High-Quality Products'}
                />
                <div className="lg:flex gap-8 hidden">
                    <Separator orientation="vertical" className="h-18.5" />
                    <Feature
                        count={'30,000+'}
                        label="Happy Customers"
                    />
                </div>
            </div>
            <div className="flex lg:hidden justify-center mt-3">
                <Feature
                    count={'30,000+'}
                    label="Happy Customers"
                />
            </div>
        </>
    )
}

function Companies() {
    return <div className="bg-black h-36.5 lg:h-30.5 flex justify-around items-center flex-wrap py-9 gap-y-6 gap-x-8">
        <div className="w-[116.74px] h-[23.25px] lg:w-[166.48px] lg:h-[33.16px] relative">
            <Image src='/home/companyLogos/versace.svg' alt='Versace Logo' fill />
        </div>
        <div className="w-[63.81px] h-[26.65px] lg:w-22.75 lg:h-9.5 relative">
            <Image src='/home/companyLogos/zara.svg' alt='Zara Logo' fill />
        </div>
        <div className="w-[109.39px] h-[25.24px] lg:w-39 lg:h-9 relative">
            <Image src='/home/companyLogos/gucci.svg' alt='Gucci Logo' fill />
        </div>
        <div className="w-31.75 h-5.25 lg:w-48.5 lg:h-8 relative">
            <Image src='/home/companyLogos/prada.svg' alt='Prada Logo' width={194} height={32} />
        </div>
        <div className="w-[134.84px] h-[21.75px] lg:w-[206.79px] lg:h-[33.35px]">
            <Image src='/home/companyLogos/calvinKlein.svg' alt="Calvin Klein Logo" width={206.79} height={33.35} />
        </div>
    </div>
}

export function Hero() {
    return (
        <>
            <main className="lg:flex bg-gray-300 px-4  lg:pl-25">
                <div className="flex-1 pt-10 lg:pt-25.75 pb-0 lg:pb-29">
                    <h1 className={`font-(family-name:--font-integral-cf) text-3xl lg:text-6xl font-bold leading-8.5 lg:leading-16`}>Find Clothes That Matches Your Style</h1>
                    <h2 className="mt-5 lg:mt-8 lg:mr-8 text-muted">Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to your sense of style.</h2>
                    <Button className="w-full lg:w-52.5 mt-6 lg:mt-8 mb-12 h-13">
                        Shop Now
                    </Button>
                    <Features />
                </div>
                <div className="flex-1 relative bg-no-repeat h-112 lg:h-auto bg-position-[top_10%_right_0%,top_40%_left_5%,center] lg:bg-position-[top_86px_right_81px,top_297px_left_8%,center] bg-size-[76px,44px,contain] lg:bg-size-[104px,56px,contain]"
                    style={{
                        backgroundImage: "url('/home/heroStar.png'),url('home/heroStar.png'),url('/home/hero.png')",
                    }}
                >
                </div>
            </main>
            <Companies />
        </>
    )
}