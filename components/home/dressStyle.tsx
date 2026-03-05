import localFont from "next/font/local";

const integralCf = localFont({
    src: '../../lib/fonts/integralcf-bold.otf'
})

export function DressStyles() {
    return (
        <section className="rounded-[20px] lg:rounded-[40px] bg-gray-200 mx-4 lg:mx-25 p-6 lg:p-16">
            <h2 className={`${integralCf.className} text-2xl lg:text-5xl mb-16 mt-2.5 lg:mt-1.5 text-center leading-9`}>BROWSE BY DRESS STYLE</h2>
            <div className="flex flex-wrap gap-4 lg:gap-5">
                <div className={`rounded-[20px] cursor-pointer hover:scale-105 transition-transform bg-white overflow-hidden h-[190px] lg:h-[289px] bg-no-repeat bg-position-[left_25%_top_25%] lg:bg-right w-full lg:w-1/3`}
                    style={{
                        backgroundImage: `url('/home/dressStyle/casual.png')`
                    }}
                >
                    <h3 className="mt-4 lg:mt-6 ml-6 lg:ml-9 font-bold text-xl lg:text-3xl">Casual</h3>
                </div>
                <div className={`rounded-[20px] cursor-pointer hover:scale-102 transition-transform bg-white overflow-hidden h-47.5 lg:h-72.25 bg-no-repeat  bg-position-[left_25%_top_25%] lg:bg-right flex-1`}
                    style={{
                        backgroundImage: `url('/home/dressStyle/formal.png')`
                    }}
                >
                    <h3 className="mt-4 lg:mt-6 ml-6 lg:ml-9 font-bold text-xl lg:text-3xl">Formal</h3>
                </div>
                <div className={`rounded-[20px] cursor-pointer hover:scale-102 transition-transform bg-white overflow-hidden h-47.5 lg:h-72.25 bg-no-repeat bg-position-[left_25%_top_25%] lg:bg-right w-full lg:w-2/3`}
                    style={{
                        backgroundImage: `url('/home/dressStyle/party.png')`
                    }}
                >
                    <h3 className="mt-4 lg:mt-6 ml-6 lg:ml-9 font-bold text-[24px] lg:text-[36px]">Party</h3>
                </div>
                <div className={`rounded-[20px] cursor-pointer hover:scale-105 transition-transform bg-white overflow-hidden h-47.5 lg:h-72.25 bg-no-repeat bg-position-[left_100%_top_25%] lg:bg-right flex-1`}
                    style={{
                        backgroundImage: `url('/home/dressStyle/gym.png')`
                    }}
                >
                    <h3 className="mt-4 lg:mt-6 ml-6 lg:ml-9 font-bold text-[24px] lg:text-[36px]">Gym</h3>
                </div>
            </div>
        </section>
    )
}