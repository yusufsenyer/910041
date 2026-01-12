import { Info, Plus } from "lucide-react-native";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { ConvexHeader } from "../components/ConvexHeader";

const FOOD_GROUPS = [
    {
        title: 'Sebzeler',
        items: [
            { name: 'Taze Sebze', color: 'bg-green-100 text-green-800' },
            { name: 'Kızartma', color: 'bg-red-100 text-red-800' }
        ]
    },
    {
        title: 'İçecekler',
        items: [
            { name: 'Su / Ayran', color: 'bg-green-100 text-green-800' },
            { name: 'Cola / Gazoz', color: 'bg-red-100 text-red-800' }
        ]
    }
];

export default function NutritionPage() {
    return (
        <View className="flex-1 bg-app-bg">
            <ConvexHeader title="Besin Takibi" />
            <ScrollView className="px-6 flex-1">
                <View className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex-row gap-3 mb-6">
                    <Info size={20} color="#1E40AF" />
                    <Text className="text-blue-800 text-sm flex-1">Yeşil besinleri tercih edin, Kırmızılardan kaçının.</Text>
                </View>

                {FOOD_GROUPS.map((g, i) => (
                    <View key={i} className="bg-white rounded-2xl p-4 mb-4 shadow-sm border border-gray-100">
                        <Text className="font-bold text-lg mb-3 text-gray-800">{g.title}</Text>
                        {g.items.map((item, j) => (
                            <View key={j} className={`p-3 rounded-xl mb-2 flex-row justify-between items-center ${item.color.split(' ')[0]}`}>
                                <Text className={`font-medium ${item.color.split(' ')[1].replace('text-', 'text-')}`}>{item.name}</Text>
                                <TouchableOpacity className="bg-white/50 p-2 rounded-full">
                                    <Plus size={16} color="#000" />
                                </TouchableOpacity>
                            </View>
                        ))}
                    </View>
                ))}
            </ScrollView>
        </View>
    );
}
