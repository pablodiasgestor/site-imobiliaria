import type {
  Property,
  PropertyCardData,
  PropertyDetailData,
  PropertyImage,
} from "@/types/property";

export function getPropertyCoverImage(images: PropertyImage[]): PropertyImage | null {
  return images.find((image) => image.isCover) ?? images[0] ?? null;
}

export function mapPropertyToCard(property: Property): PropertyCardData {
  const cover = property.coverImage ?? getPropertyCoverImage(property.images);

  return {
    id: property.id,
    slug: property.slug,
    title: property.title,
    purpose: property.purpose,
    price: property.pricing.price,
    city: property.location.city,
    neighborhood: property.location.neighborhood,
    bedrooms: property.rooms.bedrooms,
    bathrooms: property.rooms.bathrooms,
    parkingSpaces: property.rooms.parkingSpaces,
    areaPrivate: property.areas.areaPrivate,
    featured: property.featured,
    coverImageUrl: cover?.publicUrl ?? null,
    coverAlt: cover?.altText ?? property.title,
    labels: property.labels,
  };
}

export function mapPropertyToDetail(property: Property): PropertyDetailData {
  return property;
}