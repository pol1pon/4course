import ProductCard from "./components/ProductCard"
import { products } from "./data/products"

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FDF0F1] py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <button
            type="button"
            className="w-full cursor-pointer rounded-full bg-[#0D5482] px-10 py-3.5 text-xs font-medium uppercase tracking-wider text-white transition-colors hover:bg-[#094166] sm:w-auto"
          >
            Смотреть всю коллекцию
          </button>
        </div>
      </div>
    </main>
  )
}
