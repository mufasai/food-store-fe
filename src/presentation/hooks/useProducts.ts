import { useQuery } from '@tanstack/react-query';
import { Product } from '@/core/entities/Product';

const mockProducts: Product[] = [
    { id: '1', name: 'Nasi Goreng Spesial', price: 35000, imageUrl: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84', category: 'Makanan Berat', description: '...', isAvailable: true },
    { id: '2', name: 'Ayam Geprek Bensu', price: 28000, imageUrl: 'https://images.unsplash.com/photo-1562967916-eb82221dfb92', category: 'Makanan Berat', description: '...', isAvailable: true },
    { id: '3', name: 'Ayam Geprek Bensu', price: 28000, imageUrl: 'https://images.unsplash.com/photo-1562967916-eb82221dfb92', category: 'Makanan Berat', description: '...', isAvailable: true },
    { id: '4', name: 'Ayam Geprek Bensu', price: 28000, imageUrl: 'https://images.unsplash.com/photo-1562967916-eb82221dfb92', category: 'Makanan Berat', description: '...', isAvailable: true },
    { id: '5', name: 'Ayam Geprek Bensu', price: 28000, imageUrl: 'https://images.unsplash.com/photo-1562967916-eb82221dfb92', category: 'Makanan Berat', description: '...', isAvailable: true },
];

export default function useProducts(category?: string) {
    return useQuery<Product[]>({
        queryKey: ['products', category],
        queryFn: async () => {
            // nanti ganti dengan panggil useCase real
            await new Promise(r => setTimeout(r, 800)); // simulasi network
            if (category) {
                return mockProducts.filter(p => p.category === category);
            }
            return mockProducts;
        },
        staleTime: 5 * 60 * 1000, // 5 menit
    });
}