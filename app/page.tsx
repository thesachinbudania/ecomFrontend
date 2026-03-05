import { Hero } from "@/components/home/hero";
import { ProductSection, Product } from "@/components/Products";
import { Button } from "@/components/ui/button";
import { Separator } from '@/components/ui/separator';
import { DressStyles } from "@/components/home/dressStyle";
import { Testimonials } from "@/components/home/testimonials";
import { Footer } from "@/components/home/footer";

const topSelling = [
  {
    image: '/products/product5.png',
    title: 'Vertical Striped Shirt',
    rating: 5,
    price: '$212',
    priceBefore: '$232',
    offer: '-20%'
  },
  {
    image: '/products/product6.png',
    title: 'Courage Graphic T-shirt',
    rating: 4.0,
    price: '$145',
    priceBefore: undefined,
    offer: undefined
  },
  {
    image: '/products/product7.png',
    title: 'Loose Fit Bermuda Shorts',
    rating: 3,
    price: '$80',
    priceBefore: undefined,
    offer: undefined
  },
  {
    image: '/products/product8.png',
    title: 'Faded Skinny Jeans',
    rating: 4.5,
    price: '$210',
    priceBefore: undefined,
    offer: undefined
  }
]
const newArrivals = [
  {
    image: '/products/product1.png',
    title: 'T-shirt with Tape Details',
    rating: 4.5,
    price: '$120',
    priceBefore: undefined,
    offer: undefined
  },
  {
    image: '/products/product2.png',
    title: 'Skinny Fit Jeans',
    rating: 3.5,
    price: '$240',
    priceBefore: '$260',
    offer: '-20%'
  },
  {
    image: '/products/product3.png',
    title: 'Checkered Shirt',
    rating: 4.5,
    price: '$180',
    priceBefore: undefined,
    offer: undefined
  },
  {
    image: '/products/product4.png',
    title: 'Sleeve Stripe T-shirt',
    rating: 4.5,
    price: '$130',
    priceBefore: '$160',
    offer: '-30%'
  }
]

export default function Home() {
  return (
    <>
      <Hero />
      <ProductSection title="New Arrivals">
        {
          newArrivals.map((item, index) => (
            <Product
              image={item.image}
              title={item.title}
              rating={item.rating}
              price={item.price}
              priceBefore={item.priceBefore}
              offer={item.offer}
              key={index}
            />
          ))
        }
      </ProductSection>
      <div className="mt-8 flex justify-center mx-4">
        <Button
          variant={'outline'}
          className="w-full lg:w-54.5"
        >
          View All
        </Button>
      </div>
      <div className="mx-4 lg:mx-15">
        <Separator className="mt-10 bg-black opacity-10" />
      </div>
      <ProductSection title="TOP SELLING">
        {
          topSelling.map((item, index) => (
            <Product
              image={item.image}
              title={item.title}
              rating={item.rating}
              price={item.price}
              priceBefore={item.priceBefore}
              offer={item.offer}
              key={index}
            />
          ))
        }
      </ProductSection>
      <div className="mt-8 flex justify-center mx-4 mb-20">
        <Button
          variant={'outline'}
          className="w-full lg:w-54.5"
        >
          View All
        </Button>
      </div>
      <DressStyles />
      <Testimonials />
      <Footer />
    </>
  );
}
