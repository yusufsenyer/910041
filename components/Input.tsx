import { Text, TextInput, TextInputProps, View } from "react-native";

interface InputProps extends TextInputProps {
    label?: string;
    error?: string;
}

export function Input({ label, error, className, ...props }: InputProps) {
    return (
        <View className="flex-col gap-1 w-full mb-4">
            {label && <Text className="text-sm font-medium text-gray-700 pl-1">{label}</Text>}
            <TextInput
                className={`w-full px-4 py-4 rounded-xl border border-gray-300 bg-gray-50 text-gray-800 ${error ? "border-red-500" : ""} ${className}`}
                placeholderTextColor="#9CA3AF"
                {...props}
            />
            {error && <Text className="text-xs text-red-500 pl-1">{error}</Text>}
        </View>
    );
}
