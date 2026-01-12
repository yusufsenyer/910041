import { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { ConvexHeader } from "../components/ConvexHeader";
import { Input } from "../components/Input";
import { PrimaryButton } from "../components/PrimaryButton";

export default function BmiPage() {
    const [weight, setWeight] = useState("");
    const [height, setHeight] = useState("");
    const [result, setResult] = useState<number | null>(null);

    const calculate = () => {
        const w = parseFloat(weight);
        const h = parseFloat(height) / 100;
        if (w > 0 && h > 0) {
            setResult(parseFloat((w / (h * h)).toFixed(1)));
        }
    };

    return (
        <View className="flex-1 bg-app-bg">
            <ConvexHeader title="BKİ Hesaplama" />
            <ScrollView className="px-6 flex-1">
                <View className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-6">
                    <View className="flex-row gap-4 mb-4">
                        <View className="flex-1">
                            <Input label="Kilo (kg)" keyboardType="numeric" value={weight} onChangeText={setWeight} />
                        </View>
                        <View className="flex-1">
                            <Input label="Boy (cm)" keyboardType="numeric" value={height} onChangeText={setHeight} />
                        </View>
                    </View>
                    <PrimaryButton title="Hesapla" onPress={calculate} fullWidth />

                    {result && (
                        <View className="mt-6 items-center">
                            <Text className="text-gray-500 text-sm">Vücut Kitle İndeksiniz</Text>
                            <Text className="text-5xl font-bold my-2 text-primary">{result}</Text>
                        </View>
                    )}
                </View>
            </ScrollView>
        </View>
    );
}
