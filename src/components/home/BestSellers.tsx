import { dummyBestSellers } from "@/constants/dummyProduct";
import ProductCard from "../products/ProductCard";
import SectionHeader from "../ui/SectionHeader";


export default function BestSellers() {
  return (
    <section>
            <SectionHeader  
                title="Best Seller" 
                subTitle="Descover our most loved peices, carefully selected by 
                thousands of happy customers. Timeless styles designed to 
                elevate your wardrobe."
            />
    
            <div className='my-10'>
                <div className='grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5'>
                    {dummyBestSellers.map((product) => (
                        <ProductCard  product={product} key={product.id}/>
                    ))}
                </div>
            </div>
        </section>
  )
}
