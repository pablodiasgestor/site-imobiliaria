import type { Property } from "@/types/property";

export const MOCK_PROPERTIES: Property[] = [
  {
    id: "property-1",
    createdAt: "2026-04-18T10:00:00.000Z",
    updatedAt: "2026-04-18T10:00:00.000Z",
    title: "Apartamento alto padrão com vista",
    slug: "apartamento-alto-padrao-com-vista",
    code: "IMM-001",
    descriptionShort: "Amplitude, luz natural e acabamento refinado.",
    descriptionLong:
      "Imóvel pensado para quem valoriza arquitetura, conforto e localização estratégica.",
    purpose: "sale",
    propertyType: "apartment",
    pricing: {
      price: 1850000,
      condoFee: 1450,
      iptu: 380,
    },
    areas: {
      areaTotal: 180,
      areaPrivate: 145,
    },
    rooms: {
      bedrooms: 3,
      suites: 2,
      bathrooms: 3,
      parkingSpaces: 2,
    },
    location: {
      city: "Curitiba",
      neighborhood: "Centro",
      address: "Endereço sob consulta",
      latitude: -25.4284,
      longitude: -49.2733,
      locationApproximate: true,
    },
    status: "active",
    furnishedStatus: "semi_furnished",
    featured: true,
    published: true,
    labels: ["featured", "luxury"],
    seoTitle: "Apartamento alto padrão com vista | Imobiliária Premium",
    seoDescription: "Apartamento premium com localização estratégica e excelente distribuição.",
    coverImage: {
      id: "img-1",
      propertyId: "property-1",
      filePath: "properties/property-1/cover/cover.webp",
      publicUrl:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop",
      altText: "Apartamento alto padrão com vista",
      sortOrder: 0,
      isCover: true,
      createdAt: "2026-04-18T10:00:00.000Z",
    },
    images: [
      {
        id: "img-1",
        propertyId: "property-1",
        filePath: "properties/property-1/cover/cover.webp",
        publicUrl:
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop",
        altText: "Apartamento alto padrão com vista",
        sortOrder: 0,
        isCover: true,
        createdAt: "2026-04-18T10:00:00.000Z",
      },
    ],
    features: [
      {
        id: "feature-1",
        propertyId: "property-1",
        name: "Varanda gourmet",
        createdAt: "2026-04-18T10:00:00.000Z",
      },
      {
        id: "feature-2",
        propertyId: "property-1",
        name: "Portaria 24h",
        createdAt: "2026-04-18T10:00:00.000Z",
      },
    ],
    video: null,
    tourUrl: null,
    pdfUrl: null,
    viewsCount: 0,
  },
];
