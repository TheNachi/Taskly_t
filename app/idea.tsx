import { useEffect, useState } from "react";
import { Text, View, StyleSheet } from "react-native";
import { getUser, User } from "../utils/github";

export default function IdeaScreen() {
    const [user, setUser] = useState<User | null >(null)

    useEffect(() => {
        getUser('BolajiOlajide').then(setUser);
    }, []);

    return (
        <View style={styles.container}>
            <Text style={styles.text}>{user?.name}</Text>
            <Text style={styles.subText}>{user?.bio}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    text: {
        fontSize: 24,
    },
    subText: {
        fontSize: 14,
    },
});