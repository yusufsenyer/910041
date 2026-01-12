import { useRouter } from "expo-router";
import { Activity, AlertTriangle, Calculator, Info, MessageCircle, User, Utensils } from "lucide-react-native";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { ConvexHeader } from "../components/ConvexHeader";
import { useAuthStore } from "../store";

function DashboardCard({ title, icon: Icon, onPress, color = "bg-white" }: any) {
    return (
        <TouchableOpacity onPress={onPress}>
            <View className={`${color} p-4 rounded-2xl shadow-sm border border-gray-100 items-center justify-center gap-3 w-[160px] h-[160px] m-1`}>
                <View className="p-3 bg-primary/10 rounded-full">
                    <Icon size={32} color="#D32F2F" />
                </View>
                <Text className="font-semibold text-gray-700 text-center text-sm">{title}</Text>
            </View>
        </TouchableOpacity>
    );
}

export default function Dashboard() {
    const router = useRouter();
    const { user, logout } = useAuthStore();

    const handleLogout = () => {
        logout();
        router.replace("/");
    };

    return (
        <View className="flex-1 bg-app-bg">
            <ConvexHeader title="Ana Sayfa" showLogout onLogout={handleLogout} />

            <ScrollView className="flex-1 px-6">
                <View className="mb-6">
                    <Text className="text-xl font-bold text-gray-800">Merhaba,</Text>
                    <Text className="text-gray-500">{user?.name || "Ahmet Yılmaz"}</Text>
                </View>

                <View className="flex-row flex-wrap justify-between pb-10">
                    <DashboardCard title="Profilim" icon={User} onPress={() => router.push("/profile")} />
                    <DashboardCard title="Risk Analizi" icon={AlertTriangle} onPress={() => router.push("/findrisk")} />
                    <DashboardCard title="BKİ Hesapla" icon={Calculator} onPress={() => router.push("/bmi")} />
                    <DashboardCard title="Besin Takibi" icon={Utensils} onPress={() => router.push("/nutrition")} />
                    <DashboardCard title="Adımsayar" icon={Activity} onPress={() => router.push("/steps")} />
                    <DashboardCard title="Uzmana Sor" icon={MessageCircle} onPress={() => alert("Yakında")} />
                </View>

                <View className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex-row items-start gap-3 mb-10">
                    <Info size={20} color="#3B82F6" />
                    <View className="flex-1">
                        <Text className="font-semibold text-blue-900 text-sm">Günün İpucu</Text>
                        <Text className="text-blue-700 text-xs mt-1">
                            Günde en az 30 dakika orta tempolu yürüyüş yapmayı unutmayın!
                        </Text>
                    </View>
                </View>
            </ScrollView>
        </View>
    );
}
