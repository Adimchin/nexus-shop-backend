import "dotenv/config.js";
import { Pool } from "pg";

// create postgres client
const db = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// categories data


const categories = [
  {
    name: "Audio",
    description:
      "Discover headphones, speakers, earbuds, and other devices designed to deliver an immersive audio experience.",
    img_url:
      "https://media.sweetwater.com/m/products/image/775a052299MMPqlPp9L4h0r4qu0XHC9eOME5nZtU.jpg",
  },
  {
    name: "Wearables",
    description:
      "Explore smartwatches, fitness trackers, and wearable technology that keeps you connected and on track.",
    img_url:
      "https://zonealpha.in/cdn/shop/files/file_0000000011b471fab3bcea9a8269de51.png?v=1776841299&width=1254",
  },
  {
    name: "Accessories",
    description:
      "Find everyday tech essentials that enhance your devices, productivity, and digital experience.",
    img_url:
      "https://www.protoarc.com/cdn/shop/files/2-in-1-Hub-Mouse-07.jpg?v=1774599918&width=1400",
  },
  {
    name: "Bags",
    description:
      "Browse practical and stylish bags designed to keep your gadgets and everyday essentials protected and organized.",
    img_url:
      "https://mi-home.hu/cdn/shop/files/5457_miclassicbusinessbackpack2-grey-800px-1.png?v=1684243407&width=1445",
  },
  {
    name: "Power & Charging",
    description:
      "Keep your devices powered with reliable chargers, power banks, cables, and charging accessories.",
    img_url:
      "https://www.powerology.me/web/image/product.product/179/image_1024/%5BPPBCHA14-CB%5D%20Powerology%205%20in%201%20Power%20Combo%20-%20Black?unique=15782f3",
  },
  {
    name: "Computer Accessories",
    description:
      "Upgrade your workspace with keyboards, mice, webcams, hubs, and other essential computer peripherals.",
    img_url:
      "https://techstreetcol.com/cdn/shop/collections/modern-tech-peripherals-collection-banner-mechanical-keyboard-with-rgb-lighting-wireless-mouse-usb-drives-webcam-laptop-stand-clean-minimalist-desk-setup-professional-photography-whit_1200x1200.png?v=1756602198",
  },
  {
    name: "Gaming",
    description:
      "Level up your gaming experience with controllers, gaming peripherals, and accessories built for better performance.",
    img_url:
      "https://images.kabum.com.br/produtos/fotos/sync_mirakl/1031199/xlarge/Controle-Gamer-Sem-Fio_1776679125.png",
  },
];


// seeding categories table
export const seedCategories = async () => {
  try {
    for (const category of categories) {
      const sql = `
  INSERT INTO categories (name, img_url, description)
  VALUES ($1, $2, $3)
  ON CONFLICT (name) DO NOTHING
  `;

      await db.query(sql, [category.name, category.img_url, category.description]);
    }
  } catch (err) {
    console.error(err);
    await db.end();
    process.exit(1);
  }
};
