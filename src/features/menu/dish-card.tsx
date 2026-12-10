import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/format";
import { availabilityLabels } from "./demo-data";
import { AddToCart } from "./add-to-cart";
import type { Dish } from "./types";

export function DishCard({ dish, returnQuery = "" }: { dish: Dish; returnQuery?: string }) {
  const href = `/menu/${dish.id}${returnQuery ? `?${returnQuery}` : ""}`;
  return (
    <article className="dish-card" aria-labelledby={`dish-${dish.id}`}>
      <div className="dish-photo image-zoom">
        <Link href={href} tabIndex={-1} aria-hidden="true">
        <Image
          src={dish.image}
          alt={dish.imageAlt}
          fill
          sizes="(min-width: 1440px) 411px, (min-width: 1024px) 30vw, (min-width: 600px) 44vw, 90vw"
        />
        </Link>
        <span className={`availability availability--${dish.availability}`}>
          {availabilityLabels[dish.availability]}
        </span>
      </div>
      <div className="dish-body">
        <h3 id={`dish-${dish.id}`}><Link href={href} className="dish-title-link">{dish.name}</Link></h3>
        <p>{dish.description}</p>
        <div className="dish-actions">
          <span className="price">{formatPrice(dish.price)}</span>
          <AddToCart dish={dish} />
        </div>
      </div>
    </article>
  );
}
