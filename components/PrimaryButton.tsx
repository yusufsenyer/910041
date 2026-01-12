import { Text, TouchableOpacity } from "react-native";

interface PrimaryButtonProps {
    onPress?: () => void;
    title: string;
    fullWidth?: boolean;
    disabled?: boolean;
}

export function PrimaryButton({ onPress, title, fullWidth, disabled }: PrimaryButtonProps) {
    return (
        <TouchableOpacity
            onPress={onPress}
            disabled={disabled}
            className={`bg-primary py-4 px-6 rounded-2xl shadow-sm active:opacity-90 ${fullWidth ? "w-full" : "self-start"} ${disabled ? "opacity-50" : ""}`}
        >
            <Text className="text-white font-bold text-center text-lg">{title}</Text>
        </TouchableOpacity>
    );
}
