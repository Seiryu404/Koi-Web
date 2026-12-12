export type Lang = "id" | "en";

export interface Koi {
  id: number;
  name: string;
  variety: string;
  description: string;
  priceIdr: number;
  sizeCm: number;
  ageMonths: number;
  gender: string;
  origin: string;
  grade: string;
  stock: number;
  imageUrl: string;
  badge: string | null;
  rating: number; // x10
  soldCount: number;
  isFeatured: boolean;
}

export const SEED_KOI: Omit<Koi, "id">[] = [
  {
    name: "Kohaku Premium 'Hinode'",
    variety: "Kohaku",
    description:
      "Putih salju dengan pola merah Hi yang seimbang dan tegas. Kulit mulus, postur ideal — varietas paling ikonik untuk kolam premium.",
    priceIdr: 2850000,
    sizeCm: 35,
    ageMonths: 18,
    gender: "Jantan",
    origin: "Niigata, Jepang",
    grade: "AAA",
    stock: 4,
    imageUrl:
      "https://images.pexels.com/photos/7261189/pexels-photo-7261189.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    badge: "Best Seller",
    rating: 49,
    soldCount: 132,
    isFeatured: true,
  },
  {
    name: "Sanke Tiga Warna 'Ryujin'",
    variety: "Sanke",
    description:
      "Kombinasi putih, merah, dan hitam yang harmonis dengan sumi tajam. Karakter berani dan warna yang makin pekat seiring bertambahnya usia.",
    priceIdr: 3450000,
    sizeCm: 40,
    ageMonths: 22,
    gender: "Betina",
    origin: "Niigata, Jepang",
    grade: "AAA",
    stock: 3,
    imageUrl:
      "https://images.pexels.com/photos/28930013/pexels-photo-28930013.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    badge: "Premium",
    rating: 48,
    soldCount: 98,
    isFeatured: true,
  },
  {
    name: "Showa Sanshoku 'Kurogane'",
    variety: "Showa",
    description:
      "Dasar hitam pekat dengan aksen merah dan putih menyala. Koi berkarakter kuat, cocok sebagai pusat perhatian kolam Anda.",
    priceIdr: 4200000,
    sizeCm: 38,
    ageMonths: 20,
    gender: "Jantan",
    origin: "Niigata, Jepang",
    grade: "AA",
    stock: 5,
    imageUrl:
      "https://images.pexels.com/photos/9580802/pexels-photo-9580802.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    badge: null,
    rating: 47,
    soldCount: 76,
    isFeatured: false,
  },
  {
    name: "Ogon Emas Metalik 'Kinryu'",
    variety: "Ogon",
    description:
      "Kilau emas metalik dari kepala hingga ekor, memantulkan cahaya seperti logam mulia. Elegan di siang hari, memukau di bawah lampu kolam.",
    priceIdr: 5900000,
    sizeCm: 45,
    ageMonths: 26,
    gender: "Betina",
    origin: "Hiroshima, Jepang",
    grade: "AAA",
    stock: 2,
    imageUrl:
      "https://images.pexels.com/photos/3104694/pexels-photo-3104694.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    badge: "Limited",
    rating: 50,
    soldCount: 64,
    isFeatured: true,
  },
  {
    name: "Shiro Utsuri 'Shirabe'",
    variety: "Shiro Utsuri",
    description:
      "Putih bersih dengan corak hitam dramatis yang kontras. Minimalis, berkelas, dan sangat fotogenik dari sudut mana pun.",
    priceIdr: 1950000,
    sizeCm: 32,
    ageMonths: 16,
    gender: "Jantan",
    origin: "Niigata, Jepang",
    grade: "A",
    stock: 6,
    imageUrl:
      "https://images.pexels.com/photos/6130073/pexels-photo-6130073.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    badge: null,
    rating: 46,
    soldCount: 88,
    isFeatured: false,
  },
  {
    name: "Chagoi Raksasa 'Taisho'",
    variety: "Chagoi",
    description:
      "Cokelat teh hangat dengan tubuh besar dan jinak — koi pertama yang menyambut Anda. Tumbuh hingga 80 cm, sahabat kolam sejati.",
    priceIdr: 7500000,
    sizeCm: 55,
    ageMonths: 36,
    gender: "Betina",
    origin: "Niigata, Jepang",
    grade: "AA",
    stock: 2,
    imageUrl:
      "https://images.pexels.com/photos/18733131/pexels-photo-18733131.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    badge: "Jumbo",
    rating: 49,
    soldCount: 41,
    isFeatured: true,
  },
  {
    name: "Asagi Biru Langit 'Sora'",
    variety: "Asagi",
    description:
      "Biru langit lembut dengan perut merah-oranye yang memikat. Varietas klasik yang membawa ketenangan ke setiap kolam.",
    priceIdr: 2400000,
    sizeCm: 36,
    ageMonths: 19,
    gender: "Jantan",
    origin: "Niigata, Jepang",
    grade: "A",
    stock: 5,
    imageUrl:
      "https://images.pexels.com/photos/8270058/pexels-photo-8270058.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    badge: null,
    rating: 47,
    soldCount: 57,
    isFeatured: false,
  },
  {
    name: "Platinum Ogon 'Hakugin'",
    variety: "Ogon",
    description:
      "Perak platinum berkilau seperti cermin hidup. Mewah, langka, dan menjadi statement piece untuk kolam modern minimalis.",
    priceIdr: 6800000,
    sizeCm: 42,
    ageMonths: 24,
    gender: "Betina",
    origin: "Hiroshima, Jepang",
    grade: "AAA",
    stock: 2,
    imageUrl:
      "https://images.pexels.com/photos/2582685/pexels-photo-2582685.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    badge: "Limited",
    rating: 50,
    soldCount: 38,
    isFeatured: true,
  },
  {
    name: "Benigoi Merah Menyala 'Aka'",
    variety: "Benigoi",
    description:
      "Merah solid menyala dari ujung hidung hingga ekor. Warna paling berani dan ceria — pilihan sempurna untuk pemula yang ingin tampil beda.",
    priceIdr: 1650000,
    sizeCm: 30,
    ageMonths: 14,
    gender: "Jantan",
    origin: "Indonesia (Breeding Lokal)",
    grade: "A",
    stock: 8,
    imageUrl:
      "https://images.pexels.com/photos/2131846/pexels-photo-2131846.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    badge: "Value Pick",
    rating: 45,
    soldCount: 154,
    isFeatured: false,
  },
  {
    name: "Matsuba Sisik Pinus 'Matsu'",
    variety: "Matsuba",
    description:
      "Sisik berbentuk pinus dengan gradasi abu-perak yang artistik. Setiap sisik adalah karya seni — kolektor sejati pasti jatuh cinta.",
    priceIdr: 8900000,
    sizeCm: 48,
    ageMonths: 30,
    gender: "Jantan",
    origin: "Niigata, Jepang",
    grade: "AAA",
    stock: 1,
    imageUrl:
      "https://images.pexels.com/photos/15024352/pexels-photo-15024352.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    badge: "Collector",
    rating: 50,
    soldCount: 22,
    isFeatured: true,
  },
  {
    name: "Goshiki Lima Warna 'Gosai'",
    variety: "Goshiki",
    description:
      "Lima warna dalam satu tubuh: merah, putih, hitam, biru, dan krem. Koi paling berwarna dan unik untuk kolam yang ingin tampil eksotis.",
    priceIdr: 3900000,
    sizeCm: 34,
    ageMonths: 18,
    gender: "Betina",
    origin: "Niigata, Jepang",
    grade: "AA",
    stock: 3,
    imageUrl:
      "https://images.pexels.com/photos/41303961/pexels-photo-41303961.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    badge: null,
    rating: 48,
    soldCount: 69,
    isFeatured: false,
  },
  {
    name: "Karashi Kuning 'Kiiro'",
    variety: "Karashi",
    description:
      "Kuning mustard hangat yang cerah dan menenangkan. Jinak, sehat, dan tumbuh besar — favorit keluarga untuk kolam taman.",
    priceIdr: 4750000,
    sizeCm: 50,
    ageMonths: 28,
    gender: "Betina",
    origin: "Indonesia (Breeding Lokal)",
    grade: "AA",
    stock: 4,
    imageUrl:
      "https://images.pexels.com/photos/9675394/pexels-photo-9675394.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    badge: "Family Favorite",
    rating: 48,
    soldCount: 83,
    isFeatured: false,
  },
];

export function formatIDR(n: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);
}

export function formatUSD(n: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n / 15800);
}
