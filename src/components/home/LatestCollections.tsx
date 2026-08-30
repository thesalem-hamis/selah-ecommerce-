import { dummyLatestCollections } from "@/constants/dummyProduct";
import SectionHeader from "../ui/SectionHeader";
import ProductCard from "../products/ProductCard";


export default function LatestCollections() {
  return (
    <section>
        <SectionHeader  
            title="Latest Collections" 
            subTitle="New Arrivales added Weekly"
        />

        <div className='my-10'>
            <div className='grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5'>
                {dummyLatestCollections.map((product) => (
                    // <p>{product.name}</p>
                    <ProductCard  product={product} key={product.id}/>
                ))}
            </div>
        </div>
    </section>
  )
}
