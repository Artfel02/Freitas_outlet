export type PublicCatalogItem = {
  brand: string;
  model: string;
  variant: string;
  files: string[];
  slug?: string;
  legacySlugs?: string[];
  identificationEstimated?: boolean;
};

export type PublicCatalogVariant = {
  color: string;
  files: string[];
};

export type PublicCatalogProduct = {
  brand: string;
  model: string;
  name: string;
  slug: string;
  variants: PublicCatalogVariant[];
  legacySlugs: string[];
  identificationEstimated: boolean;
};

export const PRODUCT_SIZES = ["38", "39", "40", "41", "42", "43"] as const;

export const PUBLIC_PRODUCT_SLUG_ALIASES: Record<string, string> = {
  "foto-1-adidas-adizero": "adidas-adizero-evo-sl",
  "foto-1-adidas-adizero-estimado": "adidas-adizero-evo-sl",
  "foto-45-adidas-f50": "adidas-adizero-evo-sl",
  "foto-45-adidas-f50-estimado": "adidas-adizero-evo-sl",
};

export const PUBLIC_CATALOG_IGNORED_FILES = ["IMG_7014.PNG"];

export const PUBLIC_CATALOG_RETIRED_PRODUCT_SLUGS = [
  "foto-43-adidas-selecao-variada",
  "foto-43-adidas-selecao-variada-estimado",
];

export const PUBLIC_CATALOG: PublicCatalogItem[] = [
  { brand: "Adidas", model: "Adizero Adios Pro 5", variant: "branco e vermelho", slug: "foto-11-adidas-adizero-adios-pro-5", identificationEstimated: true, files: ["0fb86284-3054-43ca-8000-199aef681a61.jpg"] },
  { brand: "Adidas", model: "Adizero Adios Pro 5", variant: "preto e branco", files: ["12faf687-27be-4325-a304-c9b2edc2f5bc.jpg"] },
  { brand: "Adidas", model: "Adizero Adios Pro 5", variant: "coral e amarelo", files: ["24b04495-d46e-4c92-8d1e-ed5ddd442e10.jpg"] },
  { brand: "Adidas", model: "Adizero Adios Pro 5", variant: "preto e branco", files: ["282bcda8-98b4-42da-b118-047aee823595.jpg"] },
  { brand: "Adidas", model: "Adizero Adios Pro 5", variant: "branco e vermelho", files: ["2ab68906-6089-47ad-bc52-a41c9694a0a7.jpg"] },
  { brand: "Adidas", model: "Adizero Adios Pro 5", variant: "coral e preto", files: ["2c901425-4d86-4cdc-9929-4c87bd2004db.jpg"] },
  { brand: "Adidas", model: "Adizero Adios Pro 5", variant: "verde-limão e preto", files: ["6a5213c5-0023-4d4e-889d-260cec35b32c.jpg"] },
  { brand: "Adidas", model: "Adizero Adios Pro 5", variant: "cinza e coral", files: ["9b907076-cd94-4c2d-9617-d6cf3832f340.jpg"] },
  { brand: "Adidas", model: "Adizero Adios Pro 5", variant: "branco e preto", files: ["c23d257d-cafe-4586-948b-b45974c27fe1.jpg"] },
  { brand: "Adidas", model: "Adizero Adios Pro 5", variant: "preto e branco", files: ["c36a8c6a-b3ef-49fa-96d1-429daf7a0a41.jpg"] },
  { brand: "Adidas", model: "Adizero Adios Pro 5", variant: "roxo e rosa", identificationEstimated: true, files: ["4e590336-ed26-4921-b07c-9d56ce95a9dd.jpg"] },
  { brand: "Adidas", model: "Adizero Adios Pro 5", variant: "preto e vermelho", identificationEstimated: true, files: ["59d8964d-3b48-4479-96c2-e3e9e24a8542.jpg"] },
  { brand: "Adidas", model: "Adizero Adios Pro 5", variant: "preto e branco", identificationEstimated: true, files: ["5a098875-d627-4792-8eb8-e9414659c230.jpg"] },
  { brand: "Adidas", model: "Adizero Adios Pro 5", variant: "turquesa e verde-limão", identificationEstimated: true, files: ["8f448960-49e4-443d-844b-6b7208c9e944.jpg"] },
  { brand: "Adidas", model: "Adizero Adios Pro 5", variant: "branco e preto", identificationEstimated: true, files: ["98f2b548-667f-49c3-8926-582cc3815990.jpg"] },
  { brand: "Adidas", model: "Adizero Adios Pro 5", variant: "azul, branco e amarelo", identificationEstimated: true, files: ["ac5b0ed2-8358-4134-a11e-eeb4be36a43d.jpg"] },
  { brand: "Adidas", model: "Adizero Adios Pro 5", variant: "sortido", identificationEstimated: true, files: ["cd13d2b9-3f17-484a-8752-ca3af84509dd.jpg"] },
  {
    brand: "Adidas",
    model: "Adizero Evo SL",
    variant: "amarelo e rosa claro",
    slug: "adidas-adizero-evo-sl",
    identificationEstimated: true,
    legacySlugs: [
      "foto-1-adidas-adizero",
      "foto-1-adidas-adizero-estimado",
      "foto-45-adidas-f50",
      "foto-45-adidas-f50-estimado",
    ],
    files: ["007fd7f4-8a55-4e49-8d30-a2fdc3a3f2fc.jpg"],
  },
  { brand: "Adidas", model: "Adizero Evo SL", variant: "cinza e verde", identificationEstimated: true, files: ["0b96d896-3e2d-42a2-815b-9cfcc046e68f.jpg"] },
  { brand: "Adidas", model: "Adizero Evo SL", variant: "branco com detalhes pretos", files: ["1fbbb877-9261-4337-9b18-071bf2471d9e.jpg"] },
  { brand: "Adidas", model: "Adizero Evo SL", variant: "branco", identificationEstimated: true, files: ["2fa753bd-29e0-4cda-b6ac-5c7a4045fa3c.jpg"] },
  { brand: "Adidas", model: "Adizero Evo SL", variant: "amarelo e azul", identificationEstimated: true, files: ["3e17d9b5-7f0a-4020-a105-35f1dfc77286.jpg"] },
  { brand: "Adidas", model: "Adizero Evo SL", variant: "preto e branco", identificationEstimated: true, files: ["4eaeb669-4b9d-4155-92de-fc6ee13e9550.jpg"] },
  { brand: "Adidas", model: "Adizero Evo SL", variant: "marrom e preto", identificationEstimated: true, files: ["83fb3f9a-e6a2-4cfd-be08-db813f92a639.jpg"] },
  { brand: "Adidas", model: "Adizero Evo SL", variant: "amarelo, verde e preto", identificationEstimated: true, files: ["86fc6fa5-ff5e-4d9b-87b6-1bd5470c1569.jpg"] },
  { brand: "Adidas", model: "Adizero Evo SL", variant: "preto e branco", files: ["94ab6385-a0bc-4e12-ba43-2dddf65d6988.jpg"] },
  { brand: "Adidas", model: "Adizero Evo SL", variant: "verde e vermelho", identificationEstimated: true, files: ["cbe3bffe-3256-4b8d-9868-86a2bddbb936.jpg"] },
  { brand: "Adidas", model: "Adizero Evo SL", variant: "branco, cinza e preto", identificationEstimated: true, files: ["cf1e3f2a-4914-4cf9-a164-47b61bcfb343.jpg"] },
  { brand: "Adidas", model: "Adizero Evo SL", variant: "rosa neon", identificationEstimated: true, files: ["d6cfc9b8-a18a-40ac-a346-f7ab3040e904.jpg"] },
  { brand: "Adidas", model: "Adizero Evo SL", variant: "amarelo e rosa", identificationEstimated: true, files: ["dfe83266-46ae-4269-9005-da55263b0ea1.jpg"] },
  { brand: "Adidas", model: "Adizero Evo SL", variant: "preto multicolorido", identificationEstimated: true, files: ["e5a9f9b2-6473-4b90-9f27-12e2ba10833b.jpg"] },
  { brand: "Adidas", model: "Adizero Evo SL", variant: "branco e prata", identificationEstimated: true, files: ["e9ca604e-2fbe-452d-b873-ed0ad72f5676.jpg"] },
  { brand: "Adidas", model: "Adizero Evo SL", variant: "branco e preto", files: ["ea914bb5-072a-4ec0-b76f-574fba970f7a.jpg"] },
  { brand: "Adidas", model: "Adizero Evo SL", variant: "branco e verde-claro", identificationEstimated: true, files: ["IMG_7152.PNG"] },
  { brand: "Adidas", model: "Adizero Evo SL", variant: "azul e vermelho", identificationEstimated: true, files: ["IMG_7153.PNG"] },
  { brand: "Adidas", model: "Adizero Evo SL", variant: "branco e cinza", files: ["IMG_7154.PNG"] },
  { brand: "Adidas", model: "Adizero Evo SL", variant: "verde-limão", identificationEstimated: true, files: ["IMG_7155.PNG"] },
  { brand: "Adidas", model: "Adizero Evo SL", variant: "preto e verde-limão", files: ["IMG_7156.PNG"] },
  { brand: "Adidas", model: "Adizero Evo SL", variant: "branco e azul", identificationEstimated: true, files: ["IMG_7157.PNG"] },
  { brand: "Adidas", model: "Adizero Drive RC", variant: "verde-limão e azul", slug: "adidas-adizero-drive-rc", files: ["05f35fcd-10de-4482-95b8-05bac3aff2b1.jpg"] },
  { brand: "Adidas", model: "Adizero Drive RC", variant: "azul e verde-limão", identificationEstimated: true, files: ["20bb7379-2abe-42a8-add6-abc6f44b3add.jpg"] },
  { brand: "Adidas", model: "Adizero Drive RC", variant: "coral e preto", files: ["2e0ec506-5181-4ec9-8842-bee937f33923.jpg"] },
  { brand: "Adidas", model: "Adizero Drive RC", variant: "azul e verde-limão", files: ["34945efe-ca4f-4535-8197-53279adef14a.jpg"] },
  { brand: "Adidas", model: "Adizero Drive RC", variant: "amarelo e azul", identificationEstimated: true, files: ["36b334e6-b05c-480f-887f-9198e2547442.jpg"] },
  { brand: "Adidas", model: "Adizero Drive RC", variant: "branco e verde-limão", identificationEstimated: true, files: ["5874e697-994e-495b-a71e-abe3afd6149a.jpg"] },
  { brand: "Adidas", model: "Adizero Drive RC", variant: "laranja e azul", files: ["53535581-30af-46fa-8f2a-0188fb8e7277.jpg"] },
  { brand: "Nike", model: "Air Max", variant: "verde-limão e preto", slug: "foto-34-nike-air-max", files: ["IMG_6960.PNG"] },
  { brand: "Nike", model: "Air Max", variant: "bege", files: ["IMG_6961.PNG"] },
  { brand: "Nike", model: "Air Max", variant: "pêssego e colorido", files: ["IMG_6962.PNG"] },
  { brand: "Nike", model: "Air Max", variant: "cinza e verde", files: ["IMG_6963.PNG"] },
  { brand: "Nike", model: "Air Max", variant: "verde-claro e verde-limão", files: ["IMG_6964.PNG"] },
  { brand: "Nike", model: "Air Max", variant: "preto", files: ["IMG_6965.PNG"] },
  { brand: "Nike", model: "Air Max", variant: "azul e verde-limão", files: ["IMG_6966.PNG"] },
  { brand: "Nike", model: "Air Max", variant: "laranja", files: ["IMG_6967.PNG"] },
  { brand: "Nike", model: "Air Max", variant: "laranja e verde-limão", identificationEstimated: true, files: ["3eebe909-0e38-422d-8177-7be053189939.jpg"] },
  { brand: "Nike", model: "Air Max", variant: "branco, azul e laranja", identificationEstimated: true, files: ["5bd0ea83-8af6-4277-9e6a-68206569bfaf.jpg"] },
  { brand: "Nike", model: "Air Max", variant: "branco, cinza e lilás", identificationEstimated: true, files: ["62133b5e-ee79-4870-a890-be6e02754746.jpg"] },
  { brand: "Nike", model: "Air Max", variant: "branco, cinza, azul e laranja", identificationEstimated: true, files: ["7411022f-be0e-4f6c-86b0-c1d832c57d90.jpg"] },
  { brand: "Nike", model: "Air Max", variant: "rosa e branco", identificationEstimated: true, files: ["79a72c1e-7570-4501-a392-f79483e6917e.jpg"] },
  { brand: "Nike", model: "Air Max", variant: "verde-limão e azul", identificationEstimated: true, files: ["88a2d01d-f9d2-4e49-b294-13f7ab7e57c1.jpg"] },
  { brand: "Nike", model: "Air Max", variant: "preto e verde-limão", identificationEstimated: true, files: ["a96fc01b-c3dc-419b-b226-cf353a37ebf0.jpg"] },
  { brand: "Nike", model: "Air Max", variant: "branco, rosa e azul", identificationEstimated: true, files: ["b4a555df-dfd4-417f-ae24-3a54bd61097b.jpg"] },
  { brand: "Nike", model: "Air Max", variant: "preto e branco", identificationEstimated: true, files: ["cd13e8c1-dcbf-4142-9e4f-4eb3502958b6.jpg"] },
  {
    brand: "Nike",
    model: "Air Max",
    variant: "branco, lilás e rosa",
    slug: "tenis-branco-detalhe-rosa",
    files: ["IMG_6968.PNG", "tenis-branco-detalhe-rosa.png"],
  },
  { brand: "Adidas", model: "Adizero SL", variant: "preto e branco", slug: "adidas-adizero-sl", identificationEstimated: true, files: ["13ee729b-af96-49d3-b11b-718ba94d7f5b.jpg"] },
  { brand: "Adidas", model: "Adizero SL", variant: "cinza e branco", identificationEstimated: true, files: ["17cc2e47-2376-4318-b03c-9ee708a3942d.jpg", "e0493c2f-af1b-4bf6-8183-d87fe0159b2a.jpg"] },
  { brand: "Adidas", model: "Adizero SL", variant: "preto e cinza", identificationEstimated: true, files: ["2e470e0a-0933-4231-84b6-9376d257287a.jpg"] },
  { brand: "Adidas", model: "Adizero SL", variant: "branco e preto", identificationEstimated: true, files: ["3a63f5fc-62de-47fc-b70c-610e3db6965d.jpg"] },
  { brand: "Adidas", model: "Adizero SL", variant: "preto", identificationEstimated: true, files: ["b059761f-e41f-4cd4-87e2-103c0951010f.jpg"] },
  { brand: "Adidas", model: "Adizero Adios Pro 5", variant: "vermelho e preto", identificationEstimated: true, files: ["1aaac393-11db-4edd-a576-bacb54855d54.jpg", "21cd35e1-71d4-46d5-ac4d-3dac10737396.jpg"] },
  { brand: "Adidas", model: "Adizero Adios Pro 5", variant: "preto e branco", identificationEstimated: true, files: ["1f80eb8e-0b1f-4afa-b564-643ef47637e1.jpg"] },
  { brand: "Adidas", model: "Adizero Adios Pro 5", variant: "branco, preto e vermelho", identificationEstimated: true, files: ["8b548771-7f99-418a-899b-6edf19167203.jpg"] },
  { brand: "Adidas", model: "Adizero Adios Pro 5", variant: "cinza e vermelho", identificationEstimated: true, files: ["932918c8-b68e-420c-9ddc-d184dcb38bb8.jpg"] },
  { brand: "Adidas", model: "Adizero Adios Pro 5", variant: "preto e vermelho", identificationEstimated: true, files: ["96091bda-d4a3-400a-a856-75205881436f.jpg"] },
  { brand: "Adidas", model: "Adizero Adios Pro 5", variant: "azul e laranja", identificationEstimated: true, files: ["da9620a2-5262-494d-9440-848c2d2439ac.jpg"] },
  { brand: "Adidas", model: "Adizero Evo SL", variant: "roxo e laranja", identificationEstimated: true, files: ["1bfec3df-a1b4-492b-afb0-81a1d2b6f688.jpg"] },
  { brand: "Adidas", model: "Adizero Evo SL", variant: "bege e branco", identificationEstimated: true, files: ["2116539c-f059-4a83-b654-13070c6594ef.jpg"] },
  { brand: "Adidas", model: "Adizero Evo SL", variant: "branco e cinza-rosado", identificationEstimated: true, files: ["3d135f2f-59d1-4270-990a-e6dc3a2bb153.jpg"] },
  { brand: "Adidas", model: "Adizero Evo SL", variant: "verde-limão e laranja", identificationEstimated: true, files: ["6813c8c4-e908-428c-95a2-0b87ccf9bb4b.jpg"] },
  { brand: "Adidas", model: "Adizero Evo SL", variant: "branco e verde-água", identificationEstimated: true, files: ["903e57cf-91c7-44c6-8d70-ca1c89bc80de.jpg", "deaff52b-dba7-4a4f-b457-cc770536f91d.jpg"] },
  { brand: "Adidas", model: "Adizero Evo SL", variant: "azul e vermelho", identificationEstimated: true, files: ["93587434-ed44-4f25-acda-0d4b8c0ad8a9.jpg"] },
  { brand: "Adidas", model: "Adizero Evo SL", variant: "rosa e branco", identificationEstimated: true, files: ["d26431e5-7d5e-40a5-b637-95a75ff09a38.jpg"] },
  { brand: "Adidas", model: "Adizero Evo SL", variant: "amarelo e azul", identificationEstimated: true, files: ["d81ae285-f62d-4958-b8f7-23fe93cb29a0.jpg"] },
  { brand: "Adidas", model: "Adizero Evo SL", variant: "amarelo e preto", identificationEstimated: true, files: ["f246aa63-1efc-4153-a422-181380112c1e.jpg"] },
  { brand: "Adidas", model: "Tênis casual Adidas Originals", variant: "cinza e preto", slug: "adidas-originals-casual", identificationEstimated: true, files: ["301fe9f5-e6cc-4171-8247-0500137cb540.jpg", "6f64be0b-8f3d-41b5-be89-5a682a3d6c48.jpg"] },
  { brand: "Adidas", model: "Tênis casual Adidas Originals", variant: "preto e branco", identificationEstimated: true, files: ["3fe7ac62-f04a-4dd9-bdc6-c867fe85c015.jpg", "67b731bc-6014-456c-95c6-8854856fb128.jpg", "cc0fbb41-a215-44b0-9247-7d5b4dbb21be.jpg", "da990bf4-9185-4d3c-9e2c-3501e03b87bd.jpg"] },
  { brand: "Adidas", model: "Tênis casual Adidas Originals", variant: "branco e azul", identificationEstimated: true, files: ["91403789-1144-42fe-bf1c-0998a1942926.jpg"] },
  { brand: "Adidas", model: "Tênis casual Adidas Originals", variant: "branco e preto", identificationEstimated: true, files: ["fb2bd792-22ac-42a9-b5db-294ec71a258e.jpg", "fcc5c532-6d58-4f0d-b61b-a642ca15aa9a.jpg"] },
  { brand: "Adidas", model: "Samba OG", variant: "branco, preto e bege", slug: "adidas-samba-og", identificationEstimated: true, files: ["f499a244-00e2-4094-b481-58efdd8442b7.jpg"] },
  { brand: "Mizuno", model: "Wave Rebellion Pro 2", variant: "sortido (azul, preto, branco e vermelho)", slug: "mizuno-wave-rebellion-pro-2", files: ["a523a1ce-eccb-4444-82de-4974abc5676e.jpg"] },
  { brand: "RVCA", model: "Sandália de duas tiras", variant: "marrom", slug: "rvca-sandalia-duas-tiras", identificationEstimated: true, files: ["5e9c0778-b614-404c-9062-dfce9aa99776.jpg"] },
  { brand: "RVCA", model: "Sandália de duas tiras", variant: "bege", identificationEstimated: true, files: ["b1659aa0-6fd3-4401-b4dd-dd80bb27d2e8.jpg"] },
  { brand: "RVCA", model: "Sandália de duas tiras", variant: "preto", identificationEstimated: true, files: ["bfd44e49-6af3-4224-a769-1cc4cebbd3e4.jpg"] },
  { brand: "Marca a confirmar", model: "Tênis casual de couro", variant: "marrom", slug: "tenis-casual-couro-modelo-a-confirmar", identificationEstimated: true, files: ["1f33daf4-114a-434c-a088-eadbfd2f2602.jpg"] },
  { brand: "Marca a confirmar", model: "Tênis casual de couro", variant: "preto", identificationEstimated: true, files: ["d0c83a92-de65-49a1-91c6-fbd04c12f6bb.jpg"] },
  { brand: "BOSS", model: "Tênis casual", variant: "branco", slug: "boss-tenis-casual", files: ["2eccd1c4-1011-46b8-99bb-b0389de69230.jpg", "ba7bc1e4-ec41-4246-b1cc-8ce458f5e023.jpg"] },
  { brand: "Aramis", model: "Mocassim casual", variant: "preto", slug: "aramis-mocassim-casual", files: ["52b5a46c-d62e-4c5c-ae36-106dce9e526c.jpg"] },
  { brand: "Marca a confirmar", model: "Mocassim casual", variant: "branco", slug: "mocassim-casual-modelo-a-confirmar", identificationEstimated: true, files: ["95680cc9-f88b-44cf-b06e-bfe5f5d9d285.jpg"] },
  { brand: "Marca a confirmar", model: "Mocassim casual", variant: "marrom", identificationEstimated: true, files: ["98e12f52-ea39-49b4-b0d6-46b89583dc4f.jpg"] },
  { brand: "Marca a confirmar", model: "Mocassim casual", variant: "caramelo", identificationEstimated: true, files: ["a1a52179-71e9-4957-bd94-4b852813cff7.jpg"] },
  { brand: "Marca a confirmar", model: "Tênis casual preto", variant: "preto", slug: "tenis-casual-preto-modelo-a-confirmar", identificationEstimated: true, files: ["1e1ebead-1621-4e19-8c2e-937637b67ef4.jpg"] },
  { brand: "Marca a confirmar", model: "Tênis casual com velcro", variant: "verde-acinzentado", slug: "tenis-casual-velcro-modelo-a-confirmar", identificationEstimated: true, files: ["a2dd5a0f-7f07-4ee8-bcf1-1d707f585a31.jpg"] },
  { brand: "Marca a confirmar", model: "Tênis casual com elástico", variant: "rosa e caramelo", slug: "tenis-casual-elastico-modelo-a-confirmar", identificationEstimated: true, files: ["d0f968d2-28ff-4fd2-9292-96b45f5eecb8.jpg"] },
];

export function getPublicCatalogDescription(product: PublicCatalogProduct) {
  const description =
    `${product.brand} ${product.name} em diferentes cores. ` +
    "Escolha uma cor e numeração.";

  return product.identificationEstimated
    ? `${description} Parte das cores foi agrupada por semelhança visual; ` +
        "confirme o modelo pela etiqueta do produto."
    : description;
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function getPublicCatalogProducts(
  items: PublicCatalogItem[] = PUBLIC_CATALOG,
): PublicCatalogProduct[] {
  const products = new Map<string, PublicCatalogProduct>();

  for (const [index, item] of items.entries()) {
    const key = `${item.brand.toLocaleLowerCase()}|${item.model.toLocaleLowerCase()}`;
    const itemSlug =
      item.slug ?? `foto-${index + 1}-${slugify(item.brand)}-${slugify(item.model)}`;
    let product = products.get(key);

    if (!product) {
      product = {
        brand: item.brand,
        model: item.model,
        name: item.model,
        slug: itemSlug,
        variants: [],
        legacySlugs: [],
        identificationEstimated: false,
      };
      products.set(key, product);
    }

    if (item.slug) product.slug = item.slug;
    if (item.identificationEstimated) product.identificationEstimated = true;
    product.legacySlugs.push(itemSlug, ...(item.legacySlugs ?? []));

    let variant = product.variants.find((candidate) => candidate.color === item.variant);
    if (!variant) {
      variant = { color: item.variant, files: [] };
      product.variants.push(variant);
    }
    variant.files.push(...item.files);
  }

  return Array.from(products.values()).map((product) => ({
    ...product,
    legacySlugs: Array.from(new Set(product.legacySlugs)),
  }));
}
