// src/presentation/navigation/MainTabNavigator.tsx
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import DashboardScreen from '@/presentation/screens/DashboardScreen/DashboardScreen';
import ChatScreen from '@/presentation/screens/ChatScreen/ChatScreen';
import CartScreen from '@/presentation/screens/CartScreen/CartScreen';
import ProfileScreen from '@/presentation/screens/ProfileScreen/ProfileScreen';
import { FontAwesome } from '@expo/vector-icons';
import { Platform, Dimensions } from 'react-native';

const Tab = createBottomTabNavigator();
const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function MainTabNavigator() {
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: '#FF6347',
                tabBarInactiveTintColor: '#8E8E93',
                tabBarStyle: {
                    position: 'absolute',
                    bottom: Platform.OS === 'ios' ? 20 : 15,
                    left: 0,
                    right: 0,
                    marginHorizontal: SCREEN_WIDTH * 0.05,
                    elevation: 10,
                    backgroundColor: '#ffffff',
                    borderRadius: 25,
                    height: Platform.OS === 'ios' ? 70 : 65,
                    paddingBottom: Platform.OS === 'ios' ? 10 : 8,
                    paddingTop: 10,
                    shadowColor: '#000',
                    shadowOffset: {
                        width: 0,
                        height: 10,
                    },
                    shadowOpacity: 0.15,
                    shadowRadius: 20,
                    borderTopWidth: 0,
                },
                tabBarLabelStyle: {
                    fontSize: 12,
                },
            }}
        >
            <Tab.Screen
                name="Home"
                component={DashboardScreen}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <FontAwesome name="home" size={size} color={color} />
                    ),
                }}
            />
            <Tab.Screen
                name="Chat"
                component={ChatScreen}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <FontAwesome name="comments" size={size} color={color} />
                    ),
                }}
            />
            <Tab.Screen
                name="Cart"
                component={CartScreen}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <FontAwesome name="shopping-cart" size={size} color={color} />
                    ),
                }}
            />
            <Tab.Screen
                name="Profile"
                component={ProfileScreen}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <FontAwesome name="user" size={size} color={color} />
                    ),
                }}
            />
        </Tab.Navigator>
    );
}