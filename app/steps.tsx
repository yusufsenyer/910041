import { Footprints, Star } from "lucide-react-native";
import { Text, View } from "react-native";
import { ConvexHeader } from "../components/ConvexHeader";

export default function StepsPage() {
    const steps = 7240;
    const goal = 7000;

    return (
        <View className="flex-1 bg-app-bg">
            <ConvexHeader title="Adımsayar" />
            <View className="px-6 items-center pt-6">
                <View className="bg-white w-full p-8 rounded-[40px] items-center shadow-lg border border-gray-100">
                    <View className="bg-primary/10 p-6 rounded-full mb-4">
                        <Footprints size={48} color="#D32F2F" />
                    </View>
                    <Text className="text-6xl font-extrabold text-primary">{steps}</Text>
                    <Text className="text-gray-400 font-medium tracking-widest uppercase mb-6">Adım Bugün</Text>

                    {steps >= goal && (
                        <View className="flex-row items-center gap-2 bg-yellow-100 px-6 py-3 rounded-full mb-6">
                            <Star size={24} color="#EAB308" fill="#EAB308" />
                            <Text className="text-yellow-700 font-bold text-lg">HEDEF TAMAM!</Text>
                        </View>
                    )}
                </View>
            </View>
        </View>
    );
}
