const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

const products = [
  {
    slug: 'yx1-earphones',
    name: 'YX1 Wireless Earphones',
    shortName: 'YX1',
    category: 'earphones',
    new: true,
    price: 599,
    description: 'Tailor your listening experience with bespoke dynamic drivers from the YX1 Wireless Earphones.',
    features: 'Experience unrivalled stereo sound thanks to innovative acoustic technology. With the YX1 Wireless Earphones, enjoy outstanding audio no matter where you are.',
    includes: [
      { quantity: 2, item: 'Earphone unit' },
      { quantity: 6, item: 'Local adapters' },
      { quantity: 1, item: 'Documentation' },
      { quantity: 1, item: 'USB-C charging cable' },
      { quantity: 1, item: 'Travel pouch' }
    ],
    image: '/assets/product-yx1-earphones/desktop/image-category-page-preview.jpg',
    gallery: {
      first: '/assets/product-yx1-earphones/desktop/image-gallery-1.jpg',
      second: '/assets/product-yx1-earphones/desktop/image-gallery-2.jpg',
      third: '/assets/product-yx1-earphones/desktop/image-gallery-3.jpg'
    },
    others: [
      { slug: 'xx59-headphones', name: 'XX59', image: '/assets/shared/desktop/image-xx59.jpg' },
      { slug: 'xx99-mark-one-headphones', name: 'XX99 MK I', image: '/assets/shared/desktop/image-xx99-mark-one.jpg' },
      { slug: 'zx9-speaker', name: 'ZX9', image: '/assets/shared/desktop/image-zx9.jpg' }
    ]
  },
  {
    slug: 'xx59-headphones',
    name: 'XX59 Headphones',
    shortName: 'XX59',
    category: 'headphones',
    new: false,
    price: 899,
    description: 'Enjoy your audio almost anywhere and customize it to your specific tastes with the XX59 headphones.',
    features: 'These headphones have been created from durable, high-quality materials tough enough to take anywhere.',
    includes: [
      { quantity: 1, item: 'Headphone unit' },
      { quantity: 2, item: 'Replacement earcups' },
      { quantity: 1, item: 'User manual' },
      { quantity: 1, item: '3.5mm audio cable' },
      { quantity: 1, item: 'Travel bag' }
    ],
    image: '/assets/product-xx59-headphones/desktop/image-category-page-preview.jpg',
    gallery: {
      first: '/assets/product-xx59-headphones/desktop/image-gallery-1.jpg',
      second: '/assets/product-xx59-headphones/desktop/image-gallery-2.jpg',
      third: '/assets/product-xx59-headphones/desktop/image-gallery-3.jpg'
    },
    others: [
      { slug: 'xx99-mark-one-headphones', name: 'XX99 MK I', image: '/assets/shared/desktop/image-xx99-mark-one.jpg' },
      { slug: 'xx99-mark-two-headphones', name: 'XX99 MK II', image: '/assets/shared/desktop/image-xx99-mark-two.jpg' },
      { slug: 'zx9-speaker', name: 'ZX9', image: '/assets/shared/desktop/image-zx9.jpg' }
    ]
  },
  {
    slug: 'xx99-mark-one-headphones',
    name: 'XX99 Mark I Headphones',
    shortName: 'XX99 MK I',
    category: 'headphones',
    new: false,
    price: 1750,
    description: 'As the gold standard for headphones, the classic XX99 Mark I offers detailed and dynamic audio.',
    features: 'The XX99 Mark I was built on a concept of precision acoustic design. Its chassis uses aerospace-grade materials.',
    includes: [
      { quantity: 1, item: 'Headphone unit' },
      { quantity: 2, item: 'Replacement earcups' },
      { quantity: 1, item: 'User manual' },
      { quantity: 1, item: '3.5mm audio cable' }
    ],
    image: '/assets/product-xx99-mark-one-headphones/desktop/image-category-page-preview.jpg',
    gallery: {
      first: '/assets/product-xx99-mark-one-headphones/desktop/image-gallery-1.jpg',
      second: '/assets/product-xx99-mark-one-headphones/desktop/image-gallery-2.jpg',
      third: '/assets/product-xx99-mark-one-headphones/desktop/image-gallery-3.jpg'
    },
    others: [
      { slug: 'xx99-mark-two-headphones', name: 'XX99 MK II', image: '/assets/shared/desktop/image-xx99-mark-two.jpg' },
      { slug: 'xx59-headphones', name: 'XX59', image: '/assets/shared/desktop/image-xx59.jpg' },
      { slug: 'zx9-speaker', name: 'ZX9', image: '/assets/shared/desktop/image-zx9.jpg' }
    ]
  },
  {
    slug: 'xx99-mark-two-headphones',
    name: 'XX99 Mark II Headphones',
    shortName: 'XX99 MK II',
    category: 'headphones',
    new: true,
    price: 2999,
    description: 'The new XX99 Mark II headphones is the pinnacle of pristine audio. Read more about what make these headphones the best around.',
    features: 'Featuring a genuine leather head strap and premium earcups, these headphones deliver superior comfort for those who like to enjoy music for long periods.',
    includes: [
      { quantity: 1, item: 'Headphone unit' },
      { quantity: 2, item: 'Replacement earcups' },
      { quantity: 1, item: 'User manual' },
      { quantity: 1, item: '3.5mm audio cable' },
      { quantity: 1, item: 'Travel bag' }
    ],
    image: '/assets/product-xx99-mark-two-headphones/desktop/image-category-page-preview.jpg',
    gallery: {
      first: '/assets/product-xx99-mark-two-headphones/desktop/image-gallery-1.jpg',
      second: '/assets/product-xx99-mark-two-headphones/desktop/image-gallery-2.jpg',
      third: '/assets/product-xx99-mark-two-headphones/desktop/image-gallery-3.jpg'
    },
    others: [
      { slug: 'xx99-mark-one-headphones', name: 'XX99 MK I', image: '/assets/shared/desktop/image-xx99-mark-one.jpg' },
      { slug: 'xx59-headphones', name: 'XX59', image: '/assets/shared/desktop/image-xx59.jpg' },
      { slug: 'zx9-speaker', name: 'ZX9', image: '/assets/shared/desktop/image-zx9.jpg' }
    ]
  },
  {
    slug: 'zx7-speaker',
    name: 'ZX7 Speaker',
    shortName: 'ZX7',
    category: 'speakers',
    new: false,
    price: 3500,
    description: 'Stream high quality sound wirelessly with minimal loss.',
    features: 'Reborn from a rigorous process of refining and perfecting, the ZX7 solid walnut base creates a smooth chestnut accent to its beautiful ash grey body.',
    includes: [
      { quantity: 2, item: 'Speaker unit' },
      { quantity: 2, item: 'Speaker cloth panel' },
      { quantity: 1, item: 'User manual' },
      { quantity: 1, item: '3.5mm audio cable' },
      { quantity: 1, item: '7m Optical cable' }
    ],
    image: '/assets/product-zx7-speaker/desktop/image-category-page-preview.jpg',
    gallery: {
      first: '/assets/product-zx7-speaker/desktop/image-gallery-1.jpg',
      second: '/assets/product-zx7-speaker/desktop/image-gallery-2.jpg',
      third: '/assets/product-zx7-speaker/desktop/image-gallery-3.jpg'
    },
    others: [
      { slug: 'zx9-speaker', name: 'ZX9', image: '/assets/shared/desktop/image-zx9.jpg' },
      { slug: 'xx99-mark-one-headphones', name: 'XX99 MK I', image: '/assets/shared/desktop/image-xx99-mark-one.jpg' },
      { slug: 'yx1-earphones', name: 'YX1', image: '/assets/shared/desktop/image-yx1.jpg' }
    ]
  },
  {
    slug: 'zx9-speaker',
    name: 'ZX9 Speaker',
    shortName: 'ZX9',
    category: 'speakers',
    new: true,
    price: 4500,
    description: 'Upgrade your sound system with the all new ZX9 active speaker.',
    features: 'Connect via Bluetooth or nearly any wired source. This speaker features optical, digital coaxial, USB Type-B, stereo RCA, and stereo XLR inputs.',
    includes: [
      { quantity: 2, item: 'Speaker unit' },
      { quantity: 2, item: 'Speaker cloth panel' },
      { quantity: 1, item: 'User manual' },
      { quantity: 1, item: '3.5mm audio cable' },
      { quantity: 1, item: '7m Optical cable' }
    ],
    image: '/assets/product-zx9-speaker/desktop/image-category-page-preview.jpg',
    gallery: {
      first: '/assets/product-zx9-speaker/desktop/image-gallery-1.jpg',
      second: '/assets/product-zx9-speaker/desktop/image-gallery-2.jpg',
      third: '/assets/product-zx9-speaker/desktop/image-gallery-3.jpg'
    },
    others: [
      { slug: 'zx7-speaker', name: 'ZX7', image: '/assets/shared/desktop/image-zx7.jpg' },
      { slug: 'xx99-mark-one-headphones', name: 'XX99 MK I', image: '/assets/shared/desktop/image-xx99-mark-one.jpg' },
      { slug: 'yx1-earphones', name: 'YX1', image: '/assets/shared/desktop/image-yx1.jpg' }
    ]
  }
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  await Product.deleteMany({});
  await Product.insertMany(products);
  console.log('Database seeded with', products.length, 'products');
  mongoose.disconnect();
}

seed().catch(err => {
  console.error(err);
  mongoose.disconnect();
});