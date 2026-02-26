import dbConnect from '@/lib/mongodb';
import Product from '@/models/Product';
import Navbar from '@/components/Navbar/Navbar';
import ProductGrid from '@/components/Product/ProductGrid';
import Footer from '@/components/Footer/Footer';

async function getCategoryProducts(slug) {
    try {
        await dbConnect();

        // Categorization logic: use the new 'category' field
        let categoryQuery = slug;

        // Handle slug variations (e.g., 'home' vs 'home-kitchen')
        if (slug === 'kitchen' || slug === 'home-kitchen') categoryQuery = 'home';
        if (slug === 'beauty-health') categoryQuery = 'beauty';

        const products = await Product.find({ category: categoryQuery });

        // Fallback: If no products found for strict category, try keyword search
        if (products.length === 0) {
            const keyword = slug.split('-')[0];
            const searchProducts = await Product.find({
                $or: [
                    { title: { $regex: keyword, $options: 'i' } },
                    { description: { $regex: keyword, $options: 'i' } }
                ]
            });
            return JSON.parse(JSON.stringify(searchProducts.length > 0 ? searchProducts : await Product.find({})));
        }

        return JSON.parse(JSON.stringify(products));
    } catch (error) {
        console.error("Error fetching category products:", error);
        return [];
    }
}

export async function generateStaticParams() {
    return [
        { slug: 'fashion' },
        { slug: 'home' },
        { slug: 'beauty' },
        { slug: 'men' },
        { slug: 'women-ethnic' },
        { slug: 'women-western' },
        { slug: 'kids' },
        { slug: 'home-kitchen' },
        { slug: 'beauty-health' },
        { slug: 'jewellery-accessories' },
        { slug: 'bags-footwear' },
        { slug: 'electronics' }
    ];
}

export default async function CategoryPage({ params }) {
    const { slug } = await params;
    const displayProducts = await getCategoryProducts(slug);

    const formatTitle = (slug) => {
        return slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    };

    return (
        <main>
            <Navbar />
            <div className="container" style={{ padding: '20px 0' }}>
                <h1 style={{
                    fontSize: '24px',
                    fontWeight: '700',
                    marginBottom: '20px',
                    color: '#333'
                }}>
                    {formatTitle(slug)}
                </h1>
                <ProductGrid products={displayProducts} />
            </div>
            <Footer />
        </main>
    );
}
