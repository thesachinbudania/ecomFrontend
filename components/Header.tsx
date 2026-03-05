'use client';
import localFont from "next/font/local";
import {
    ChevronDown,
    CircleUserRound,
    Menu,
    Search,
    ShoppingCart,
    X
} from "lucide-react";
import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
} from "./ui/input-group";
import React from 'react';
import { Button } from "./ui/button";

const integralCf = localFont({
    src: '../lib/fonts/integralcf-bold.otf'
})

interface NavigationLinkProps {
    title: string;
    link?: string;
    dropdown?: boolean;
}

function NavigationLink({ title, link = '#', dropdown = false }: NavigationLinkProps) {
    return (
        <div className="hidden lg:flex gap-1 items-center">
            <Button variant={'link'} className="p-0 text-base" onClick={() => window.location.href = link}>
                {title}
            </Button>
            {
                dropdown && <ChevronDown size={16} />
            }
        </div>
    )
}

const navlinks = [
    {
        title: 'Shop',
        dropdown: true
    },
    {
        title: 'On Sale',
    },
    {
        title: 'New Arrivals',
    },
    {
        title: 'Brands',
    }
]

function SearchBar() {
    return (
        <InputGroup className="hidden lg:flex bg-gray-200">
            <InputGroupAddon>
                <Search className='opacity-40' style={{ height: 24, width: 24 }} />
            </InputGroupAddon>
            <InputGroupInput placeholder="Search for products..." style={{ fontSize: 16, paddingLeft: 12 }} />
        </InputGroup>
    )
}

function Notification({ closeNotification }: { closeNotification: () => void }) {
    return (
        <div className="w-full bg-foreground h-8.5 lg:h-9.5 flex items-center justify-center">
            <div className={"flex items-center"}>
                <p className="text-xs lg:text-sm text-white">Sign up and get 20% off to your first order. </p>
                <a href='#' className="text-xs lg:text-sm underline text-white ml-1 hover:text-gray-200 transition-colors duration-150">Sign Up Now</a>
            </div>
            <X size={20} className="text-white absolute right-25 hover:text-gray-200 cursor-pointer hidden lg:block transition-colors duration-150" onClick={closeNotification} />
        </div>
    )
}

export function Header() {
    const [notificationOpen, setNotificationOpen] = React.useState(true);
    return (
        <div className="sticky top-0 bg-white z-10">
            {
                notificationOpen && <Notification closeNotification={() => setNotificationOpen(false)} />
            }
            <header className="flex items-center px-4 py-4.5 lg:px-25 lg:py-6">
                <div className="flex gap-10 items-center justify-between flex-1">
                    <div className="flex gap-4 items-center">
                        <Menu size={24} className="lg:hidden" />
                        <h1 className={`${integralCf.className} text-xl lg:text-2xl -mt-2`}>SHOP.CO</h1>
                    </div>
                    <nav className="flex gap-6">
                        {
                            navlinks.map((link, index) => (
                                <NavigationLink key={index} title={link.title} dropdown={link.dropdown || false} />
                            ))
                        }
                    </nav>
                    <SearchBar />
                    <div className="flex gap-3.5">
                        <Search size={24} className="lg:hidden" />
                        <Button variant={'outline'} size={'icon-xs'} aria-label="Shopping Cart">
                            <ShoppingCart />
                        </Button>
                        <Button variant={'outline'} size={'icon-xs'} aria-label="User Profile">
                            <CircleUserRound />
                        </Button>
                    </div>
                </div>
            </header>
        </div>
    )
}