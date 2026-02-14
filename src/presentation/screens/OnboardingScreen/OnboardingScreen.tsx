import React, { useRef, useState } from 'react';
import {
    View,
    Text,
    FlatList,
    Dimensions,
    Image,
    TouchableOpacity,
    StyleSheet,
    Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withSpring,
} from 'react-native-reanimated';
import { useOnboardingStore } from '@/application/store/useOnboardingStore';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

const slides = [
    {
        id: '1',
        title: 'Temukan Makanan Favoritmu',
        description: 'Ribuan pilihan makanan enak dari restoran terbaik di sekitarmu',
        image: { uri: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    },
    {
        id: '2',
        title: 'Pesan dengan Mudah',
        description: 'Cukup beberapa ketuk, makanan sampai di depan pintu',
        image: { uri: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    },
    {
        id: '3',
        title: 'Nikmati Promo Menarik',
        description: 'Diskon & cashback setiap hari untuk pengguna baru & lama',
        image: { uri: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?q=80&w=1022&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    },
];

export default function OnboardingScreen({ navigation }: any) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const flatListRef = useRef<FlatList>(null);
    const scrollX = useSharedValue(0);
    const completeOnboarding = useOnboardingStore((state) => state.completeOnboarding);

    const renderItem = ({ item }: { item: (typeof slides)[0] }) => (
        <View style={styles.slide}>
            <Image source={item.image} style={styles.image} resizeMode="contain" />
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.description}>{item.description}</Text>
        </View>
    );

    const Pagination = () => (
        <View style={styles.pagination}>
            {slides.map((_, index) => {
                const animatedStyle = useAnimatedStyle(() => ({
                    width: withSpring(index === currentIndex ? 24 : 8),
                    backgroundColor: index === currentIndex ? '#FF6347' : '#ccc',
                }));

                return <Animated.View key={index} style={[styles.dot, animatedStyle]} />;
            })}
        </View>
    );

    const handleNext = () => {
        if (currentIndex < slides.length - 1) {
            flatListRef.current?.scrollToIndex({ index: currentIndex + 1, animated: true });
        } else {
            completeOnboarding();
        }
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <FlatList
                ref={flatListRef}
                data={slides}
                renderItem={renderItem}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onScroll={event => {
                    scrollX.value = event.nativeEvent.contentOffset.x;
                    setCurrentIndex(Math.round(event.nativeEvent.contentOffset.x / SCREEN_WIDTH));
                }}
                scrollEventThrottle={16}
            />

            <Pagination />

            <TouchableOpacity style={styles.button} onPress={handleNext}>
                <Text style={styles.buttonText}>
                    {currentIndex === slides.length - 1 ? 'Mulai Sekarang' : 'Lanjut'}
                </Text>
            </TouchableOpacity>

            {currentIndex < slides.length - 1 && (
                <TouchableOpacity
                    style={styles.skip}
                    onPress={() => completeOnboarding()}
                >
                    <Text style={styles.skipText}>Lewati</Text>
                </TouchableOpacity>
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff'
    },
    slide: {
        width: SCREEN_WIDTH,
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: SCREEN_WIDTH * 0.1,
    },
    image: {
        width: SCREEN_WIDTH * 0.8,
        height: SCREEN_HEIGHT * 0.4,
        maxHeight: 400,
    },
    title: {
        fontSize: SCREEN_WIDTH * 0.065,
        fontWeight: 'bold',
        textAlign: 'center',
        marginTop: SCREEN_HEIGHT * 0.04,
        color: '#333',
        paddingHorizontal: 20,
    },
    description: {
        fontSize: SCREEN_WIDTH * 0.04,
        textAlign: 'center',
        color: '#666',
        marginTop: 16,
        lineHeight: 24,
        paddingHorizontal: 20,
    },
    pagination: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginVertical: 30,
    },
    dot: {
        height: 8,
        borderRadius: 4,
        marginHorizontal: 4,
    },
    button: {
        backgroundColor: '#FF6347',
        paddingVertical: 16,
        borderRadius: 30,
        marginHorizontal: SCREEN_WIDTH * 0.1,
        alignItems: 'center',
        marginBottom: Platform.OS === 'ios' ? 20 : 30,
    },
    buttonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: '600'
    },
    skip: {
        position: 'absolute',
        top: Platform.OS === 'ios' ? 60 : 50,
        right: 30
    },
    skipText: {
        color: '#999',
        fontSize: 16
    },
});