import { View, Text, TouchableOpacity, StyleSheet, Alert, Pressable } from "react-native";
import { theme } from "../theme";
import { AntDesign, Entypo } from "@expo/vector-icons";

type Props = {
    name: string;
    isCompleted?: boolean;
    onDelete: () => void;
    onToggleComplete: () => void;
};

export function ShoppingListItem({ name, isCompleted, onDelete, onToggleComplete }: Props) {
    const handleDelete = () => {
        Alert.alert(
            `Are you sure you want to delete ${name}?`,
            "It would be gone for good",
            [
                {
                    text: "Yes",
                    style: "destructive",
                    onPress: () => onDelete(),
                },
                {
                    text: "Cancel",
                    style: "cancel",
                },
            ],
        );
    };

    return (
        <Pressable
            style={[
                styles.itemContainer,
                isCompleted ? styles.completedContainer : undefined,
            ]}
            onPress={onToggleComplete}
        >
            <View style={styles.row}>
                <Entypo
                    name={isCompleted ? "check" : "circle"}
                    size={24}
                    color={isCompleted ? theme.colorGrey : theme.colorCerulean} />
                <Text
                    numberOfLines={1}
                    style={[styles.itemText, isCompleted ? styles.completedButtonText : undefined]}
                >{name}</Text>
            </View>
            <TouchableOpacity
                onPress={handleDelete}
                activeOpacity={0.8}
            >
                <AntDesign name="close-circle" size={24} color={isCompleted ? theme.colorGrey : theme.colorRed} />
            </TouchableOpacity>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    itemContainer: {
        borderBottomWidth: 1,
        borderBottomColor: theme.colorCerulean,
        paddingHorizontal: 18,
        paddingVertical: 16,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },

    completedContainer: {
        backgroundColor: theme.colorLightGrey,
        borderBottomColor: theme.colorLightGrey,
    },

    itemText: {
        fontSize: 18,
        fontWeight: "200",
        flex: 1,
    },

    button: {
        backgroundColor: theme.colorBlack,
        padding: 8,
        borderRadius: 6,
    },

    completedButton: {
        backgroundColor: theme.colorGrey,
    },

    buttonText: {
        color: theme.colorWhite,
        fontWeight: "bold",
        textTransform: "uppercase",
        letterSpacing: 1,
    },

    completedButtonText: {
        textDecorationLine: "line-through",
        textDecorationColor: theme.colorGrey,
        color: theme.colorGrey,
    },

    row: {
        flexDirection: "row",
        gap: 8,
        flex: 1,
    },
});
