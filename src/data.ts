import { Product, Review, Order } from './types';

export const products: Product[] = [
  {
    id: 'sculpted-wool-blazer',
    title: 'SCULPTED WOOL BLAZER',
    price: 1250,
    category: 'Outerwear',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBfBH5h4vRNCAVt7ZoBnuz-uX5O5xhHPb8ud2ixT8K8BaWrGOhEYwRPjfCNiKQMHIQTkw5G-0fT3kQR145Llma6vPZlpdoWsETHzD2Yo7bNO6slTNKpRRRy4H5F04JIjwPNZE2Do1BfS5i2rHbyAmAyKYwoTZ2Uc15dzFtRw8wMXsfdvjnHd_yCSxKcR9ZyZasgXA-3zXFqb6n8MK4bBwX_uMXyd4FjKKBCmHPC4IhdIc8xlD3ta7IwD-9G261_Mizk5N82sAUMcK4',
    description: 'An architectural masterpiece in tailoring. Crafted from 100% sustainably sourced Italian virgin wool, this blazer features exaggerated peak lapels and a signature hourglass silhouette.',
    stock: 84,
    rating: 4.8,
    reviewsCount: 42,
    colors: ['#000000', '#C19A6B', '#D1D0CE'], // Noir, Camel, Light Grey
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    details: [
      '100% Virgin Wool Body',
      '100% Silk Lining',
      'Internal shoulder padding for structure',
      'Dry clean only',
      'Made in Italy'
    ]
  },
  {
    id: 'lumiere-satin-slip',
    title: 'LUMIÈRE SATIN SLIP',
    price: 290,
    category: 'Dresses',
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=800',
    description: 'Cut on the bias for a beautiful fluid drape, this signature satin slip dress features delicate adjustable straps and a flattering cowl neckline, rendering it a minimalist staple.',
    stock: 24,
    rating: 4.6,
    reviewsCount: 18,
    colors: ['#000000', '#D1D0CE'],
    sizes: ['XS', 'S', 'M', 'L'],
    details: ['100% Sustainable Satin Silk', 'Adjustable spaghetti straps', 'Bias cut for optimal drape', 'Hand wash cold', 'Made in France']
  },
  {
    id: 'pleated-trouser',
    title: 'PLEATED TROUSER',
    price: 340,
    category: 'Pants',
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=800',
    description: 'High-waisted with clean double pleats, this refined trousers features a relaxed straight-leg drape. Perfect to bridge casual charm and boardroom utility.',
    stock: 15,
    rating: 4.5,
    reviewsCount: 12,
    colors: ['#3A3B3C', '#E5E4E2'],
    sizes: ['S', 'M', 'L', 'XL'],
    details: ['80% Virgin Wool, 20% Silk', 'Double pleats at front', 'Straight-leg structure', 'Dry clean', 'Made in Italy']
  },
  {
    id: 'silk-organza-top',
    title: 'SILK ORGANZA TOP',
    price: 220,
    category: 'Tops',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800',
    description: 'Sheer luxury, this silk organza top introduces elevated architectural volume with balloon sleeves and a high, tied-back collar.',
    stock: 8,
    rating: 4.4,
    reviewsCount: 9,
    colors: ['#FFFFFF', '#000000'],
    sizes: ['XS', 'S', 'M'],
    details: ['100% Mulberry Silk Organza', 'High halter collar with ribbon bow', 'Semi-sheer finish', 'Dry clean only', 'Made in France']
  },
  {
    id: 'cashmere-cardigan',
    title: 'CASHMERE CARDIGAN',
    price: 580,
    category: 'Tops',
    image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&q=80&w=800',
    description: 'Exquisitely soft cashmere knit cardigan in structured ribbing, finished with hand-carved horn buttons and oversized cuffs for relaxed modern sophistication.',
    stock: 19,
    rating: 4.9,
    reviewsCount: 31,
    colors: ['#F5F5DC', '#303030'],
    sizes: ['S', 'M', 'L'],
    details: ['100% Inner Mongolian Cashmere', 'Horn button closure', 'Ribbed collar and cuffs', 'Hand wash default', 'Imported']
  },
  {
    id: 'minimalist-tote',
    title: 'MINIMALIST TOTE',
    price: 420,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1584917033904-491bb743f01b?auto=format&fit=crop&q=80&w=800',
    description: 'Crafted from textured full-grain calf leather, this essential tote has a structural build with a spacious interior and magnetic leather closure.',
    stock: 12,
    rating: 4.7,
    reviewsCount: 22,
    colors: ['#000000', '#8B5A2B'],
    sizes: ['One Size'],
    details: ['100% Genuine Full-Grain Calf Leather', 'Gold-plated hardware accents', 'Interior zipped pouch', 'Custom dustbag included', 'Made in Italy']
  },
  {
    id: 'archival-boot',
    title: 'ARCHIVAL BOOT',
    price: 980,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=800',
    description: 'A striking statement in luxury footwear. These archival ankle boots are styled with a sleek pointed toe, dynamic block heel, and premium polished leather finish.',
    stock: 5,
    rating: 4.9,
    reviewsCount: 15,
    colors: ['#000000', '#002366'],
    sizes: ['37', '38', '39', '40'],
    details: ['100% Patent Calfskin leather', 'Lining: 100% goatskin', 'Hand-stitched leather sole', 'Heel height: 80mm', 'Made in France']
  },
  {
    id: 'linen-shirt-dress',
    title: 'LINEN SHIRT DRESS',
    price: 310,
    category: 'Dresses',
    image: 'https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?auto=format&fit=crop&q=80&w=800',
    description: 'Constructed from lightweight, breathable biological linen with an elegant asymmetrical hem and self-tie wrap belt for effortless styling.',
    stock: 16,
    rating: 4.3,
    reviewsCount: 14,
    colors: ['#B22222', '#FFFFFF'], // Burgundy, White
    sizes: ['XS', 'S', 'M', 'L'],
    details: ['100% Organic certified Belgian linen', 'Side pockets', 'Asymmetrical utility hem', 'Machine wash cold', 'Made in Belgium']
  },
  {
    id: 'monochrome-silk-dress',
    title: 'MONOCHROME SILK DRESS',
    price: 280,
    category: 'Dresses',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDy-28KQ1e-gpodR2CcAnOPTpK14cewKmD5XEpQrxXMDorI3A-x4VFSb5Dg5fZxFRQXeaJRiYcp_FlOMl1RvWNKgf4xinY9fgAR0I8JoHVjmGeVC-fFK0HXdpdSYeBwRPDgaMUCe3oZWyZqc_1JzJU9YxpgJ2nLprosGwsYDZUp7Af7PWfHS97X-c3qKkus0HjE10OrhrIpv6mt7M2O1LaCv9JzyxzGPL0JQ4DaJz2hLHsRbCxWe7jNMVmKRH_l56JpdSPKOn0Q9cA',
    description: 'A studio signature. This gorgeous black silk slip dress draped elegantly presents a clean line and exquisite fluid motion for the modern workspace.',
    stock: 22,
    rating: 4.8,
    reviewsCount: 35,
    colors: ['#000000'],
    sizes: ['XS', 'S', 'M', 'L'],
    details: ['100% Pure Mulberry Silk', 'Cowl neckline', 'Tonal fluid back drape', 'Dry clean only', 'Made in France']
  },
  {
    id: 'structural-leather-boot',
    title: 'STRUCTURAL LEATHER BOOT',
    price: 320,
    category: 'Accessories',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDn_NWrjqlQ2QggjtDRcpQPLIVSaotSDtCevyVIpOvYcEnvAhuLITvEFFp5suyZb_qv60g8baFyahD7GMXeLOk9rRHedikNnxHZfzM7HzDI1RN7ILGTcI84alxUl4663T_r5lQUcKbx0ywoDO_86DbOPlk4bt_AnWiTpkmVFNVpTlapS1Wbl3udjpGhmNDDaws1lEvb347j5HDgI13S8i717qsBryAhI2RTEV1lZthpBbxM783wZDNz4Dz80Lccju4Xc4Wf49e612s',
    description: 'Minimalist leather boots in polished deep noir, positioned on low structural profiles with quick zip-closuring on the inner heel.',
    stock: 14,
    rating: 4.7,
    reviewsCount: 19,
    colors: ['#000000'],
    sizes: ['37', '38', '39', '40', '41'],
    details: ['100% Full grain Nappa leather', 'Vibram outsole support', 'Inner brass YKK zip closure', 'Weather-resistant finish', 'Made in Italy']
  },
  {
    id: 'cashmere-seamless-knit',
    title: 'CASHMERE SEAMLESS KNIT',
    price: 195,
    category: 'Tops',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBaJw3yvdzmOESAlCnu6t1AirCCwMst6bdyrigCi7Qskgqz1QPayrjEfAvZMcJt1prb_V1og5150hia6UO7eYRVwlgou2XOV6zytsWW1kn2ZI2AE5DyJxc7r4tTIzWLGUb349uNTpZ6AC12OrWlpsR-JJlsZN_9hRKwzbO5cSTZgTvCgLUMIlvEHCq_FtOphsUzlxcDlp8tMCKcqse5NYRixTNf6tynReMEBbuVGNcZzf0vWbQm3z48c3HWyaTGqQdXG4BxZCFGrRQ',
    description: 'Ivory white seamless sweater drape. Tailored on state-of-the-art circular looms to eliminate heavy seam lines for dynamic comfort.',
    stock: 18,
    rating: 4.8,
    reviewsCount: 26,
    colors: ['#FFFFFF', '#E1D9D1'],
    sizes: ['S', 'M', 'L'],
    details: ['90% Silk Cashmere blend, 10% Nylon', '3D circular seamless construction', 'Ribbed crewneck collar', 'Handwash flat', 'Imports']
  },
  {
    id: 'wide-leg-wool-trouser',
    title: 'WIDE-LEG WOOL TROUSER',
    price: 650,
    category: 'Pants',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCVtDy6op-XVH9SK_lGQNwSx3Z5Pt8uoS2gtDN1mRkRB-rCCfK-grbbVwMp39OQ0w0q5hfi0JreeUbmmTlwVkRNneA_hqm2_yygwjLxgFwf2sd8cabZ9TWbGZ14G-QbMoJBVruSGAqM1qsIjXQ9arYimJGeKK06TOtki7msbHsf4PZK-vokljw35Cpk4adpz3S6IqifRLinAYkkRXwORpKnHg418nWj65bpzb2vhlL9mO7wkDhDGRrBhP6b6MPW7JlV49QaCK0JnNk',
    description: 'Matching charcoal wool trouser tailored with generous flow and structural side crease lines for a powerful display.',
    stock: 20,
    rating: 4.6,
    reviewsCount: 16,
    colors: ['#303030'],
    sizes: ['XS', 'S', 'M', 'L'],
    details: ['100% Wool Crepe', 'Mid rise, floor-sweeping length', 'Dynamic front pockets', 'Made in Italy']
  },
  {
    id: 'silk-satin-camisole',
    title: 'SILK SATIN CAMISOLE',
    price: 290,
    category: 'Tops',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBZCsuaM4thGsGymTPFdl1go1IOSAe60yP4IM9EFkHRLArt6N9OcsoNmyyFYYU4HxttbhZQfPMkutS5ZXrvDBXFBlw6ln2I9nBpMEyU2BeFMMbef3Dse1vpIGbv6xOl8mkLF0XPPILlSAs2VP5tumDA0VDXQa0VwAhsRzyOZoLqRiV5DTH2huyKiEOzINW9cH9potHkKLhQImo63Vn9iO8d3L2rNog5deJ9HE8Pn4C-vU2ifkT37kBSgc5sydBv-Oo8C0k_5LMOEAA',
    description: 'Clean, light silk chemise featuring a elegant deep cowl back scoop. Beautiful layered or worn sole.',
    stock: 11,
    rating: 4.5,
    reviewsCount: 10,
    colors: ['#000000', '#F3F4F5'],
    sizes: ['S', 'M', 'L'],
    details: ['100% Georgette Silk', 'V-neck border lining', 'Delicate straps', 'Made in France']
  },
  {
    id: 'architectural-heel',
    title: 'ARCHITECTURAL HEEL',
    price: 780,
    category: 'Accessories',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBvIb6bur5xjpi4yfmNP4Ug7HSdpyb3QCYox2sbjLv5HHRbJgVCl_8VYNMql_xdPUrk1N0JvC_hO5x6ierI2X2LlfCtNn7ZV18O2ESGHf3Bg0jtCANbCxhi7IA7evfzjiVNU6mIwroNVttFX-s1x3y568z1hwmARttdSzjNeci74PagFuYrsjOiFVG6rGZg2CVxCPRtop4PeCNEFZzgJ9SNbdf9t1TOIsmQL_WKJfDH4yf-Rt-sePc_MsFYtdaooRDpmAo2Te7iGlI',
    description: 'Glossy dark polished leather pointed pump with an asymmetrical architectural high-key heel block.',
    stock: 6,
    rating: 4.8,
    reviewsCount: 14,
    colors: ['#000000'],
    sizes: ['37', '38', '39', '40'],
    details: ['Genuine calf leather high-gloss outer', '85mm block steel reinforcement', 'Anti-slip base pad', 'Made in France']
  },
  {
    id: 'sculptural-wool-overcoat',
    title: 'Sculptural Wool Overcoat',
    price: 1250,
    category: 'Outerwear',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBN1k_r8PIJJutNsaV_ajkXQgz1NX9Vroy-dq84UII4T5OPxV3T92lhZljv5N0ExcseL_ChxhP1G7aekU83aiZns_zsfTJPwjJFrjXrv77XdlPMBEkC-XjHAg7vWfKNq1i68cTdFjDaDhb_5o6xgGrKASW0SIvJmtGwdd5eeIBVcKcuI1NPl_WDaC6lgkTeUwa_7jdpd_PSBrfHbbITfNpbWOa3W9t8quHBbgKAY7IJncNCBvm3-dtLF9ZYGbC3i7X6I7FSoNCkLn8',
    description: 'A beautiful masterpiece tailored for the winter seasons. Double breasted silhouette styled cleanly with ambient structural folds.',
    stock: 12,
    rating: 4.9,
    reviewsCount: 22,
    colors: ['#0D0D0D'],
    sizes: ['XS', 'S', 'M', 'L'],
    details: ['100% Double-ply heavy wool', 'Silk blend internal lining', 'Tonal horn button trims', 'Made in France']
  },
  {
    id: 'silk-wide-leg-trousers',
    title: 'Silk Wide-Leg Trousers',
    price: 890,
    category: 'Pants',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDDMNe8W1K6JMD7G2YtnqKbHZU3Vdnk_9hZV03hM04BgiYUnNcS5989NQS4CMF4S1xL4txEbAeNPMpuW0OzsNPQ1YT1FsJ7XPpBqHEkESYQ_coqrV5qxzSX_bchEUeQo8AtsiPpVPl3-KWpejaEMSXelDUjHnDGHUPX10lYcobsOr8k4ApNsFpEB02V5gcEh5RTWEFXvzbIfwj92g9wskvD1DDWrqajQXjlP3R4KxJTzK929uvItTVt7M1iQy6lWpgt8mWKJ-5isUk',
    description: 'Flowing wide leg trouser in brilliant premium certified ivory silk, offering unparalleled motion sheen.',
    stock: 14,
    rating: 4.7,
    reviewsCount: 15,
    colors: ['#FFFFFF'],
    sizes: ['S', 'M', 'L'],
    details: ['100% Satin charmeuse silk', 'High waist wide pleated front', 'Hidden zipper side pocket', 'Dry clean only', 'Made in Italy']
  },
  {
    id: 'traverse-tote',
    title: 'TRAVERSE TOTE',
    price: 820,
    category: 'Accessories',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCaksWa9ipEcAjqpY_tUWIgKMGsB5y0qYZ8xgLcTh3DVYtZegwry3ZoaCC-IeEf-uoDf9MT6gNCzs0eePVE3ipgMQXqSXTVydO_92jA8tWM3QolJdnVvzMP4-Yp1rxHT0JqBM9YrAczrEgxIJVxVEhqd-IZdIcDZh8ck8KSCAG6UvX0mYLDQnMOGfiNkMUSsZqKbDogjfwtvVa-q6Fu9xZ5ARSBsAT9uZn48DKRKr44GizVJOwGuw3812gvCKVxcUHnvHpG5E1EkQc',
    description: 'Saddle Tan calf leather handbag of supreme rigidity, designed for structural geometry and elite presentation.',
    stock: 5,
    rating: 4.9,
    reviewsCount: 18,
    colors: ['#C48B47'],
    sizes: ['One Size'],
    details: ['Saddle tanned full-grain French calfskin', 'Hard top structural handle', 'Brass lock clamp', 'Made in France']
  },
  {
    id: 'elara-pump',
    title: 'ELARA PUMP',
    price: 350,
    category: 'Accessories',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBVncL3dPF7J3Qx09vL5Wa00gtZtFD5AwKpM2LvOHjI0npTthdcAE4_Fczdi4-oh5DsSdL8oBUwk6tYR-ld9qiXrzQ8kV4FuMMm1ua8X1SmA0bW4NpaN6YfEHcPfVq0aBDfcVLSwfktDKX2RGMNRHTdmy4juJyzVclv_GK9idQ8SUPBS4rCeAE2bWuu_o_gjIw3swpeMgBTgn7eDS-0wOb7lZAKTTpZgCeLqxyCrmaiP-btusR4gp3z2JE6zY-wSZPLq9UfgEm77sE',
    description: 'Uncompromising onyx black leather stiletto point pumps. Essential architectural footwear for corporate minimalism.',
    stock: 6,
    rating: 4.6,
    reviewsCount: 11,
    colors: ['#000000'],
    sizes: ['37', '38', '39', '40'],
    details: ['Handmade box lining calf construction', '100mm reinforced stiletto stem', 'Eco-certified tanning standards', 'Made in France']
  },
  {
    id: 'oracle-knit',
    title: 'ORACLE KNIT',
    price: 210,
    category: 'Tops',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDEN47l7yt80gWzCJjz9m9QUZ1I9VA3KbYEGqvXHMRyJDrjHAxvcioSq1PNd3S7LB8zNpQNDM5vp-F0N9d8o5kPLowX0QnIQb1QFsj0vCNIb-hTuSfrAEm7uwQyx7_Izs7efFIl5kwB3-zRvjF4JRe5K-q6ybUUzWS8BLzUWpSRm6Bkss4CRutpIGUzjL9ioPe71X6ovtCkfs90SM_-meiVI6GbuDHR3P_cY-z8NnwSvGreAPF8AtRuYxYOtlDhJ3jB0sdxImKAniI',
    description: 'Ivory cloud cashmere crewneck with textured vertical drop drapes.',
    stock: 9,
    rating: 4.8,
    reviewsCount: 17,
    colors: ['#FFFFFF'],
    sizes: ['XS', 'S', 'M', 'L'],
    details: ['100% Pure cashmere', 'Relaxed boyfriend cut sizing', 'Handwashed dry', 'Made in Nepal']
  },
  {
    id: 'fluid-silk-gown',
    title: 'FLUID SILK GOWN',
    price: 1200,
    category: 'Dresses',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA0W3k7ocZlwbkAt1ETxaRatDtiTom61jnQqDxTYBAHq9WayebonYIH1PYzbWWOaVSaGQCfBo_-IP_SnqVSMBvTyuva_NOHu3al9-Sm_6zhg1M-cHdpZqabYiYzddCshRJmBDfW0F1n8_G9KawRvgmIix8eq3FMwq_8atj6UWIZuo-POB0ro00Pe3IZABeqLK5yMrDVu66E6CbzoDYbZ_z-LVyJ-s2ImUMNmCLzvteOefFKIB3jEHM6Fpj-EEcI95fktzq2tKdJcUY',
    description: 'High-end summer gown in ultra-fluid dynamic color silk drapes.',
    stock: 4,
    rating: 4.9,
    colors: ['#E68B5D'],
    sizes: ['XS', 'S', 'M'],
    details: ['100% Charmeuse pure silk body', 'High neck open tie back', 'Double-ply hem folds', 'Made in France']
  },
  {
    id: 'essential-chain',
    title: 'ESSENTIAL CHAIN',
    price: 450,
    category: 'Accessories',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAY6r-RbEaMiKLz_nLxgZLbR3e1oYKIQOQdcPgY3opaQq4fnUlI7EF32NLY7z4lEwobQH3tFxPjhoH9zl_k38o8TrlUY9BKFhKYeOG0RUu0P2I5WjfQLuMYS6kaA8WrkoRhKt34TUGFDNQwJtcGKCnccrhWIADhW2dOJ0KuNdOAROpklwx5xmDpGql0q4adDBnZEqqzXlmEDRyVPdQmtU58oaLTg07C0X_ngreiojrJQsyVbev2hkaZR18QWZtO_nqmWuNV4nVNzKg',
    description: 'A heavy gold structural link chain collar to frame matching tailoring with uncompromised posture.',
    stock: 15,
    rating: 4.7,
    colors: ['#D4AF37'],
    sizes: ['One Size'],
    details: ['24k Triple gold plated heavy steel core', 'Dynamic custom buckle click lock', 'Width: 12mm', 'Non-allergenic certified coating']
  }
];

export const initialReviews: Review[] = [
  {
    id: 1,
    author: 'SARAH M.',
    rating: 5,
    content: '"The tailoring is absolute perfection. It\'s difficult to find a blazer that fits this well off-the-rack. Truly an investment piece."',
    date: 'OCTOBER 12, 2023',
    verified: true
  },
  {
    id: 2,
    author: 'ELENA R.',
    rating: 4,
    content: '"Stunning silhouette. The wool is heavy but breathable. I receive compliments every time I wear it to meetings."',
    date: 'SEPTEMBER 28, 2023',
    verified: true
  },
  {
    id: 3,
    author: 'MARCUS D.',
    rating: 5,
    content: '"The shoulder line is everything. Dramatic yet wearable. Lumière has outdone themselves with this collection."',
    date: 'AUGUST 15, 2023',
    verified: true
  }
];

export const initialOrders: Order[] = [
  {
    id: 'LM-98234',
    date: 'October 14, 2023',
    status: 'In Transit',
    total: 1240.00,
    trackingNumber: 'LM-TRACK-98234-FR',
    estimatedDelivery: 'Tuesday, Oct 24',
    items: [
      {
        product: products[4], // Silk Drape Blouse
        quantity: 1,
        color: 'Ivory',
        size: 'M'
      },
      {
        product: products[2], // Pleated Trouser
        quantity: 1,
        color: 'Midnight Black',
        size: 'L'
      }
    ]
  },
  {
    id: 'LM-97102',
    date: 'September 28, 2023',
    status: 'Delivered',
    total: 890.00,
    trackingNumber: 'LM-TRACK-97102-IT',
    items: [
      {
        product: products[5], // Minimalist Tote
        quantity: 1,
        color: 'Onyx Black',
        size: 'One Size'
      }
    ]
  },
  {
    id: 'LM-96554',
    date: 'August 12, 2023',
    status: 'Cancelled',
    total: 320.00,
    items: [
      {
        product: products[9], // Structural Leather Boot
        quantity: 1,
        color: 'Obsidian Black',
        size: '39'
      }
    ]
  }
];
