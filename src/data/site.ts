// All facts on the page come from veon/client.json (ids in comments). Nothing here is invented.

export const NOTE = "Розділ у розробці";

// C-017, company.contacts
export const PHONE_MAIN = { href: "tel:+380442992046", text: "+38 044 299 20 46" };
// C-018: role of this number is not known, it is shown without a role
export const PHONE_2 = { href: "tel:+380672610471", text: "+38 067 261 04 71" };
export const EMAIL = { href: "mailto:sales@r-v.com.ua", text: "sales@r-v.com.ua" };
export const HOURS = "Пн–Нд 9:00–20:00";
export const TELEGRAM = "https://t.me/VictoriaPogasiy";
export const WHATSAPP = "https://wa.me/380672329933";
export const ADDRESS = "с. Лебедівка, вул. Сагайдачного, 50";
export const ADDRESS_FULL = "Київська обл., Вишгородський р-н, с. Лебедівка, вул. Сагайдачного, 50";
export const MAP = "https://www.google.com/maps/search/?api=1&query=50.6828818,30.5229667";

export const SOCIALS = [
  { name: "Facebook", href: "https://www.facebook.com/RivieraVillageUA" },
  { name: "Instagram", href: "https://www.instagram.com/riviera.village.ua/" },
  { name: "YouTube", href: "https://www.youtube.com/channel/UCr40bt7n_VmvpTF2XStg3Qg" },
];

export const NAV = [
  { href: "#location", label: "Розташування" },
  { href: "#villas", label: "Вілли" },
  { href: "#land", label: "Ділянки" },
  { href: "#life", label: "Життя" },
  { href: "#genplan", label: "Генплан" },
  { href: "#contact", label: "Контакти" },
];

export interface Villa {
  id: string;
  name: string;
  area: number;
  floors: 1 | 2;
  beds: number;
  baths: number;
  render: boolean;
  note?: string;
}

// C-010 + company.products_services; render = file is a visualisation (*-gl*), to be confirmed by the client
export const VILLAS: Villa[] = [
  { id: "pine", name: "Villa Pine", area: 136, floors: 1, beds: 2, baths: 3, render: true },
  { id: "timber", name: "Villa Timber", area: 152, floors: 2, beds: 3, baths: 2, render: false, note: "каркас із клеєного дерев'яного бруса" },
  { id: "oliva", name: "Villa Oliva", area: 170.1, floors: 1, beds: 3, baths: 3, render: true },
  { id: "aura", name: "Villa Aura", area: 192.2, floors: 1, beds: 3, baths: 3, render: true },
  { id: "zen", name: "Villa Zen", area: 195, floors: 1, beds: 3, baths: 2, render: false },
  { id: "harmony", name: "Villa Harmony", area: 219, floors: 1, beds: 4, baths: 4, render: true },
  { id: "verde", name: "Villa Verde", area: 222.3, floors: 2, beds: 4, baths: 4, render: true },
  { id: "forest", name: "Villa Forest", area: 248, floors: 2, beds: 4, baths: 3, render: false },
  { id: "white", name: "Villa White", area: 296.9, floors: 2, beds: 4, baths: 4, render: true },
  { id: "riva", name: "Villa Riva", area: 300, floors: 2, beds: 4, baths: 4, render: true },
];

export const fmtArea = (a: number): string => String(a).replace(".", ",");

export const plural = (n: number, one: string, few: string, many: string): string => {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
};

export const waText = (v: Villa): string =>
  `${WHATSAPP}?text=${encodeURIComponent(`Добрий день! Цікавить ${v.name}, ${fmtArea(v.area)} м². Підкажіть ціну та час перегляду.`)}`;

// company.products_services — «Типова комплектація»
export const SPEC = [
  "залізобетонний каркас, цегла М100",
  "алюмінієві вікна",
  "фасад: керамограніт, камінь або планкен з модрини",
  "підземна захищена кімната, +28 м²",
  "газифікація і біоочистка",
  "газон з автополивом до 500 м²",
];

export interface LifePart {
  id: string;
  name: string;
  img: string;
  alt: string;
  caption?: string;
  facts: string[];
}

// C-007, C-008, company.products_services (Botanica)
export const LIFE: LifePart[] = [
  {
    id: "club", name: "Club", img: "life-club",
    alt: "Плетені дивани на дерев'яній терасі під соснами біля каналу",
    caption: "Тераса біля води",
    facts: ["ресторан", "2 басейни з підігрівом", "2 піщані пляжі", "тераса 700 м² біля води", "павільйон для заходів"],
  },
  {
    id: "marina", name: "Marina", img: "life-marina",
    alt: "Катер на воді каналу біля причалу",
    facts: ["причал", "зимовий паркінг суден", "оренда човнів", "сліп і гараж для суден"],
  },
  {
    id: "kids", name: "Kids", img: "life-kids",
    alt: "Діти грають на галявині серед сосен у містечку",
    facts: ["дитячий садок Clever Kids від КМДШ на території", "у садку генератори і сертифіковане укриття", "мотузковий парк", "будинок на дереві"],
  },
  {
    id: "sport", name: "Sport", img: "life-sport",
    alt: "Ніс червоного каяка на воді каналу",
    facts: ["2 волейбольні поля", "2 тенісні корти", "футбольне поле", "вейксерфінг, каякінг, яхтинг"],
  },
  {
    id: "service", name: "Service", img: "life-service",
    alt: "Електромобіль на алеї містечка",
    facts: ["охорона 24/7", "власна сервісна компанія", "рух містечком до 20 км/год", "інфраструктура закрита для сторонніх"],
  },
  {
    id: "events", name: "Events", img: "life-events",
    alt: "Резиденти на святі на терасі біля прапорів",
    facts: ["павільйон для заходів у клубі", "565 івентів на рік — за словами компанії"],
  },
  {
    id: "botanica", name: "Botanica", img: "life-botanica",
    alt: "Павільйон Riviera Botanica серед квітів і зелені",
    facts: ["ландшафтний сервіс Riviera Botanica", "супровід під ключ і проєктування", "озеленення і автополив", "продаж рослин"],
  },
];
