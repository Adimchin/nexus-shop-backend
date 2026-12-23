
import { seedCategories } from "./categorySeed.js";
import { seedProducts } from "./productSeed.js";

const seedData = async () => {
  
    await seedCategories();

    await seedProducts();

    process.exit(1);
 
};
seedData();
