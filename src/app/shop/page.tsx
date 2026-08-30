import FrontendLayout from "@/components/layouts/FrontendLayout";
import FilterOption from "@/components/shop/FilterOption";


export default function ShopPage() {
  return (
    <FrontendLayout>
        <div className='flex flex-col sm:flex-row gap-5 my-10'>
            <FilterOption />
            <div className='flex-1'>
                <div className='flex justify-between items-center text-base sm:text-2xl mb-4'>
                    <h2 className='text-primary font-semibold'>Shop</h2>
                    <select className='border border-border text-sm p-3'>
                        <option value="low-high">Sort By: Low to High</option>
                        <option value="high-low">Sort By: High to Low</option>
                    </select>
                </div>

                <div className=' grid rid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4'>
                    
                </div>
            </div>
        </div>
    </FrontendLayout>
  )
}
