import { LogOut } from "lucide-react-native";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface ConvexHeaderProps {
    title?: string;
    showLogout?: boolean;
    onLogout?: () => void;
}

export function ConvexHeader({ title, showLogout, onLogout }: ConvexHeaderProps) {
    return (
        <View className="bg-primary pb-8 rounded-b-[40px] shadow-lg mb-6 overflow-hidden relative">
            <SafeAreaView edges={['top']} className="px-6 pt-4">
                <View className="flex-row justify-between items-center relative z-10">
                    <View className="flex-row items-center gap-3">
                        <View className="bg-white/20 p-2 rounded-lg">
                            <Text className="text-white font-bold text-xl">P</Text>
                        </View>
                        <Text className="text-white text-xl font-bold tracking-wide">{title || "PREDIABE-TR"}</Text>
                    </View>

                    {showLogout && (
                        <TouchableOpacity
                            onPress={onLogout}
                            className="p-2 bg-primary-dark/30 rounded-full"
                        >
                            <LogOut size={20} color="white" />
                        </TouchableOpacity>
                    )}
                </View>
            </SafeAreaView>

            {/* Decorative circles */}
            <View className="absolute top-[-20] right-[-10] w-32 h-32 bg-white/10 rounded-full" />
            <View className="absolute bottom-[-20] left-[-10] w-24 h-24 bg-white/5 rounded-full" />
        </View>
    );
}
