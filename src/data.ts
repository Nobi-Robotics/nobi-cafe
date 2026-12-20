// All game content: menu, customers, regulars, days, shop, letters.
export const STAMP_GOAL = 3, STAMP_REWARD = 15;
export type ItemKind = 'drink' | 'food';
export type MapId = 'japan' | 'india';
export const MAPS: Record<MapId, { name: string; local: string; place: string; blurb: string }> = {
  japan: { name: 'Nobi Café', local: 'ノビカフェ', place: 'Hoshizora, Japan', blurb: 'a tiny robot café at the end of the seaside line' },
  india: { name: 'Nobi Chai Café', local: 'नोबी चाय कैफ़े', place: 'Gulabi Gali, India', blurb: 'a pink little chai corner in the old city lanes' },
};
export interface MenuItem {
  id: string; name: string; jp: string; price: number; prep: number; kind: ItemKind;
  small?: boolean; grip: [number, number]; day: number; cost: number; art?: boolean; spill?: number; station?: 'drink' | 'food'; map?: MapId;
}
export const MENU: MenuItem[] = [
  { id: 'matcha', name: 'Matcha Latte', jp: '抹茶ラテ', price: 12, prep: 4.5, kind: 'drink', grip: [0.22, 0.58], day: 1, cost: 0, art: true, spill: 1, station: 'drink' },
  { id: 'strawberry', name: 'Strawberry Milk', jp: 'いちごミルク', price: 10, prep: 3.5, kind: 'drink', grip: [0.42, 0.8], day: 1, cost: 0, spill: 0.8, station: 'drink' },
  { id: 'shortcake', name: 'Strawberry Shortcake', jp: 'ショートケーキ', price: 16, prep: 3, kind: 'food', grip: [0.18, 0.42], day: 2, cost: 0, station: 'food' },
  { id: 'icedcoffee', name: 'Iced Coffee', jp: 'アイスコーヒー', price: 10, prep: 3.5, kind: 'drink', grip: [0.42, 0.8], day: 2, cost: 90, spill: 0.7, station: 'drink' },
  { id: 'dango', name: 'Hanami Dango', jp: '花見だんご', price: 9, prep: 3, kind: 'food', small: true, grip: [0.3, 0.72], day: 2, cost: 100, station: 'food' },
  { id: 'taiyaki', name: 'Taiyaki', jp: 'たい焼き', price: 11, prep: 5, kind: 'food', small: true, grip: [0.32, 0.75], day: 3, cost: 140, station: 'food' },
  { id: 'ramune', name: 'Ramune', jp: 'ラムネ', price: 8, prep: 2, kind: 'drink', grip: [0.45, 0.85], day: 3, cost: 90, spill: 0.25, station: 'drink' },
  { id: 'purin', name: 'Custard Purin', jp: 'プリン', price: 14, prep: 3, kind: 'food', grip: [0.22, 0.48], day: 4, cost: 120, station: 'food' },
  { id: 'onigiri', name: 'Onigiri', jp: 'おにぎり', price: 9, prep: 3.5, kind: 'food', small: true, grip: [0.35, 0.8], day: 4, cost: 110, station: 'food' },
  { id: 'cocoa', name: 'Hot Cocoa', jp: 'ココア', price: 11, prep: 4, kind: 'drink', grip: [0.24, 0.6], day: 5, cost: 130, spill: 1, station: 'drink' },
  { id: 'melonpan', name: 'Melon Pan', jp: 'メロンパン', price: 10, prep: 4, kind: 'food', small: true, grip: [0.3, 0.66], day: 5, cost: 130, station: 'food' },
  { id: 'pancake', name: 'Soufflé Pancakes', jp: 'スフレパンケーキ', price: 22, prep: 8, kind: 'food', grip: [0.14, 0.34], day: 6, cost: 220, station: 'food' },
  { id: 'parfait', name: 'Panda Parfait', jp: 'パンダパフェ', price: 26, prep: 6, kind: 'food', grip: [0.34, 0.6], day: 7, cost: 300, station: 'food' },
  // ---- India map (Gulabi Gali)
  { id: 'chai', name: 'Masala Chai', jp: 'मसाला चाय', price: 8, prep: 4, kind: 'drink', grip: [0.24, 0.6], day: 1, cost: 0, spill: 1, station: 'drink', map: 'india' },
  { id: 'lassi', name: 'Mango Lassi', jp: 'आम लस्सी', price: 11, prep: 3.5, kind: 'drink', grip: [0.42, 0.8], day: 1, cost: 0, spill: 0.8, station: 'drink', map: 'india' },
  { id: 'samosa', name: 'Samosa', jp: 'समोसा', price: 9, prep: 3.5, kind: 'food', small: true, grip: [0.3, 0.72], day: 2, cost: 0, station: 'food', map: 'india' },
  { id: 'filtercoffee', name: 'Filter Coffee', jp: 'फ़िल्टर कॉफ़ी', price: 10, prep: 3.5, kind: 'drink', grip: [0.42, 0.82], day: 2, cost: 90, spill: 0.7, station: 'drink', map: 'india' },
  { id: 'jalebi', name: 'Jalebi', jp: 'जलेबी', price: 10, prep: 3.5, kind: 'food', grip: [0.18, 0.42], day: 3, cost: 110, station: 'food', map: 'india' },
  { id: 'nimbu', name: 'Nimbu Soda', jp: 'नींबू सोडा', price: 8, prep: 2, kind: 'drink', grip: [0.45, 0.85], day: 3, cost: 90, spill: 0.3, station: 'drink', map: 'india' },
  { id: 'vadapav', name: 'Vada Pav', jp: 'वड़ा पाव', price: 12, prep: 4, kind: 'food', small: true, grip: [0.32, 0.76], day: 4, cost: 130, station: 'food', map: 'india' },
  { id: 'gulabjamun', name: 'Gulab Jamun', jp: 'गुलाब जामुन', price: 14, prep: 3, kind: 'food', grip: [0.22, 0.5], day: 5, cost: 140, station: 'food', map: 'india' },
  { id: 'kulfi', name: 'Kulfi', jp: 'कुल्फ़ी', price: 12, prep: 3, kind: 'food', small: true, grip: [0.26, 0.6], day: 6, cost: 160, station: 'food', map: 'india' },
  { id: 'thali', name: 'Mini Thali', jp: 'मिनी थाली', price: 26, prep: 7, kind: 'food', grip: [0.34, 0.62], day: 7, cost: 300, station: 'food', map: 'india' },
];
export const itemMap = (id: string): MapId => MENU_BY_ID[id]?.map ?? 'japan';
export const BASE_MENU: Record<MapId, string[]> = { japan: ['matcha', 'strawberry'], india: ['chai', 'lassi'] };
export const DAY2_FREE: Record<MapId, string> = { japan: 'shortcake', india: 'samosa' };
export const MENU_BY_ID: Record<string, MenuItem> = Object.fromEntries(MENU.map(m => [m.id, m]));

export type AnimalKind = 'shiba' | 'bunny' | 'tanuki' | 'penguin' | 'cat' | 'bear' | 'fox' | 'frog' | 'hamster' | 'pixo' | 'elephant';
export interface Look { kind: AnimalKind; fur: number; fur2?: number; outfit: number; outfit2?: number; acc?: string[]; }
export const WALKIN_KINDS: AnimalKind[] = ['bear', 'fox', 'frog', 'hamster', 'cat', 'bunny', 'shiba', 'penguin'];
export const FUR: Record<AnimalKind, [number, number]> = {
  shiba: [0xe8a663, 0xfff3e2], bunny: [0xfdf7f2, 0xf6c9d0], tanuki: [0x9a7b62, 0x4a3b33], penguin: [0x3f4a5a, 0xfffaf3],
  cat: [0xf3d9a8, 0xfff6e8], bear: [0xb08060, 0xe8cfb0], fox: [0xf09a55, 0xfff3e2], frog: [0x9fd28a, 0xf3f7d8],
  hamster: [0xf2c79a, 0xfff6ea], pixo: [0x9b7fd1, 0xc9b8ee], elephant: [0xbdb8cc, 0xf3c6d3],
};
export const WALKIN_KINDS_IN: AnimalKind[] = ['elephant', 'bear', 'cat', 'bunny', 'shiba', 'hamster', 'fox', 'tanuki'];
export const OUTFITS_IN = [0xf2a65a, 0xe86a8a, 0x5fb3a0, 0xf3d36a, 0x8a7fd9, 0xf28c6a, 0x6aa8e0, 0xd96aa8];
export const ACC_IN = [[], ['kurta'], ['dupatta'], ['topi'], ['turban'], ['bindi', 'dupatta'], ['kurta', 'topi']];
export const OUTFITS = [0xbfd9f2, 0xf6c9d0, 0xbfe3d0, 0xfbe7a1, 0xd9c8f0, 0xffd6b8, 0xc8e6f0, 0xf2d0e6];

export interface Regular { id: string; name: string; jp: string; look: Look; favs: string[]; day: number; patience: number; party?: number; blurb: string; map?: MapId; look2?: Look; }
export const REGULARS: Regular[] = [
  { map: 'japan', id: 'mochi', name: 'Mochi', jp: 'もち', look: { kind: 'shiba', fur: 0xe8a663, outfit: 0x4d5e80, acc: ['tie', 'glasses'] }, favs: ['icedcoffee', 'matcha', 'onigiri'], day: 2, patience: 0.8, blurb: 'A sleepy shiba office worker who always runs late.' },
  { map: 'japan', id: 'usagi', name: 'Usagi-chan', jp: 'うさぎちゃん', look: { kind: 'bunny', fur: 0xfdf7f2, outfit: 0xbfd9f2, acc: ['sailor', 'beret'] }, favs: ['strawberry', 'shortcake', 'purin'], day: 3, patience: 1.4, blurb: 'A bunny student who studies at the window seat.' },
  { map: 'japan', id: 'tanuki', name: 'Grandma Tanuki', jp: 'たぬきおばあちゃん', look: { kind: 'tanuki', fur: 0x9a7b62, outfit: 0xc9b6e4, acc: ['shawl', 'glasses'] }, favs: ['cocoa', 'matcha', 'dango'], day: 5, patience: 1.8, blurb: 'Knits by the window. Always brings sweets for the staff.' },
  { map: 'japan', id: 'pengwin', name: 'Pen & Gwin', jp: 'ペンとグウィン', look: { kind: 'penguin', fur: 0x3f4a5a, outfit: 0xf6c9d0, acc: ['scarf'] }, favs: ['strawberry', 'ramune', 'pancake'], day: 6, patience: 1.2, party: 2, blurb: 'A penguin couple who always share one dessert.' },
  { map: 'india', id: 'bholu', name: 'Bholu', jp: 'भोलू', look: { kind: 'elephant', fur: 0xbdb8cc, outfit: 0xf2a65a, acc: ['topi', 'kurta'] }, favs: ['chai', 'samosa', 'jalebi'], day: 2, patience: 1.0, blurb: 'A gentle elephant postman who never misses his evening chai.' },
  { map: 'india', id: 'chikki', name: 'Chikki', jp: 'चिक्की', look: { kind: 'bunny', fur: 0xfdf7f2, outfit: 0xbfd9f2, acc: ['tie'] }, favs: ['lassi', 'kulfi', 'vadapav'], day: 3, patience: 1.3, blurb: 'A bunny schoolgirl who does her homework over mango lassi.' },
  { map: 'india', id: 'dadi', name: 'Dadi', jp: 'दादी', look: { kind: 'tanuki', fur: 0x9a7b62, outfit: 0xe58fb0, acc: ['dupatta', 'glasses', 'bindi'] }, favs: ['filtercoffee', 'gulabjamun', 'chai'], day: 5, patience: 1.8, blurb: 'Everyone\'s grandmother. Tells the best stories in the gali.' },
  { map: 'india', id: 'mithu', name: 'Mithu & Meena', jp: 'मिठू और मीना', look: { kind: 'cat', fur: 0xf3d9a8, outfit: 0x5fb3a0, acc: ['turban'] }, look2: { kind: 'cat', fur: 0xfff6e8, outfit: 0xe86a8a, acc: ['dupatta', 'bindi'] }, favs: ['nimbu', 'jalebi', 'kulfi'], day: 6, patience: 1.2, party: 2, blurb: 'Newlyweds who share one plate of jalebi every Sunday.' },
  { id: 'pixo', name: 'Pixo', jp: 'ピクソ', look: { kind: 'pixo', fur: 0x9b7fd1, outfit: 0xf08a3c, acc: ['beanie'] }, favs: ['parfait', 'taiyaki', 'ramune', 'melonpan'], day: 7, patience: 1.2, blurb: 'A fuzzy purple dreamer with an IDEAS notebook.' },
];

export const LETTERS: Record<string, string[]> = {
  bholu: [
    'Dear Cubby,\nI deliver letters all day, so it is nice to finally receive one! Oh wait, I am writing this. Anyway, your chai is the best in Gulabi Gali.\n— Bholu 🐘',
    'Dear Cubby,\nI got you a tulsi plant for the café. My amma says it brings good luck. Also, please save me one samosa tomorrow. Or two.\n— Bholu',
  ],
  chikki: [
    'Dear Cubby,\nI came first in the science fair! My project was about you (a robot who serves lassi). The judges loved it.\n— Chikki 🐰',
    'Dear Cubby,\nI made a cushion for the diwan with my nani. It has little mangoes on it. Please put it where the sun comes in.\n— Chikki',
  ],
  dadi: [
    'Beta Cubby,\nWhen I was young, this lane had a chai stall run by a man with a big moustache. Your chai tastes just like his. Do not tell anyone I cried a little.\n— Dadi 🧶',
    'Beta,\nI made you a marigold mala. Wear it on festival days, and on ordinary days too. Every day is special if you make it.\n— Dadi',
  ],
  mithu: [
    'Dear Cubby,\nWe met at this very corner, fighting over the last jalebi. Now we share every one. Thank you for the extra plate.\n— Mithu & Meena 🐱🐱',
    'Dear Cubby,\nFor Diwali we bought fairy lights for the whole lane, and some for your café too. Shine bright, little robot!\n— Mithu & Meena',
  ],
  mochi: [
    'Dear Cubby,\nThank you for my iced coffee this morning. I was late again, but you rolled over so fast! My boss says I look happier lately. I think it is the café.\n— Mochi 🐕',
    'Dear Cubby,\nI got promoted!! I told everyone at work about the little robot who never spills. Please accept this small plant for the café. It is very low maintenance, like me.\n— Mochi',
  ],
  usagi: [
    'Dear Cubby,\nI passed my maths test! I studied every day at the window seat with strawberry milk. You always know when I need a refill.\n— Usagi 🐰',
    'Dear Cubby,\nI drew you in my sketchbook (you are on the cover now). Here is a little cushion I sewed for the window seat. Neko already likes it.\n— Usagi-chan',
  ],
  tanuki: [
    'Dear Cubby,\nYour hands are so gentle, like my late husband\'s. He made the best cocoa in Hoshizora. Yours is a close second.\n— Grandma Tanuki 🧶',
    'Dear little Cubby,\nI knitted you a scarf. Mustard yellow, to match the sunsets. Wear it when the evenings get cold.\n— Grandma',
  ],
  pengwin: [
    'Dear Cubby,\nWe had our first date at this café one year ago. Thank you for bringing two spoons without asking.\n— Pen & Gwin 🐧🐧',
    'Dear Cubby,\nWe are getting married in the spring! Will you serve the cake? Please hold it gently (Gwin says very gently).\n— Pen & Gwin',
  ],
  pixo: [
    'Dear Cubby,\nIDEA #482: a café where robots serve sweets. Oh wait. It exists. And it is the best idea I never had!\n— Pixo ✏️',
    'Dear Cubby,\nIDEA #483: a paper lantern that glows when someone is happy. I made one for you. It has been glowing all day.\n— Pixo',
  ],
};

export interface DayInfo { title: string; jp: string; brief: string; spawn: number; weather?: 'rain' | 'petals'; tables: number; rush?: boolean; }
export const DAYS: DayInfo[] = [
  { title: 'Opening Day', jp: 'オープン', brief: 'Welcome to Nobi Café! Tap the ! to take your first order. Follow the green button for each step. Three happy guests earn a bonus.', spawn: 13, tables: 3 },
  { title: 'A Regular Appears', jp: '常連さん', brief: 'Shortcake is on the menu today! Cakes are fragile: squeeze gently.', spawn: 11.5, tables: 3 },
  { title: 'Aura Joins!', jp: 'アウラ参上', brief: 'Aura will clear the dirty tables for you now. Ready, set, roll!', spawn: 10.5, tables: 3 },
  { title: 'Kairo the Charm', jp: 'カイロ', brief: 'Kairo is clipped to your pocket! Serve quickly in a row to build a combo.', spawn: 10, tables: 3 },
  { title: 'Rainy Season', jp: '梅雨', brief: 'It is raining. Fewer customers, but warm drinks bring extra tips ☔', spawn: 12, weather: 'rain', tables: 3 },
  { title: 'VibeBot\'s First Shift', jp: 'バイブボット', brief: 'VibeBot is the new barista: drinks are made faster, and he plays the music!', spawn: 9, tables: 3 },
  { title: 'Hanami Festival', jp: '花見祭り', brief: 'The sakura are in full bloom and the whole town is coming. Busy day!', spawn: 7.5, weather: 'petals', tables: 3, rush: true },
];
export const DAYS_IN: DayInfo[] = [
  { title: 'Grand Opening', jp: 'उद्घाटन', brief: 'Welcome to Gulabi Gali! Tap the ! to take your first order. Follow the green button for each step. Three happy guests earn a bonus.', spawn: 13, tables: 3 },
  { title: 'Chai Pe Charcha', jp: 'चाय पे चर्चा', brief: 'Hot samosas are on the menu today! Bholu the postman might stop by.', spawn: 11.5, tables: 3 },
  { title: 'Aura Joins!', jp: 'आउरा आई', brief: 'Aura will clear the dirty tables for you now. Chalo, let\'s roll!', spawn: 10.5, tables: 3 },
  { title: 'Kairo the Charm', jp: 'काइरो', brief: 'Kairo is clipped to your pocket! Serve quickly in a row to build a combo.', spawn: 10, tables: 3 },
  { title: 'Monsoon Masti', jp: 'बारिश', brief: 'The monsoon is here! Fewer guests, but hot chai brings extra tips ☔', spawn: 12, weather: 'rain', tables: 3 },
  { title: 'VibeBot\'s First Shift', jp: 'वाइबबॉट', brief: 'VibeBot is the new chai-wala: drinks are made faster, and he plays the music!', spawn: 9, tables: 3 },
  { title: 'Diwali Night', jp: 'दिवाली', brief: 'Diyas, rangoli and sweets: the whole gali is celebrating. Busy day!', spawn: 7.5, weather: 'petals', tables: 3, rush: true },
];
export function dayInfo(d: number, map: MapId = 'japan'): DayInfo {
  const list = map === 'india' ? DAYS_IN : DAYS;
  if (d <= list.length) return list[d - 1];
  if (map === 'india') { const w = (['rain', 'petals', undefined, undefined] as const)[d % 4]; return { title: `Gulabi Gali Day ${d}`, jp: 'गुलाबी गली', brief: 'Another cozy day of chai and chatter.', spawn: Math.max(7, 9.5 - d * 0.08), weather: w, tables: 3, rush: d % 3 === 0 }; }
  const w = (['rain', 'petals', undefined, undefined] as const)[d % 4];
  return { title: `Spring Day ${d}`, jp: '春の日', brief: 'Another cozy day at Nobi Café.', spawn: Math.max(7, 9.5 - d * 0.08), weather: w, tables: 3, rush: d % 3 === 0 };
}

export interface ShopItem { id: string; cat: 'upgrade' | 'decor' | 'style'; name: string; jp: string; cost: number; desc: string; day?: number; cozy?: number; }
export const SHOP: ShopItem[] = [
  { id: 'table4', cat: 'upgrade', name: 'Fourth Table', jp: 'テーブル', cost: 180, desc: 'Seat more customers at once.' },
  { id: 'window', cat: 'upgrade', name: 'Window Seat', jp: '窓際席', cost: 260, desc: 'A cozy window seat. Customers love it.', day: 3 },
  { id: 'wheels', cat: 'upgrade', name: 'Zippy Wheels', jp: 'タイヤ', cost: 160, desc: 'Cubby rolls 25% faster.' },
  { id: 'pocket', cat: 'upgrade', name: 'Bigger Pocket', jp: 'ポケット', cost: 140, desc: 'Pocket holds 4 small treats instead of 2.' },
  { id: 'assist', cat: 'upgrade', name: 'Grip Assist', jp: 'グリップ', cost: 120, desc: 'Wider "just right" squeeze zone.' },
  { id: 'kitchen', cat: 'upgrade', name: 'Panda\'s Big Oven', jp: 'オーブン', cost: 220, desc: 'Food is prepared 30% faster.', day: 3 },
  { id: 'cushions', cat: 'upgrade', name: 'Fluffy Cushions', jp: 'クッション', cost: 150, desc: 'Customers wait 25% longer happily.' },
  { id: 'plants', cat: 'decor', name: 'Potted Plants', jp: '観葉植物', cost: 60, desc: 'A little green. +cozy', cozy: 1 },
  { id: 'garland', cat: 'decor', name: 'Sakura Garland', jp: '桜ガーランド', cost: 90, desc: 'Paper sakura along the walls. +cozy', cozy: 1 },
  { id: 'lanterns', cat: 'decor', name: 'Paper Lanterns', jp: '提灯', cost: 120, desc: 'Warm glow at dusk. +cozy', cozy: 2 },
  { id: 'rug', cat: 'decor', name: 'Pastel Rug', jp: 'ラグ', cost: 80, desc: 'Soft under-paw. +cozy', cozy: 1 },
  { id: 'plushies', cat: 'decor', name: 'Plushie Shelf', jp: 'ぬいぐるみ', cost: 140, desc: 'Tiny Nobi plushies on a shelf. +cozy', cozy: 2 },
  { id: 'record', cat: 'decor', name: 'Record Player', jp: 'レコード', cost: 160, desc: 'Lofi on vinyl. +cozy', cozy: 2 },
  { id: 'fairy', cat: 'decor', name: 'Fairy Lights', jp: 'ライト', cost: 110, desc: 'Twinkly string lights. +cozy', cozy: 1 },
  { id: 'apron', cat: 'style', name: 'Sakura Apron', jp: 'エプロン', cost: 70, desc: 'A pink apron for Cubby.' },
  { id: 'beret', cat: 'style', name: 'Café Beret', jp: 'ベレー帽', cost: 80, desc: 'Very artistic.' },
  { id: 'scarf', cat: 'style', name: 'Mustard Scarf', jp: 'マフラー', cost: 90, desc: 'Knitted with love.' },
  { id: 'flowers', cat: 'style', name: 'Flower Crown', jp: '花冠', cost: 110, desc: 'Sakura blossoms between the ears.' },
  { id: 'bow', cat: 'style', name: 'Ribbon Bow', jp: 'リボン', cost: 60, desc: 'A red ribbon on one ear.' },
  { id: 'mala', cat: 'style', name: 'Marigold Mala', jp: 'गेंदे की माला', cost: 90, desc: 'A bright marigold garland for Cubby.' },
];
export const GIFTS: Record<string, string> = { mochi: 'plants', usagi: 'cushions', tanuki: 'scarf', pengwin: 'fairy', pixo: 'lanterns', bholu: 'plants', chikki: 'cushions', dadi: 'mala', mithu: 'fairy' };
