export type ProductVariant = 'hero' | 'warm' | 'dim'

export type ProductCategory =
  | 'Name Badges'
  | 'Gifting'
  | 'Events'
  | 'Pins'
  | 'Stage'
  | 'Weddings'
  | 'Display'
  | 'Other Products'

export type Product = {
  id: string
  title: string
  label: string
  variant: ProductVariant
  price: string
  priceLabel: string
  description: string
  category: ProductCategory
  images: string[]
}

export const PRODUCTS: readonly Product[] = [
  {
    id: 'customized-badges',
    title: 'Customized Badges',
    label: 'Badges',
    variant: 'warm',
    price: '₹1,800',
    priceLabel: 'From ₹1,800/unit',
    description: 'Premium LED glowing invitation badge with luxury printed artwork.',
    category: 'Weddings',
    images: ["https://res.cloudinary.com/dtcriioxb/image/upload/v1779789166/Screenshot_from_2026-05-26_15-20-18_iq0vv8.png",
            "https://res.cloudinary.com/dtcriioxb/image/upload/v1779789165/Screenshot_from_2026-05-26_15-21-34_oq0c5q.png",
            "https://res.cloudinary.com/dtcriioxb/image/upload/v1779789165/Screenshot_from_2026-05-26_15-20-31_bto7u9.png",
            "https://res.cloudinary.com/dtcriioxb/image/upload/v1779789165/Screenshot_from_2026-05-26_15-21-04_qmqjol.png",
            "https://res.cloudinary.com/dtcriioxb/image/upload/v1779789165/Screenshot_from_2026-05-26_15-21-56_jbcgvk.png",
            "https://res.cloudinary.com/dtcriioxb/image/upload/v1779789165/Screenshot_from_2026-05-26_15-21-50_dbt2hk.png",
            "https://res.cloudinary.com/dtcriioxb/image/upload/v1779789165/Screenshot_from_2026-05-26_15-21-42_bv1gvg.png",
    ],
  },
  {
    id: 'Fridge Magnet',
    title: 'Fridge Magnet',
    label: 'MAGNETS',
    variant: 'hero',
    price: '₹1,250',
    priceLabel: 'From ₹1,250/unit',
    description: 'Custom round badges for patriotic events, campaigns and promotions.',
    category: 'Events',
    images: [
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779792043/Screenshot_from_2026-05-26_16-09-16_b3aino.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779792043/Screenshot_from_2026-05-26_16-09-07_xksgut.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779792043/Screenshot_from_2026-05-26_16-08-51_e8p4fj.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779792042/Screenshot_from_2026-05-26_16-08-44_vc7qdw.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779792042/Screenshot_from_2026-05-26_16-08-38_pya4xt.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779792043/Screenshot_from_2026-05-26_16-08-32_hzrch3.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779792043/Screenshot_from_2026-05-26_16-08-23_snfjnc.png",
    ],
  },
  {
    id: 'Dome Mobile Stickers',
    title: 'Dome Mobile Stickers',
    label: 'STICKERS',
    variant: 'dim',
    price: '₹950',
    priceLabel: 'From ₹950/unit',
    description: 'Bold, high-luminance badges crafted for stage and venue.',
    category: 'Events',
    images: [
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779793651/Screenshot_from_2026-05-26_16-36-52_msmii5.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779793652/Screenshot_from_2026-05-26_16-36-35_zjpyrd.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779793650/Screenshot_from_2026-05-26_16-36-47_u7itip.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779793651/Screenshot_from_2026-05-26_16-36-59_jt5se8.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779793652/Screenshot_from_2026-05-26_16-36-41_obrnv6.png",
    ],
  },
  {
    id: 'LED Badges',
    title: 'LED Badges',
    label: 'PIN',
    variant: 'warm',
    price: '₹650',
    priceLabel: 'From ₹650/unit',
    description: 'Compact lapel pins with always-on micro LEDs.',
    category: 'Pins',
    images: [
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779794036/Screenshot_from_2026-05-26_16-43-28_mfjnxr.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779794037/Screenshot_from_2026-05-26_16-43-16_pqi7qb.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779794037/Screenshot_from_2026-05-26_16-43-21_narnpk.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779794038/Screenshot_from_2026-05-26_16-43-00_zx3kkj.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779794038/Screenshot_from_2026-05-26_16-43-34_lzj9ms.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779794040/Screenshot_from_2026-05-26_16-43-10_ilytml.png"
    ],
  },
  {
    id: 'LED ID Card',
    title: 'LED ID Card/Clip Badge',
    label: 'ID CARD',
    variant: 'warm',
    price: '₹0',
    priceLabel: '',
    description: 'Custom illuminated ID card options coming soon.',
    category: 'Name Badges',
    images: [
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779884537/Screenshot_from_2026-05-27_17-51-18_m7uese.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779883915/Screenshot_from_2026-05-27_17-41-17_hjrsz9.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779883915/Screenshot_from_2026-05-27_17-41-12_y1iqay.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779883915/Screenshot_from_2026-05-27_17-41-06_xunfnc.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779883916/Screenshot_from_2026-05-27_17-40-53_d9upyv.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779883918/Screenshot_from_2026-05-27_17-41-01_ynj8bg.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779965366/Screenshot_from_2026-05-28_16-19-07_s8v4og.png",
    ],
  },
  {
    id: 'Political Party Flag',
    title: 'Political Party Flag',
    label: 'Flag',
    variant: 'hero',
    price: '₹1,450',
    priceLabel: 'From ₹1,450/unit',
    description: 'Floating pendant style designed for keynote speakers.',
    category: 'Stage',
    images: [
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779794387/Screenshot_from_2026-05-26_16-48-47_z43ylu.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779794387/Screenshot_from_2026-05-26_16-48-41_k9jevs.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779794387/Screenshot_from_2026-05-26_16-48-52_abowg3.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779794388/Screenshot_from_2026-05-26_16-48-35_b0ivr3.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779794388/Screenshot_from_2026-05-26_16-48-16_o7kpoh.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779794388/Screenshot_from_2026-05-26_16-48-21_bvonb5.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779794389/Screenshot_from_2026-05-26_16-48-59_ua66pp.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779794389/Screenshot_from_2026-05-26_16-48-29_ypxqrk.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779794390/Screenshot_from_2026-05-26_16-48-05_jah5in.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779794391/Screenshot_from_2026-05-26_16-48-10_zp8ovk.png"
    ],
  },
  {
    id: 'Political Patkas/Scarfs',
    title: 'Political Patkas/Scarfs',
    label: 'Scarfs',
    variant: 'dim',
    price: '₹1,800',
    priceLabel: 'From ₹1,800/unit',
    description: 'Hand-finished emblems with warm gold halo lighting.',
    category: 'Weddings',
    images: [
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779794654/Screenshot_from_2026-05-26_16-53-47_k9soqd.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779794655/Screenshot_from_2026-05-26_16-53-53_haxtax.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779794655/Screenshot_from_2026-05-26_16-53-42_uu94tv.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779794656/Screenshot_from_2026-05-26_16-53-30_q92vvn.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779794656/Screenshot_from_2026-05-26_16-53-25_baxrxf.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779794656/Screenshot_from_2026-05-26_16-53-36_dpoigr.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779794658/Screenshot_from_2026-05-26_16-53-20_fpynej.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779794658/Screenshot_from_2026-05-26_16-53-15_lnzbn7.png",
    ],
  },
  {
    id: 'Promotional Flags',
    title: 'Promotional Flags',
    label: 'Flags',
    variant: 'warm',
    price: '₹720',
    priceLabel: 'From ₹720/unit',
    description: 'Durable staff IDs with quick-swap name inserts.',
    category: 'Name Badges',
    images: [
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779794969/Screenshot_from_2026-05-26_16-58-46_gztas8.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779794967/Screenshot_from_2026-05-26_16-57-52_shlfye.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779794966/Screenshot_from_2026-05-26_16-58-34_uiheyb.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779794969/Screenshot_from_2026-05-26_16-58-46_gztas8.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779794967/Screenshot_from_2026-05-26_16-57-52_shlfye.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779794967/Screenshot_from_2026-05-26_16-58-21_hcw9z3.png",
    ],
  },
  {
    id: 'Promotional Keychains',
    title: 'Promotional Keychains',
    label: 'KeyChains',
    variant: 'hero',
    price: '₹2,200',
    priceLabel: 'From ₹2,200/unit',
    description: 'Backlit display plaques tuned for low-light galleries.',
    category: 'Display',
    images: [
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779795388/Screenshot_from_2026-05-26_17-06-04_vi1rum.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779795388/Screenshot_from_2026-05-26_17-05-58_gwtwue.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779795388/Screenshot_from_2026-05-26_17-06-09_byborv.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779795391/Screenshot_from_2026-05-26_17-05-45_ciwezs.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779795389/Screenshot_from_2026-05-26_17-05-52_byjccn.png",
    ],
  },
  {
    id: 'Religious Flags',
    title: 'Religious Flags',
    label: 'Flags',
    variant: 'dim',
    price: '₹520',
    priceLabel: 'From ₹520/unit',
    description: 'Lightweight festival tags with vivid color modes.',
    category: 'Events',
    images: [
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779795676/Screenshot_from_2026-05-26_17-10-57_rpwrtp.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779795678/Screenshot_from_2026-05-26_17-10-14_rtqzy7.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779795679/Screenshot_from_2026-05-26_17-10-08_gzj2gp.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779966194/Screenshot_from_2026-05-28_16-32-51_ej7uhh.png",
    ],
  },

  {
    id: 'Political Promotional Woolen Scarf',
    title: 'Political Promotional Woolen Scarf',
    label: 'Scarfs',
    variant: 'dim',
    price: '₹520',
    priceLabel: 'From ₹520/unit',
    description: 'Lightweight festival tags with vivid color modes.',
    category: 'Events',
    images: [
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779796253/Screenshot_from_2026-05-26_17-19-50_ktvwtc.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779796253/Screenshot_from_2026-05-26_17-19-55_mdvaug.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779796254/Screenshot_from_2026-05-26_17-19-37_zreode.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779796254/Screenshot_from_2026-05-26_17-19-29_h7mdni.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779796255/Screenshot_from_2026-05-26_17-19-44_brbqsh.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779796255/Screenshot_from_2026-05-26_17-19-23_kpijjl.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779796256/Screenshot_from_2026-05-26_17-19-18_a2cclw.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779796257/Screenshot_from_2026-05-26_17-19-12_iojzo9.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779796258/Screenshot_from_2026-05-26_17-19-06_iydnz6.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779796258/Screenshot_from_2026-05-26_17-19-00_dsod2u.png",
    ],
  },

  {
    id: 'National Flag',
    title: 'National Flag',
    label: 'Flag',
    variant: 'dim',
    price: '₹520',
    priceLabel: 'From ₹520/unit',
    description: 'Lightweight festival tags with vivid color modes.',
    category: 'Events',
    images: [
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779796462/Screenshot_from_2026-05-26_17-24-07_dmnxz7.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1780039997/Screenshot_from_2026-05-29_13-01-45_vxfrxh.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1780039999/Screenshot_from_2026-05-29_13-01-55_fsmosm.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1780039994/Screenshot_from_2026-05-29_13-02-01_nmtrnc.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1780039994/Screenshot_from_2026-05-29_13-02-19_ona3kz.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1780039997/Screenshot_from_2026-05-29_13-02-30_kw05vr.png",
    ],
  },

  {
    id: 'Gandhi Caps',
    title: 'Gandhi Caps',
    label: 'Cap',
    variant: 'dim',
    price: '₹520',
    priceLabel: 'From ₹520/unit',
    description: 'Lightweight festival tags with vivid color modes.',
    category: 'Events',
    images: [
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779962931/Screenshot_from_2026-05-28_15-38-06_czqdym.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779962929/Screenshot_from_2026-05-28_15-38-14_cw3uqa.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779962930/Screenshot_from_2026-05-28_15-38-01_lk08dc.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779962930/Screenshot_from_2026-05-28_15-37-55_yvhadu.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779962929/Screenshot_from_2026-05-28_15-38-19_bnrrzn.png",
      "https://res.cloudinary.com/dtcriioxb/image/upload/v1779962929/Screenshot_from_2026-05-28_15-38-25_rizeag.png"
    ],
  },
   
]

export const PRODUCT_CATEGORIES: readonly ProductCategory[] = [
  'Name Badges',
  'Gifting',
  'Events',
  'Pins',
  'Stage',
  'Weddings',
  'Display',
  'Other Products',
]
