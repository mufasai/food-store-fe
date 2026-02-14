import React from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    Image,
    StyleSheet,
    Dimensions,
    Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import useProducts from '@/presentation/hooks/useProducts';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH * 0.45;

export default function DashboardScreen() {
    const { data: popularProducts } = useProducts();

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.greeting}>Halo, Musyafa!</Text>
                <TouchableOpacity>
                    <Image
                        source={{ uri: 'https://ui-avatars.com/api/?name=Musyafa' }}
                        style={styles.avatar}
                    />
                </TouchableOpacity>
            </View>

            {/* Search Bar */}
            <TouchableOpacity style={styles.searchBar}>
                <Text style={styles.searchPlaceholder}>Cari makanan atau restoran...</Text>
            </TouchableOpacity>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* Kategori */}
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    style={styles.categories}
                    contentContainerStyle={styles.categoriesContent}
                >
                    {['Semua', 'Promo', 'Makanan Berat', 'Minuman', 'Cemilan', 'Dessert'].map(cat => (
                        <TouchableOpacity key={cat} style={styles.categoryChip}>
                            <Text style={styles.categoryText}>{cat}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                {/* Popular Items Section 1 */}
                <Text style={styles.sectionTitle}>Populer di sekitarmu</Text>
                <ScrollView
                    horizontal
                    style={styles.popularList}
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.popularListContent}
                >
                    {popularProducts?.slice(0, 6).map((item: any) => (
                        <TouchableOpacity key={item.id} style={styles.card}>
                            <Image source={{ uri: item.imageUrl }} style={styles.cardImage} />
                            <Text style={styles.cardTitle} numberOfLines={1}>{item.name}</Text>
                            <Text style={styles.cardPrice}>Rp {item.price.toLocaleString()}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                {/* Popular Items Section 2 */}
                <Text style={styles.sectionTitle}>Rekomendasi Hari Ini</Text>
                <ScrollView
                    horizontal
                    style={styles.popularList}
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.popularListContent}
                >
                    {popularProducts?.slice(0, 6).map((item: any) => (
                        <TouchableOpacity key={`rec-${item.id}`} style={styles.card}>
                            <Image source={{ uri: item.imageUrl }} style={styles.cardImage} />
                            <Text style={styles.cardTitle} numberOfLines={1}>{item.name}</Text>
                            <Text style={styles.cardPrice}>Rp {item.price.toLocaleString()}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                {/* Popular Items Section 3 */}
                <Text style={styles.sectionTitle}>Promo Spesial</Text>
                <ScrollView
                    horizontal
                    style={styles.popularList}
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.popularListContent}
                >
                    {popularProducts?.slice(0, 6).map((item: any) => (
                        <TouchableOpacity key={`promo-${item.id}`} style={styles.card}>
                            <Image source={{ uri: item.imageUrl }} style={styles.cardImage} />
                            <Text style={styles.cardTitle} numberOfLines={1}>{item.name}</Text>
                            <Text style={styles.cardPrice}>Rp {item.price.toLocaleString()}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa'
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: SCREEN_WIDTH * 0.05,
        paddingVertical: 16,
    },
    greeting: {
        fontSize: SCREEN_WIDTH * 0.055,
        fontWeight: 'bold'
    },
    avatar: {
        width: 44,
        height: 44,
        borderRadius: 22
    },
    searchBar: {
        backgroundColor: '#eee',
        marginHorizontal: SCREEN_WIDTH * 0.05,
        padding: 14,
        borderRadius: 12,
        marginBottom: 16,
    },
    searchPlaceholder: {
        color: '#999',
        fontSize: 14,
    },
    scrollContent: {
        paddingBottom: 100,
    },
    categories: {
        marginVertical: 16
    },
    categoriesContent: {
        paddingHorizontal: SCREEN_WIDTH * 0.05,
    },
    categoryText: {
        fontSize: 14,
        fontWeight: '500',
        color: '#333'
    },
    categoryChip: {
        backgroundColor: '#fff',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 20,
        marginRight: 12,
        borderWidth: 1,
        borderColor: '#ddd',
    },
    sectionTitle: {
        fontSize: SCREEN_WIDTH * 0.045,
        fontWeight: 'bold',
        paddingHorizontal: SCREEN_WIDTH * 0.05,
        marginBottom: 12,
        marginTop: 8,
    },
    popularList: {
        marginBottom: 16
    },
    popularListContent: {
        paddingHorizontal: SCREEN_WIDTH * 0.05,
    },
    card: {
        width: CARD_WIDTH,
        backgroundColor: '#fff',
        borderRadius: 16,
        marginRight: 16,
        overflow: 'hidden',
        elevation: 2,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 2 },
    },
    cardImage: {
        width: '100%',
        height: CARD_WIDTH * 0.75
    },
    cardTitle: {
        fontWeight: '600',
        padding: 10,
        paddingBottom: 4,
        fontSize: 14,
    },
    cardPrice: {
        color: '#FF6347',
        fontWeight: 'bold',
        paddingHorizontal: 10,
        paddingBottom: 10,
        fontSize: 14,
    },
});