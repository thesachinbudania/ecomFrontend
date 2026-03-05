import localFont from "next/font/local"
import { Button } from "./ui/button"

const integralCf = localFont({
    src: '../lib/fonts/integralcf-bold.otf'
})

interface FeatureProps {
    count: string;
    subTitle: string;
}

function Feature({count, subTitle}: FeatureProps) {
    return (<>
        <p className="text-[40px] h-[54px] font-bold">{count}</p>
        <p className="opacity-60">{subTitle}</p>
    </>)
}

function HorizontalDivider() {
    return <div className="w-px h-[74px] bg-black opacity-10"></div>
}

const features = [
    {
        count: '200+',
        subTitle: 'International Brands'
    },
    {
        count: '2,000+',
        subTitle: 'High-Quality Products'
    },
    {
        count: '30,000+',
        subTitle: 'Happy Customers'
    }
]

function Features() {
    return (
        <div className="flex gap-8">
            {
                features.map((item, index) => (
                    <div className="flex gap-8">
                        <Feature 
                            count={item.count}
                            subTitle={item.subTitle}
                        />
                    </div>
                ))
            }
        </div>
    )
}

export function Hero() {
    return (
        <section className="flex bg-[#f2f0f1] pl-25">
            <div className="flex-1 pt-[103px] bg-red-50">
                <h1 className={`${integralCf.className} text-[64px] font-bold leading-16`}>Find Clothes That Matches Your Style</h1>
                <h3 className="mt-8 mr-8 opacity-60">Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to your sense of style.</h3>
                <Button className="h-13 w-[210px] mt-8 mb-12">
                    Shop Now
                </Button>
                <Features></Features>
            </div>
            <div className="flex-1 relative bg-[url('/home/hero.png')] bg-no-repeat bg-contain">
            </div>
        </section>
    )
}