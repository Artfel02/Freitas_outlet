export type PublicCatalogItem = {
  brand: string;
  model: string;
  variant: string;
  files: string[];
  directory?: "products";
  slug?: string;
  legacySlugs?: string[];
  identificationEstimated?: boolean;
};

export type PublicCatalogFile = {
  filename: string;
  url: string;
  directory: "public" | "products";
};

export type PublicCatalogVariant = {
  color: string;
  files: PublicCatalogFile[];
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

export const PUBLIC_CATALOG_IGNORED_FILES = [
  "IMG_7014.PNG",
  "a523a1ce-eccb-4444-82de-4974abc5676e.jpg",
  "cd13d2b9-3f17-484a-8752-ca3af84509dd.jpg",
];
export const PUBLIC_PRODUCTS_IGNORED_FILES = [
  "83fb3f9a-e6a2-4cfd-be08-db813f92a639(1).jpg",
  "IMG_7014.PNG",
  "IMG_7684.PNG",
  "74b44db2-0f53-4b39-9aa6-0ed335a1cd0f.jpg",
];

export const PUBLIC_CATALOG_RETIRED_PRODUCT_SLUGS = [
  "foto-43-adidas-selecao-variada",
  "foto-43-adidas-selecao-variada-estimado",
  "adidas-adizero-sl",
  "mizuno-wave-rebellion-pro-2",
  "adidas-samba-og",
  "adidas-casual-retro",
  "veja-tenis-casual-v-lateral",
  "rvca-sandalia-duas-tiras",
  "tenis-casual-couro-modelo-a-confirmar",
];

export const PUBLIC_CATALOG: PublicCatalogItem[] = [
  { brand: "Adidas", model: "Adizero Adios Pro 4", variant: "cinza e vermelho", slug: "adidas-adizero-adios-pro-4", files: ["932918c8-b68e-420c-9ddc-d184dcb38bb8.jpg"] },
  { brand: "Adidas", model: "Adizero Adios Pro 4", variant: "vermelho e preto", files: ["1aaac393-11db-4edd-a576-bacb54855d54.jpg", "21cd35e1-71d4-46d5-ac4d-3dac10737396.jpg"] },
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
  { brand: "Adidas", model: "Adizero SL 2", variant: "roxo e rosa", slug: "adidas-adizero-sl-2", files: ["4e590336-ed26-4921-b07c-9d56ce95a9dd.jpg"] },
  { brand: "Adidas", model: "Adizero Prime X3", variant: "preto e vermelho", slug: "adidas-adizero-prime-x3", files: ["59d8964d-3b48-4479-96c2-e3e9e24a8542.jpg"] },
  { brand: "Adidas", model: "Adizero Prime X3", variant: "preto e branco", files: ["5a098875-d627-4792-8eb8-e9414659c230.jpg"] },
  { brand: "Adidas", model: "Adizero Adios Pro 5", variant: "turquesa e verde-limão", identificationEstimated: true, files: ["8f448960-49e4-443d-844b-6b7208c9e944.jpg"] },
  { brand: "Adidas", model: "Adizero Adios Pro 5", variant: "branco e preto", identificationEstimated: true, files: ["98f2b548-667f-49c3-8926-582cc3815990.jpg"] },
  { brand: "Nike", model: "Air Max Scorpion FK", variant: "cinza, azul e amarelo", slug: "nike-air-max-scorpion-fk", identificationEstimated: true, files: ["ac5b0ed2-8358-4134-a11e-eeb4be36a43d.jpg"] },
  { brand: "Nike", model: "Air Zoom Alphafly 3", variant: "laranja e verde-limão", slug: "nike-air-zoom-alphafly-3", identificationEstimated: true, files: ["3eebe909-0e38-422d-8177-7be053189939.jpg"] },
  { brand: "Nike", model: "Air Zoom Alphafly 3", variant: "branco, azul e laranja", identificationEstimated: true, files: ["5bd0ea83-8af6-4277-9e6a-68206569bfaf.jpg"] },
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
  { brand: "Adidas", model: "Adizero Evo SL", variant: "branco e preto", identificationEstimated: true, directory: "products", files: ["8751b0ea-6232-4d44-b8b0-4c95b15e6cbb.jpg"] },
  { brand: "Adidas", model: "Adizero Evo SL", variant: "branco, cinza e laranja", identificationEstimated: true, directory: "products", files: ["c7bc9838-7762-493d-be51-0b920fee34f4.jpg"] },
  { brand: "Adidas", model: "Adizero Evo SL", variant: "verde-limão e rosa", identificationEstimated: true, directory: "products", files: ["f7348919-c945-471e-8f80-9991e3ea8220.jpg"] },
  { brand: "Adidas", model: "Adizero Evo SL", variant: "laranja e rosa", identificationEstimated: true, directory: "products", files: ["IMG_7158.PNG"] },
  { brand: "Adidas", model: "Adizero Adios Pro 4", variant: "azul e branco", slug: "adidas-adizero-adios-pro-4", identificationEstimated: true, directory: "products", files: ["IMG_7160.PNG"] },
  { brand: "Adidas", model: "Adizero Evo SL", variant: "branco e cinza", identificationEstimated: true, directory: "products", files: ["IMG_7167.PNG"] },
  { brand: "Adidas", model: "Adizero Evo SL", variant: "branco e preto", identificationEstimated: true, directory: "products", files: ["IMG_7206.PNG"] },
  { brand: "Adidas", model: "Adizero Evo SL", variant: "preto e branco", identificationEstimated: true, directory: "products", files: ["IMG_7207.PNG", "IMG_7209.PNG"] },
  { brand: "Adidas", model: "Adizero Evo SL", variant: "marrom e branco", identificationEstimated: true, directory: "products", files: ["IMG_7210.PNG"] },
  { brand: "Adidas", model: "Adizero Evo SL", variant: "azul-marinho e branco", identificationEstimated: true, directory: "products", files: ["IMG_7213.PNG"] },
  { brand: "Adidas", model: "Adizero Evo SL", variant: "rosa neon", identificationEstimated: true, directory: "products", files: ["IMG_7215.PNG"] },
  { brand: "Adidas", model: "Adizero Evo SL", variant: "branco e rosa", identificationEstimated: true, directory: "products", files: ["IMG_7216.PNG"] },
  { brand: "Adidas", model: "Adizero Evo SL", variant: "preto e branco", identificationEstimated: true, directory: "products", files: ["IMG_7217.PNG"] },
  { brand: "Adidas", model: "Adizero Adios Pro 4", variant: "branco, rosa e bege", slug: "adidas-adizero-adios-pro-4", identificationEstimated: true, directory: "products", files: ["IMG_7218.PNG"] },
  { brand: "Adidas", model: "Adizero Evo SL", variant: "branco e preto", identificationEstimated: true, directory: "products", files: ["IMG_7220.PNG"] },
  { brand: "Adidas", model: "Adizero Evo SL", variant: "preto e cinza", identificationEstimated: true, directory: "products", files: ["IMG_7221.PNG"] },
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
  { brand: "Nike", model: "Air Max", variant: "marrom e dourado", identificationEstimated: true, directory: "products", files: ["5240fb04-9ee7-414e-87c5-2c3ddb617c76.jpg"] },
  { brand: "Nike", model: "Air Max", variant: "branco e laranja", identificationEstimated: true, directory: "products", files: ["IMG_6969.PNG"] },
  { brand: "Nike", model: "Air Max", variant: "bege e rosa", identificationEstimated: true, directory: "products", files: ["IMG_6970.PNG"] },
  { brand: "Nike", model: "Air Max", variant: "branco e amarelo", identificationEstimated: true, directory: "products", files: ["IMG_6971.PNG"] },
  { brand: "Nike", model: "Air Max", variant: "rosa neon", identificationEstimated: true, directory: "products", files: ["IMG_6973.PNG"] },
  { brand: "Nike", model: "Air Max", variant: "branco e azul", identificationEstimated: true, directory: "products", files: ["IMG_6974.PNG"] },
  { brand: "Nike", model: "Air Max", variant: "laranja e azul", identificationEstimated: true, directory: "products", files: ["IMG_6976.PNG"] },
  { brand: "Nike", model: "Air Max", variant: "rosa", identificationEstimated: true, directory: "products", files: ["IMG_6977.PNG"] },
  { brand: "Nike", model: "Air Max", variant: "azul-claro", identificationEstimated: true, directory: "products", files: ["IMG_6978.PNG"] },
  { brand: "Nike", model: "Air Max", variant: "preto e vermelho", identificationEstimated: true, directory: "products", files: ["IMG_6979.PNG"] },
  { brand: "Nike", model: "Air Max", variant: "preto e verde-limão", identificationEstimated: true, directory: "products", files: ["IMG_6980.PNG"] },
  { brand: "Nike", model: "Air Max", variant: "rosa e preto", identificationEstimated: true, directory: "products", files: ["IMG_7233.PNG"] },
  { brand: "Nike", model: "Air Max", variant: "vermelho e rosa", identificationEstimated: true, directory: "products", files: ["IMG_7234.PNG"] },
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
  { brand: "Adidas", model: "Adizero Adios Pro 4", variant: "preto e branco", files: ["13ee729b-af96-49d3-b11b-718ba94d7f5b.jpg"] },
  { brand: "Adidas", model: "Adizero Adios Pro 4", variant: "cinza e branco", identificationEstimated: true, files: ["17cc2e47-2376-4318-b03c-9ee708a3942d.jpg", "e0493c2f-af1b-4bf6-8183-d87fe0159b2a.jpg"] },
  { brand: "Adidas", model: "Adizero Adios Pro 4", variant: "preto e cinza", files: ["2e470e0a-0933-4231-84b6-9376d257287a.jpg"] },
  { brand: "Adidas", model: "Adizero Adios Pro 4", variant: "branco e preto", identificationEstimated: true, files: ["3a63f5fc-62de-47fc-b70c-610e3db6965d.jpg"] },
  { brand: "Adidas", model: "Adizero Adios Pro 4", variant: "preto", files: ["b059761f-e41f-4cd4-87e2-103c0951010f.jpg"] },
  { brand: "Adidas", model: "Adizero Adios Pro 4", variant: "preto e branco", files: ["1f80eb8e-0b1f-4afa-b564-643ef47637e1.jpg"] },
  { brand: "Adidas", model: "Adizero Adios Pro 5", variant: "branco, preto e vermelho", identificationEstimated: true, files: ["8b548771-7f99-418a-899b-6edf19167203.jpg"] },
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
  { brand: "Adidas", model: "Adimatic", variant: "cinza e preto", slug: "adidas-originals-casual", identificationEstimated: true, files: ["301fe9f5-e6cc-4171-8247-0500137cb540.jpg", "6f64be0b-8f3d-41b5-be89-5a682a3d6c48.jpg"] },
  { brand: "Adidas", model: "Adimatic", variant: "preto e branco", identificationEstimated: true, files: ["3fe7ac62-f04a-4dd9-bdc6-c867fe85c015.jpg", "67b731bc-6014-456c-95c6-8854856fb128.jpg", "cc0fbb41-a215-44b0-9247-7d5b4dbb21be.jpg", "da990bf4-9185-4d3c-9e2c-3501e03b87bd.jpg"] },
  { brand: "Adidas", model: "Adimatic", variant: "branco e azul", identificationEstimated: true, files: ["91403789-1144-42fe-bf1c-0998a1942926.jpg"] },
  { brand: "Adidas", model: "Adimatic", variant: "branco e preto", identificationEstimated: true, files: ["fb2bd792-22ac-42a9-b5db-294ec71a258e.jpg", "fcc5c532-6d58-4f0d-b61b-a642ca15aa9a.jpg"] },
  { brand: "Adidas", model: "Forum Low", variant: "branco, preto e bege", slug: "adidas-forum-low", identificationEstimated: true, files: ["f499a244-00e2-4094-b481-58efdd8442b7.jpg"] },
  { brand: "Veja", model: "Campo Suede", variant: "bege e branco", slug: "veja-campo-suede", directory: "products", files: ["43a1acbc-2c03-43f5-bda9-da6d77947ce3.jpg"] },
  { brand: "Veja", model: "Campo Leather", variant: "branco e preto", slug: "veja-campo-leather", directory: "products", files: ["713c9a60-3cdd-46f8-8849-57393f07f213.jpg"] },
  { brand: "Reserva", model: "Type-R Neo", variant: "cinza e azul", slug: "reserva-type-r-neo", directory: "products", files: ["IMG_0864.PNG"] },
  { brand: "Reserva", model: "Type-R Neo", variant: "bege e branco", directory: "products", files: ["IMG_0865.PNG"] },
  { brand: "Reserva", model: "Type-R Neo", variant: "azul e bege", directory: "products", files: ["IMG_0866.PNG"] },
  { brand: "Puma", model: "Deviate Nitro Elite", variant: "laranja e rosa", slug: "puma-deviate-nitro-elite", identificationEstimated: true, directory: "products", files: ["7f0e7a3c-6b11-476c-9cd6-1ee3770f0c03.jpg"] },
  { brand: "Reserva", model: "RSV Francisco Nobuck", variant: "marrom", slug: "reserva-rsv-francisco-nobuck", files: ["5e9c0778-b614-404c-9062-dfce9aa99776.jpg"] },
  { brand: "Reserva", model: "RSV Francisco Nobuck", variant: "bege", files: ["b1659aa0-6fd3-4401-b4dd-dd80bb27d2e8.jpg"] },
  { brand: "Reserva", model: "RSV Francisco Nobuck", variant: "preto", files: ["bfd44e49-6af3-4224-a769-1cc4cebbd3e4.jpg"] },
  { brand: "Aramis", model: "Icon Signature", variant: "marrom", slug: "aramis-icon-signature", identificationEstimated: true, files: ["1f33daf4-114a-434c-a088-eadbfd2f2602.jpg"] },
  { brand: "Aramis", model: "Icon Signature", variant: "preto", identificationEstimated: true, files: ["d0c83a92-de65-49a1-91c6-fbd04c12f6bb.jpg"] },
  { brand: "BOSS", model: "Tênis knit", variant: "branco", slug: "boss-tenis-casual", identificationEstimated: true, files: ["2eccd1c4-1011-46b8-99bb-b0389de69230.jpg", "ba7bc1e4-ec41-4246-b1cc-8ce458f5e023.jpg"] },
  { brand: "Aramis", model: "Mocassim", variant: "preto", slug: "aramis-mocassim-casual", identificationEstimated: true, files: ["52b5a46c-d62e-4c5c-ae36-106dce9e526c.jpg"] },
  { brand: "Marca a confirmar", model: "Mocassim casual de couro com sola caixa", variant: "branco", slug: "mocassim-couro-sola-caixa", identificationEstimated: true, files: ["95680cc9-f88b-44cf-b06e-bfe5f5d9d285.jpg"] },
  { brand: "Marca a confirmar", model: "Mocassim casual de couro com sola caixa", variant: "marrom", slug: "mocassim-couro-sola-caixa", identificationEstimated: true, files: ["98e12f52-ea39-49b4-b0d6-46b89583dc4f.jpg"] },
  { brand: "Marca a confirmar", model: "Mocassim casual de couro com sola caixa", variant: "caramelo", slug: "mocassim-couro-sola-caixa", identificationEstimated: true, files: ["a1a52179-71e9-4957-bd94-4b852813cff7.jpg"] },
  { brand: "Marca a confirmar", model: "Tênis casual de couro com amarração elástica", variant: "preto", slug: "tenis-casual-amarracao-elastica", identificationEstimated: true, files: ["1e1ebead-1621-4e19-8c2e-937637b67ef4.jpg"] },
  { brand: "Marca a confirmar", model: "Tênis casual de camurça com tira aderente", variant: "verde-acinzentado", slug: "tenis-casual-camurca-tira-aderente", identificationEstimated: true, files: ["a2dd5a0f-7f07-4ee8-bcf1-1d707f585a31.jpg"] },
  { brand: "Marca a confirmar", model: "Tênis casual de couro com elástico cruzado", variant: "rosa e caramelo", slug: "tenis-casual-elastico-cruzado", identificationEstimated: true, files: ["d0f968d2-28ff-4fd2-9292-96b45f5eecb8.jpg"] },

  { brand: "Osklen", model: "Ilhós", variant: "preto", slug: "osklen-ilhos", identificationEstimated: true, directory: "products", files: ["27476d83-8def-4126-b94f-046978e55ed6.jpg", "cafbc07b-dcdc-4d11-81fb-80e6b5113fd3.jpg"] },
  { brand: "Osklen", model: "Hiker TRKK", variant: "bege", slug: "osklen-hiker-trkk", identificationEstimated: true, directory: "products", files: ["40c8807f-e9e8-4308-9e51-7c8cf9caeb88.jpg", "8dfe2e13-41f8-4f18-9968-e33cc35a5829.jpg"] },
  { brand: "Osklen", model: "Hiker TRKK", variant: "cinza", slug: "osklen-hiker-trkk", identificationEstimated: true, directory: "products", files: ["ea177b0b-5b75-4df4-9c22-40f71d130d4e.jpg"] },
  { brand: "Osklen", model: "Canvas AG Sneaker", variant: "off-white e preto", slug: "osklen-canvas-ag-sneaker", identificationEstimated: true, directory: "products", files: ["4b272d3c-dd14-4a4e-af45-b6b768cd1bac.jpg", "51f8de95-87a2-442f-858a-09b1107bc476.jpg", "55595e6d-de27-4853-99fc-c35bff89cda0.jpg", "f4a8e076-b2c5-44f9-ad4f-f1cfa5e054ab.jpg", "fe2245ad-b771-4c16-beed-fe323aeac6f6.jpg"] },
  { brand: "Osklen", model: "Soho", variant: "off-white", slug: "osklen-soho", identificationEstimated: true, directory: "products", files: ["a2a5fd9d-c3d6-44d8-9207-00b7872c15de.jpg"] },
  { brand: "On", model: "Cloudtilt", variant: "bege, amarelo e branco", slug: "on-cloudtilt", directory: "products", files: ["2b1858e7-b7ba-41c4-a40b-042b754b27be.jpg", "b2be000c-9303-4b33-8e4f-6c8ea26ac649.jpg"] },
  { brand: "On", model: "Cloudtilt", variant: "branco e cinza-claro", slug: "on-cloudtilt", directory: "products", files: ["31e58959-9a62-4eb6-934c-54b43aa5cb67.jpg"] },
  { brand: "On", model: "Cloudtilt", variant: "bege e cinza", slug: "on-cloudtilt", directory: "products", files: ["53102c16-654e-45d9-b2bd-cc6e3ffa0e7c.jpg"] },
  { brand: "On", model: "Cloudtilt", variant: "preto e branco", slug: "on-cloudtilt", directory: "products", files: ["73f2f9dd-e267-4a26-bac3-595074bc9902.jpg"] },
  { brand: "On", model: "Cloudtilt", variant: "cinza, vinho e coral", slug: "on-cloudtilt", directory: "products", files: ["8db1a652-10b2-448d-acf3-53f82481287d.jpg"] },
  { brand: "On", model: "Cloudtilt", variant: "cinza e verde-água", slug: "on-cloudtilt", directory: "products", files: ["c1856111-538d-4df5-a6d7-edced323128e.jpg"] },
  { brand: "On", model: "Cloudtilt", variant: "rosa e coral", slug: "on-cloudtilt", directory: "products", files: ["cb26e9f8-02df-43da-ad64-6cf0e4b8b073.jpg"] },
  { brand: "On", model: "Cloudtilt", variant: "branco e cinza", slug: "on-cloudtilt", directory: "products", files: ["cc0e16bf-4ac9-452d-8821-7cc6630e3028.jpg"] },
  { brand: "On", model: "Cloudtilt", variant: "cinza, verde e branco", slug: "on-cloudtilt", directory: "products", files: ["f80e64fb-facd-4074-ac53-2cec504aeeb2.jpg"] },
  { brand: "On", model: "Cloudtilt", variant: "cinza-claro, verde e branco", slug: "on-cloudtilt", directory: "products", files: ["fec40457-df8b-41f8-9866-532d4d8395a1.jpg"] },
  { brand: "On", model: "Cloudtilt", variant: "branco e lilás", slug: "on-cloudtilt", directory: "products", files: ["ffbd5bf9-99bd-409c-a721-d7f2f15eb98c.jpg"] },
  { brand: "Armani Exchange", model: "Tênis A|X Logo", variant: "branco", slug: "armani-exchange-tenis-ax-logo", identificationEstimated: true, directory: "products", files: ["043c494e-2a54-4ec7-8640-1372af0a24f7.jpg"] },
  { brand: "Marca a confirmar", model: "Tênis casual de couro com bico moc toe", variant: "marrom", slug: "tenis-couro-moc-toe-casual", identificationEstimated: true, directory: "products", files: ["063e1d52-04a6-4994-8ea3-b77d9c5f5030.jpg", "49a60c1f-c0fc-434e-8f38-dcecc64fc7de.jpg"] },
  { brand: "BOSS", model: "Tênis casual de couro com sola contrastante", variant: "preto", slug: "boss-tenis-couro-sola-contrastante", identificationEstimated: true, directory: "products", files: ["093ba488-b2f8-4d06-aa81-25ea43155c2d.jpg", "20285133-b997-4a61-99a5-1133e868ae50.jpg", "727e71d4-4d17-45ec-9e2d-fdea063f2288.jpg"] },
  { brand: "On", model: "Cloudtilt", variant: "preto, cinza e branco", slug: "on-cloudtilt", directory: "products", files: ["09a989e7-dfe7-4610-a628-44f00957580c.jpg", "f7814e68-c55e-4278-af0c-9d6825e104f3.jpg"] },
  { brand: "Reserva", model: "Tênis casual em couro", variant: "preto e branco", slug: "reserva-tenis-casual-couro", identificationEstimated: true, directory: "products", files: ["16c625c6-094d-41d0-aeb4-a692ece8679d.jpg"] },
  { brand: "Reserva", model: "Tênis casual em camurça", variant: "cinza e preto", slug: "reserva-tenis-casual-camurca", identificationEstimated: true, directory: "products", files: ["1bbab86d-2d1d-4c32-a3b7-314c50d73353.jpg"] },
  { brand: "BOSS", model: "Tênis casual de couro", variant: "preto e branco", slug: "boss-tenis-couro-casual", identificationEstimated: true, directory: "products", files: ["2a3ce57c-d972-489d-b52e-0b8d43cd25ed.jpg", "539cc00c-9d59-4644-b413-6f848dcd41af.jpg", "859aa1b8-122d-47b8-9127-74d41a4ca5a3.jpg"] },
  { brand: "New Balance", model: "FuelCell SuperComp Elite v4", variant: "azul-marinho e verde-limão", slug: "new-balance-fuelcell-supercomp-elite-v4", identificationEstimated: true, directory: "products", files: ["2b76ef6e-f0a4-4397-b92a-476c4e1c8105.jpg"] },
  { brand: "New Balance", model: "FuelCell Rebel v4", variant: "rosa e preto", slug: "new-balance-fuelcell-rebel-v4", identificationEstimated: true, directory: "products", files: ["23b3c107-f19e-4361-b9ca-88570f4362c0.jpg", "3e314098-a666-460c-8548-aea40d10adf7.jpg"] },
  { brand: "On", model: "Cloudmonster 2", variant: "cinza e laranja", slug: "on-cloudmonster-2", directory: "products", files: ["2fb0524b-2a04-4548-939f-85e2b9116c5a.jpg", "4d91f1f3-dd53-411e-93c9-0fa2856b0cf8.jpg"] },
  { brand: "New Balance", model: "FuelCell Rebel v4", variant: "branco, cinza e coral", slug: "new-balance-fuelcell-rebel-v4", identificationEstimated: true, directory: "products", files: ["35652cd1-4bd8-44d9-89d9-dae04a5766f4.jpg"] },
  { brand: "New Balance", model: "FuelCell Rebel v4", variant: "branco, verde-limão e laranja", slug: "new-balance-fuelcell-rebel-v4", identificationEstimated: true, directory: "products", files: ["3cd8d322-f2a6-4d8b-8dfa-6c80b04f7239.jpg"] },
  { brand: "ASICS", model: "Metaspeed Sky Tokyo", variant: "branco, preto, lilás e coral", slug: "asics-metaspeed-sky-tokyo", identificationEstimated: true, directory: "products", files: ["4be66523-2893-4189-ba85-789b98ba2ed0.jpg"] },
  { brand: "ASICS", model: "Metaspeed Sky Tokyo", variant: "preto e branco", slug: "asics-metaspeed-sky-tokyo", identificationEstimated: true, directory: "products", files: ["4d843e7b-3957-4fbd-9226-330fe88759af.jpg"] },
  { brand: "New Balance", model: "FuelCell SuperComp Elite v4", variant: "verde-limão e preto", slug: "new-balance-fuelcell-supercomp-elite-v4", identificationEstimated: true, directory: "products", files: ["4fc20978-39da-42e8-92e0-35b99a57a1e7.jpg"] },
  { brand: "Ricardo Almeida", model: "Mocassim de couro", variant: "preto", slug: "ricardo-almeida-mocassim-couro", identificationEstimated: true, directory: "products", files: ["506fba07-4468-4b72-91ab-1bee048855f5.jpg"] },
  { brand: "Ricardo Almeida", model: "Mocassim de couro", variant: "preto", slug: "ricardo-almeida-mocassim-couro", identificationEstimated: true, directory: "products", files: ["5543d058-7fce-4bf2-83a1-ae0890d83745.jpg"] },
  { brand: "Ricardo Almeida", model: "Mocassim de couro", variant: "branco", slug: "ricardo-almeida-mocassim-couro", identificationEstimated: true, directory: "products", files: ["5904c794-2995-4f98-905a-50953065219c.jpg"] },
  { brand: "New Balance", model: "FuelCell SuperComp Elite v4", variant: "azul, verde-água e laranja", slug: "new-balance-fuelcell-supercomp-elite-v4", identificationEstimated: true, directory: "products", files: ["677cb5a6-fc8e-4e17-bab1-72d324b7e27b.jpg"] },
  { brand: "New Balance", model: "FuelCell Rebel v4", variant: "preto e branco", slug: "new-balance-fuelcell-rebel-v4", identificationEstimated: true, directory: "products", files: ["747c79b1-3e9d-4858-983c-b6b04407dd1a.jpg", "7996b0a9-9e4f-460e-86d5-bb98447fc1bd.jpg", "8a0cddbf-68d2-43b9-8ee0-ef35151bd054.jpg"] },
  { brand: "On", model: "Cloudmonster 2", variant: "azul-claro e verde-água", slug: "on-cloudmonster-2", directory: "products", files: ["41a10474-c7dd-4d68-ad8e-907abc41414c.jpg"] },
  { brand: "Puma", model: "Deviate Nitro Elite 4", variant: "pastel e pêssego", slug: "puma-deviate-nitro-elite-4", identificationEstimated: true, directory: "products", files: ["89aa04bc-cf5b-4d64-9311-c441ca62d4aa.jpg"] },
  { brand: "ASICS", model: "Metaspeed Sky Tokyo", variant: "vermelho e preto", slug: "asics-metaspeed-sky-tokyo", identificationEstimated: true, directory: "products", files: ["89f623fa-b8a7-4c99-8557-2025c139da3c.jpg"] },
  { brand: "ASICS", model: "Metaspeed Sky Tokyo", variant: "laranja e rosa", slug: "asics-metaspeed-sky-tokyo", identificationEstimated: true, directory: "products", files: ["a39046e6-8723-45e9-8179-e76061c75c85.jpg", "eb625211-8e37-4e69-afa1-65c398794096.jpg"] },
  { brand: "On", model: "Cloudmonster 2", variant: "cinza e verde-limão", slug: "on-cloudmonster-2", directory: "products", files: ["8b834a9f-d197-42f1-b2eb-7cd13cf6bbff.jpg", "94876e15-812b-43fb-8073-5b2af9e7eeed.jpg"] },
  { brand: "On", model: "Cloudmonster 2", variant: "branco e cinza", slug: "on-cloudmonster-2", directory: "products", files: ["9a07da88-7cb0-4b8f-b5b4-4165e2a22919.jpg"] },
  { brand: "On", model: "Cloudmonster 2", variant: "cinza e preto", slug: "on-cloudmonster-2", directory: "products", files: ["9d6c6c54-0110-4fd1-8a64-25d6d94787ce.jpg"] },
  { brand: "ASICS", model: "Metaspeed Sky Tokyo", variant: "turquesa e coral", slug: "asics-metaspeed-sky-tokyo", identificationEstimated: true, directory: "products", files: ["bc996434-592b-482c-ab53-4de4e8ee6700.jpg"] },
  { brand: "Puma", model: "Deviate Nitro Elite 4", variant: "branco e coral", slug: "puma-deviate-nitro-elite-4", identificationEstimated: true, directory: "products", files: ["dc85424c-7c03-4271-8f6c-6d8d70a0e3a3.jpg"] },
  { brand: "Armani Exchange", model: "A|X Mesh Logo Sneaker", variant: "preto e branco", slug: "armani-exchange-ax-mesh-logo-sneaker", identificationEstimated: true, directory: "products", files: ["b8cc28d2-b173-46a2-b54b-39cd4561a227.jpg"] },
  { brand: "On", model: "Cloudmonster 2", variant: "azul e branco", slug: "on-cloudmonster-2", directory: "products", files: ["bbdbb139-ec88-4aa6-8f0e-eefe3d533f33.jpg"] },
  { brand: "Armani Exchange", model: "A|X Mesh Logo Sneaker", variant: "branco", slug: "armani-exchange-ax-mesh-logo-sneaker", identificationEstimated: true, directory: "products", files: ["c86ac470-5265-4c00-b80f-e5ad601673a1.jpg"] },
  { brand: "Ricardo Almeida", model: "Mocassim de couro", variant: "azul-marinho", slug: "ricardo-almeida-mocassim-couro", identificationEstimated: true, directory: "products", files: ["ca9ee1f0-40e2-4cd2-8668-e8a5621abf18.jpg"] },
  { brand: "Armani Exchange", model: "A|X Leather Logo Sneaker", variant: "preto", slug: "armani-exchange-ax-leather-logo-sneaker", identificationEstimated: true, directory: "products", files: ["ce5a4ed3-dd62-4b17-a498-1ca6b6592e65.jpg"] },
  { brand: "BOSS", model: "Bulton Runn LT", variant: "branco", slug: "boss-bulton-runn-lt", identificationEstimated: true, directory: "products", files: ["d827fdf0-63f2-4fa8-b3d0-41225298e6cc.jpg"] },
  { brand: "ASICS", model: "Metaspeed Sky Tokyo", variant: "verde-limão e preto", slug: "asics-metaspeed-sky-tokyo", identificationEstimated: true, directory: "products", files: ["ddc794ea-56fe-4608-8004-b85560f32a43.jpg"] },
  { brand: "Ricardo Almeida", model: "Mocassim de couro", variant: "marrom", slug: "ricardo-almeida-mocassim-couro", identificationEstimated: true, directory: "products", files: ["f38be9f4-57d2-47c9-9a69-0dc91ddb368e.jpg"] },
  { brand: "Ricardo Almeida", model: "Mocassim de couro", variant: "branco", slug: "ricardo-almeida-mocassim-couro", identificationEstimated: true, directory: "products", files: ["41770b67-71aa-4c1c-90e2-779e8528e07f.jpg"] },
  { brand: "Ricardo Almeida", model: "Mocassim de couro", variant: "preto", slug: "ricardo-almeida-mocassim-couro", identificationEstimated: true, directory: "products", files: ["43400d4b-cf26-4117-af60-1dd66779fb16.jpg"] },
  { brand: "Armani Exchange", model: "A|X Leather Logo Sneaker", variant: "preto", slug: "armani-exchange-ax-leather-logo-sneaker", identificationEstimated: true, directory: "products", files: ["ae6c5949-625f-499e-baed-060908b360c7.jpg"] },
  { brand: "Ricardo Almeida", model: "Mocassim de couro", variant: "marrom", slug: "ricardo-almeida-mocassim-couro", identificationEstimated: true, directory: "products", files: ["b19667cb-c46f-452a-8375-e79624a86216.jpg"] },
  { brand: "BOSS", model: "Bulton Runn LT", variant: "branco e preto", slug: "boss-bulton-runn-lt", identificationEstimated: true, directory: "products", files: ["e162c61d-1742-4d79-b2e1-3c5085a46f6e.jpg"] },
  { brand: "BOSS", model: "Bulton Runn LT", variant: "branco", slug: "boss-bulton-runn-lt", identificationEstimated: true, directory: "products", files: ["e771c8a4-18cd-4b0b-847b-87953da9a0f5.jpg"] },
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
    const directory: PublicCatalogFile["directory"] =
      item.directory ?? "public";
    variant.files.push(
      ...item.files.map((filename) => ({
        filename,
        directory,
        url:
          item.directory === "products"
            ? `/products/${filename}`
            : `/${filename}`,
      })),
    );
  }

  return Array.from(products.values()).map((product) => ({
    ...product,
    legacySlugs: Array.from(new Set(product.legacySlugs)),
  }));
}
