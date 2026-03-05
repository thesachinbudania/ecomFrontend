import localFont from "next/font/local"
import { Button } from "../ui/button"
import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput
} from "../ui/input-group"
import Image from "next/image"
import {
    Facebook,
    Github,
    Instagram,
    Twitter
} from 'lucide-react'
import { Separator } from "../ui/separator"

const integralCf = localFont({
    src: '../../lib/fonts/integralcf-bold.otf'
})

function IconButton({ children }: { children: React.ReactNode }) {
    return <div className="bg-white h-7 w-7 items-center group transition-all hover:bg-black justify-center flex rounded-full border border-black/20">
        {children}
    </div>
}

function PaymentIcon({ children }: { children: React.ReactNode }) {
    return (
        <div className="w-10 h-6.5 relative bg-white rounded-[4.61px] flex justify-center items-center shadow-xs">
            {children}
        </div>
    )
}

export function Footer() {
    return (
        <footer className="mt-12.5 lg:mt-20">
            <div className="relative">
                <div className="absolute h-[50%] w-full bg-gray-200 -z-10 top-[50%]"></div>
                <div className="mx-4 justify-between flex-wrap lg:mx-25 bg-black py-8 px-6 lg:py-10.75 lg:px-16 rounded-[20px] flex">
                    <p className={`font-(family-name:--font-integral-cf) max-w-137.75 text-2xl lg:text-4xl leading-8.75 lg:leading-11.25 text-white`}>STAY UP TO DATE ABOUT OUR LATEST OFFERS</p>
                    <div className="w-full lg:max-w-87.25 mt-8 lg:mt-0">
                        <InputGroup className="bg-white">
                            <InputGroupAddon>
                                <Image src='/home/mail.svg' alt='mail' height={24} width={19} />
                            </InputGroupAddon>
                            <InputGroupInput type="email" placeholder="Enter your email address" className="placeholder:text-black/40 text-black" />
                        </InputGroup>
                        <Button size={'sm'} className="bg-white hover:bg-white/80 text-black w-full mt-3 lg:mt-3.5">Subscribe to Newsletter</Button>
                    </div>
                </div>
            </div>
            <div className="flex flex-wrap justify-between pb-10 lg:pb-12.5 px-4 lg:px-25 bg-[#f0f0f0] pt-7.75 lg:pt-13.75">
                <div className="w-full lg:max-w-62">
                    <h3 className={`font-(family-name:--font-integral-cf) text-[28.85px]  lg:text-[33.45px] leading-4.5`}>SHOP.CO</h3>
                    <p className="opacity-60 text-sm mt-3.5 lg:mt-6">We have clothes that suits your style and which you&apos;re proud to wear. From women to men.</p>
                    <div className="flex gap-3 mt-5 lg:mt-8.75">
                        <IconButton>
                            <Twitter size={13} className="stroke-black fill-black group-hover:stroke-white group-hover:fill-white" />
                        </IconButton>
                        <IconButton>
                            <Facebook size={13} className="stroke-black fill-black group-hover:stroke-white group-hover:fill-white" />
                        </IconButton>
                        <IconButton>
                            <Instagram size={13} className="stroke-black  group-hover:stroke-white" />
                        </IconButton>
                        <IconButton>
                            <Github size={13} className="stroke-black  group-hover:stroke-white " />
                        </IconButton>
                    </div>
                </div>
                <div className="w-1/2 lg:w-fit mt-6 lg:mt-0">
                    <h3 className="text-sm lg:text-base mb-4">COMPANY</h3>
                    <Button variant={'link'} className="opacity-60 p-0 h-4 justify-start" style={{ height: '16px' }}>About</Button>
                    <br />
                    <Button variant={'link'} className="mt-4 opacity-60 p-0 h-4 justify-start" style={{ height: '16px' }}>Features</Button>
                    <br />
                    <Button variant={'link'} className="mt-4 opacity-60 p-0 h-4 justify-start" style={{ height: '16px' }}>Work</Button>
                    <br />
                    <Button variant={'link'} className="mt-4 opacity-60 p-0 h-4 justify-start" style={{ height: '16px' }}>Career</Button>
                </div>
                <div className="w-1/2 lg:w-fit mt-6 lg:mt-0">
                    <h3 className="text-sm lg:text-base mb-4">HELP</h3>
                    <Button variant={'link'} className="opacity-60 p-0 h-4 justify-start" style={{ height: '16px' }}>Customer Support</Button>
                    <br />
                    <Button variant={'link'} className="mt-4 opacity-60 p-0 h-4 justify-start" style={{ height: '16px' }}>Delivery Details</Button>
                    <br />
                    <Button variant={'link'} className="mt-4 opacity-60 p-0 h-4 justify-start" style={{ height: '16px' }}>Terms & Conditions</Button>
                    <br />
                    <Button variant={'link'} className="mt-4 opacity-60 p-0 h-4 justify-start" style={{ height: '16px' }}>Privacy Policy</Button>
                </div>
                <div className="w-1/2 lg:w-fit mt-6 lg:mt-0">
                    <h3 className="text-sm lg:text-base mb-4">FAQ</h3>
                    <Button variant={'link'} className="opacity-60 p-0 h-4 justify-start" style={{ height: '16px' }}>Account</Button>
                    <br />
                    <Button variant={'link'} className="mt-4 opacity-60 p-0 h-4 justify-start" style={{ height: '16px' }}>Manage Deliveries</Button>
                    <br />
                    <Button variant={'link'} className="mt-4 opacity-60 p-0 h-4 justify-start" style={{ height: '16px' }}>Orders</Button>
                    <br />
                    <Button variant={'link'} className="mt-4 opacity-60 p-0 h-4 justify-start" style={{ height: '16px' }}>Payments</Button>
                </div>
                <div className="w-1/2 lg:w-fit mt-6 lg:mt-0">
                    <h3 className="text-sm lg:text-base mb-4">RESOURCES</h3>
                    <Button variant={'link'} className="opacity-60 p-0 h-4 justify-start" style={{ height: '16px' }}>Free eBooks</Button>
                    <br />
                    <Button variant={'link'} className="mt-4 opacity-60 p-0 h-4 justify-start" style={{ height: '16px' }}>Development Tutorial</Button>
                    <br />
                    <Button variant={'link'} className="mt-4 opacity-60 p-0 h-4 justify-start" style={{ height: '16px' }}>How to - Blog</Button>
                    <br />
                    <Button variant={'link'} className="mt-4 opacity-60 p-0 h-4 justify-start" style={{ height: '16px' }}>Youtube Playlist</Button>
                </div>
            </div>
            <div className="bg-[#f0f0f0] px-4 lg:px-25">
                <Separator />
                <div className="pt-4 lg:flex justify-between lg:pt-5 bg-[#f0f0f0] pb-19.25 lg:pb-21">
                    <p className="text-sm text-center lg:text-left opacity-60">Shop.co © 2000-2026. All Rights Reserved.</p>
                    <div className="flex justify-center gap-3 mt-4 lg:mt-0">
                        <PaymentIcon>
                            <Image height={9} width={27} src='/home/paymentOptions/Visa.svg' alt='Visa logo' />
                        </PaymentIcon>
                        <PaymentIcon>
                            <Image height={9} width={27} src='/home/paymentOptions/mastercard.svg' alt='Visa logo' />
                        </PaymentIcon>
                        <PaymentIcon>
                            <Image height={9} width={27} src='/home/paymentOptions/paypal.svg' alt='Visa logo' />
                        </PaymentIcon>
                        <PaymentIcon>
                            <Image height={9} width={27} src='/home/paymentOptions/applePay.svg' alt='Visa logo' />
                        </PaymentIcon>
                        <PaymentIcon>
                            <Image height={9} width={27} src='/home/paymentOptions/gPay.svg' alt='Visa logo' />
                        </PaymentIcon>
                    </div>
                </div>
            </div>
        </footer>
    )
}