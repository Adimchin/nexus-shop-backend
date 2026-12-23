import "dotenv/config.js";
import { Pool } from "pg";

// create postgres client
const db = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// products data

const products = [
  {
    name: "Wireless Headphones",
    description: "Over-ear wireless headphones with immersive sound, noise isolation, and a long-lasting battery.",
    price: "45000.00",
    image: "https://listiq.in/assets/white-bg-headphone-B5exBBAy.jpg",
    category: "Audio",
  },
  {
    name: "Smart Watch",
    description: "A stylish smartwatch with fitness tracking, heart rate monitoring, and smartphone notifications.",
    price: "65000.00",
    image: "https://www.luxurygallery.in/cdn/shop/files/P45-5_3f734ad6-3cb1-436c-87e3-01b2daae5158_1800x.jpg?v=1748609534",
    category: "Wearables",
  },
  {
    name: "Bluetooth Speaker",
    description: "A portable Bluetooth speaker with clear audio, deep bass, and a rechargeable battery.",
    price: "28000.00",
    image: "https://www.moonki.com.ar/cdn/shop/files/P01_7385ab8c-b746-454d-8ff2-72d2672460e8.png?v=1682446952&width=2048",
    category: "Audio",
  },
  {
    name: "Mechanical Keyboard",
    description: "A durable mechanical keyboard with tactile switches, responsive typing, and adjustable backlighting.",
    price: "52000.00",
    image: "https://m.media-amazon.com/images/I/91pF%2BA0G3NL.jpg",
    category: "Accessories",
  },
  {
    name: "Wireless Mouse",
    description: "An ergonomic wireless mouse with adjustable sensitivity and reliable connectivity for everyday work.",
    price: "18000.00",
    image: "https://cdn.shopify.com/s/files/1/1974/9033/files/Mouse.png",
    category: "Accessories",
  },
  {
    name: "USB-C Hub",
    description: "A compact USB-C hub with multiple ports for connecting displays, storage devices, and accessories.",
    price: "22000.00",
    image: "https://www.unitek-hk.com/cdn/shop/products/D1026B_1_Front.jpg?v=1648620251",
    category: "Accessories",
  },
  {
    name: "Laptop Backpack",
    description: "A water-resistant backpack with a padded laptop compartment and organized storage for daily essentials.",
    price: "35000.00",
    image: "https://cdn.hstatic.net/files/200000667643/article/bal0-laptop_c5e29e08cf02472ea8760e7771eab446.jpg",
    category: "Bags",
  },
  {
    name: "Power Bank",
    description: "A high-capacity portable power bank for charging smartphones and other compatible devices on the go.",
    price: "25000.00",
    image: "https://www.giftexpress.ro/md/prod/baterie-externa-10000mah-1-15123-1824057099.jpg",
    category: "Power & Charging",
  },
  {
    name: "Webcam HD",
    description: "A high-definition webcam with clear video, built-in microphone, and easy USB connectivity for meetings.",
    price: "30000.00",
    image: "https://pub-d7dd69091bea4f32b4e9e4801456c86c.r2.dev/images/webcam-hd-1080p-preta-com-suporte-para-monitor-png/preview.webp",
    category: "Computer Accessories",
  },
  {
    name: "Gaming Controller",
    description: "A comfortable wireless gaming controller with responsive buttons and precise analog sticks.",
    price: "40000.00",
    image: "https://fantech.id/cdn/shop/files/Product_Image_Revolver_III_WGP12S_Black.png?v=1773813924&width=1346",
    category: "Gaming",
  },
];

// seeding products table

export async function seedProducts() {
  console.log('seeding products');
  try {
    for (const product of products) {
      await db.query(
        `
        INSERT INTO products (name, description, price, image, category_id)
        SELECT $1, $2, $3, $4, id
        FROM categories
        WHERE name = $5 
        `,
        [product.name, product.description, product.price, product.image, product.category],
      );
    }
    console.log('seeding successul');
  } catch (err) {
    if (err instanceof Error) {
      console.log("ERROR", err.message);
      await db.end();
      process.exit(1);
    }
    console.log("An error occured");
    await db.end();
    process.exit(1);
  }
  
}
