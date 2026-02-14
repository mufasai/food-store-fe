import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import OnboardingScreen from '@/presentation/screens/OnboardingScreen/OnboardingScreen';
import DashboardScreen from '@/presentation/screens/DashboardScreen/DashboardScreen';
import MainTabNavigator from './MainTabNavigator';
import { useOnboardingStore } from '@/application/store/useOnboardingStore';

const Stack = createNativeStackNavigator();

function MainApp() {
    return <MainTabNavigator />;
}

export default function RootNavigator() {
    const hasSeenOnboarding = useOnboardingStore((state) => state.hasSeenOnboarding);

    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                {hasSeenOnboarding ? (
                    <Stack.Screen name="Main" component={MainApp} />
                ) : (
                    <Stack.Screen name="Onboarding" component={OnboardingScreen} />
                )}
            </Stack.Navigator>
        </NavigationContainer>
    );
}