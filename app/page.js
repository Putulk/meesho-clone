import Navbar from '../components/Navbar/Navbar';
import Hero from '../components/Hero/Hero';
import ProductGrid from '../components/Product/ProductGrid';
import Footer from '../components/Footer/Footer';

async function getProducts() {
  try {
    await dbConnect();
    const products = await Product.find({});
    return JSON.parse(JSON.stringify(products));
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

import dbConnect from '@/lib/mongodb';
import Product from '@/models/Product';

export default async function Home() {
  const products = await getProducts();

  return (
    <main>
      <Navbar />
      <Hero />
      <ProductGrid products={products} />
      <Footer />
    </main>
  );
}
