import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { ConvexHeader } from "../components/ConvexHeader";
import { Input } from "../components/Input";
import { PrimaryButton } from "../components/PrimaryButton";
import { useAuthStore } from "../store";

export default function LoginScreen() {
    const router = useRouter();
    const login = useAuthStore((state) => state.login);
    const [form, setForm] = useState({ phone: "", password: "" });
    const [loading, setLoading] = useState(false);
    const [splash, setSplash] = useState(true);

    useEffect(() => {
        setTimeout(() => setSplash(false), 2000);
    }, []);

    const handleLogin = () => {
        setLoading(true);
        setTimeout(() => {
            login(form.phone);
            router.replace("/dashboard");
            setLoading(false);
        }, 1000);
    };

    if (splash) {
        return (
            <View className="flex-1 bg-primary items-center justify-center">
                <View className="bg-white rounded-3xl p-8 mb-6">
                    <Text className="text-primary font-bold text-4xl">+</Text>
                </View>
                <Text className="text-white text-3xl font-bold tracking-widest mb-2">PREDIABE-TR</Text>
                <ActivityIndicator color="white" className="mt-8" />
            </View>
        );
    }

    return (
        <View className="flex-1 bg-app-bg">
            <ConvexHeader title="Giriş Yap" />

            <View className="px-6 flex-1">
                <View className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <Text className="text-xl font-bold text-gray-800 mb-4 text-center">Hoş Geldiniz</Text>
                    <Text className="text-gray-500 text-center text-sm mb-6">
                        Devam etmek için lütfen giriş yapın.
                    </Text>

                    <Input
                        label="Telefon Numarası"
                        placeholder="05XX XXX XX XX"
                        keyboardType="phone-pad"
                        value={form.phone}
                        onChangeText={(t) => setForm({ ...form, phone: t })}
                    />
                    <Input
                        label="Şifre"
                        placeholder="******"
                        secureTextEntry
                        value={form.password}
                        onChangeText={(t) => setForm({ ...form, password: t })}
                    />

                    <View className="pt-4">
                        <PrimaryButton
                            title={loading ? "Giriş Yapılıyor..." : "Giriş Yap"}
                            onPress={handleLogin}
                            fullWidth
                            disabled={loading}
                        />
                    </View>
                </View>

                <Text className="text-center text-sm text-gray-400 mt-6">
                    Henüz hesabınız yok mu?{'\n'}
                    <Text className="text-primary font-bold">Kayıt için danışmanınıza başvurun.</Text>
                </Text>
            </View>
        </View>
    );
}
