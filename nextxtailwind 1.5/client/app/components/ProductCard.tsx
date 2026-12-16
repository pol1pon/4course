import Image from "next/image"

export interface ProductCardProps {
  id: number
  image: string
  title: string
  description: string
  price: number
}

export default function ProductCard({
  image,
  title,
  description,
  price,
}: ProductCardProps) {
  return (
    <article className="flex h-full flex-col rounded-3xl bg-white p-5">
      <div className="aspect-square w-full overflow-hidden rounded-2xl bg-[#EEF1F4] p-3">
        <Image
          src={image}
          alt={title}
          width={400}
          height={400}
          className="h-full w-full object-contain"
        />
      </div>

      <h2 className="mt-4 text-xl font-bold lowercase leading-tight text-[#0F2C4C]">
        {title}
      </h2>

      <p className="mt-1.5 text-sm leading-snug text-[#5A6572]">
        {description}
      </p>

      <p className="mt-auto pt-3 text-sm font-normal text-[#0F2C4C]">
        {`${price} ₽`}
      </p>

      <button
        type="button"
        className="mt-4 w-fit cursor-pointer rounded-full bg-[#0D5482] px-7 py-2.5 text-xs font-medium uppercase tracking-wider text-white transition-colors hover:bg-[#094166]"
      >
        в корзину
      </button>
    </article>
  )
}
