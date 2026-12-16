import { Product } from "../../domain/Product";
import type { IProductListDto } from "../interfaces/IProductListDto.interface";

// simple_thumb and cover_thumb from /api/books/ point to files that return 404,
// so the list uses the full cover (always present, relative to /media/).
const WL_MEDIA_URL = "https://wolnelektury.pl/media/";

export const mapListToProduct = (data: IProductListDto): Product => {
  const product = new Product({
    id: data.slug,
    name: data.title,
    image: data.cover ? `${WL_MEDIA_URL}${data.cover}` : "",
    description: `${data.author}, ${data.kind}`,
    author: data.author,
    epoch: data.epoch,
    genre: data.genre,
    kind: data.kind,
    url: data.url,
    features: data.has_audio ? ["audiobook"] : [],
  });

  return product;
};
