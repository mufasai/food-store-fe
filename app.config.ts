import { ExpoConfig, ConfigContext } from 'expo/config';

export default ({ config }: ConfigContext): ExpoConfig => ({
    ...config,
    name: config.name || 'food-store',
    slug: config.slug || 'food-store',
    plugins: [
        [
            "expo-splash-screen",
            {
                backgroundColor: "#ffffff",
                image: "./assets/splash-icon.png",
                imageWidth: 180,
                resizeMode: "contain",
                dark: {
                    backgroundColor: "#111111",
                    image: "./assets/splash-icon-dark.png"
                }
            }
        ]
    ],
});