import { Text, View, StyleSheet, TouchableOpacity, Alert, ActivityIndicator, Dimensions, useWindowDimensions } from "react-native";
import { theme } from "../../theme";
import { registerForPushNotificationsAsync } from "../../utils/registerForPushNotificationsAsync";
import * as Device from "expo-device"
import * as Notifications from "expo-notifications";
import { useEffect, useRef, useState } from "react";
import { Duration, intervalToDuration, isBefore, set } from "date-fns";
import { TimeSegment } from "../../components/TimeSegment";
import { get } from "react-native/Libraries/TurboModule/TurboModuleRegistry";
import { getFromStorage, saveToStorage } from "../../utils/storage";
import * as Haptics from "expo-haptics"
import  ConfettiCannon from "react-native-confetti-cannon";

// every 2 weeks
const frequency = 14 * 24 * 60 * 60 * 1000;
export const countdownStorageKey = "taskly-countdown"

export type PersistedCountdownState = {
    currentNotificationId: string | undefined;
    completedAtTimeStamps: number[];
};

type CountDownStatus = {
    isOverdue: boolean;
    distance: Duration
}

export default function CounterScreen() {
    const { width } = useWindowDimensions()
    const confettiRef = useRef<any>();
    const [isLoading, setIsLoading] = useState(true);
    const [countdownState, setCountdownState] = useState<PersistedCountdownState>();
    const [status, setStatus] = useState<CountDownStatus>({
        isOverdue: false,
        distance: {},
    });

    const lastCompletedTimestamp = countdownState?.completedAtTimeStamps[0];

    useEffect(() => {
        const init = async () => {
            const value = await getFromStorage(countdownStorageKey);
            setCountdownState(value);
        };
        init();
    }, [])

    useEffect(() => {
        const intervalId = setInterval(() => {
            const timestamp = lastCompletedTimestamp ? lastCompletedTimestamp + frequency : Date.now();
            if (lastCompletedTimestamp) {
                setIsLoading(false);
            };
            const isOverdue = isBefore(timestamp, Date.now());
            const distance = intervalToDuration(
                isOverdue
                    ? { start: timestamp, end: Date.now() }
                    : { start: Date.now(), end: timestamp })
            setStatus({ isOverdue, distance });
        }, 1000)
        return () => {
            clearInterval(intervalId);
        };
    }, [lastCompletedTimestamp]);

    const scheduleNotification = async () => {
        confettiRef.current?.start();
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        let pushNotificationId;
        const result = await registerForPushNotificationsAsync();
        console.log("Permission: ", result);
        if (result === "granted") {
            pushNotificationId = await Notifications.scheduleNotificationAsync({
                content: {
                    title: "The sprint is done! 📨",
                },
                trigger: {
                    type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
                    seconds: frequency / 1000,
                },
            });
        } else {
            if (Device.isDevice) {
                Alert.alert(
                    "Unable to schedule notification",
                    "Enable the notifications permission for Expo Go in settings",
                );
            }
        }
        if (countdownState?.currentNotificationId) {
            await Notifications.cancelScheduledNotificationAsync(countdownState?.currentNotificationId);
        }

        const newCountdownState: PersistedCountdownState = {
            currentNotificationId: pushNotificationId,
            completedAtTimeStamps: countdownState
                ? [Date.now(), ...countdownState.completedAtTimeStamps]
                : [Date.now()]
        }
        setCountdownState(newCountdownState);
        await saveToStorage(countdownStorageKey, newCountdownState);
    };

    if (isLoading) {
        return (
            <View style={styles.activityIndicatorContainer}>
                <ActivityIndicator />
            </View>
        )
    }
    return (
        <View style={[styles.container, status.isOverdue ? styles.containerLate : undefined]}>
            {status.isOverdue ? (
                <Text style={[styles.heading, status.isOverdue ? styles.whiteText : undefined]}>Sprint time elapsed</Text>
            ) : (
                <Text style={[styles.heading, status.isOverdue ? styles.whiteText : undefined]}>Sprint ending is due in...</Text>
            )}
            <View style={styles.row}>
                <TimeSegment unit="Days" number={status.distance.days ?? 0} textStyle={status.isOverdue ? styles.whiteText : undefined} />
                <TimeSegment unit="Hours" number={status.distance.hours ?? 0} textStyle={status.isOverdue ? styles.whiteText : undefined} />
                <TimeSegment unit="Minutes" number={status.distance.minutes ?? 0} textStyle={status.isOverdue ? styles.whiteText : undefined} />
                <TimeSegment unit="Seconds" number={status.distance.seconds ?? 0} textStyle={status.isOverdue ? styles.whiteText : undefined} />
            </View>
            <TouchableOpacity
                onPress={scheduleNotification}
                style={styles.button}
                activeOpacity={0.8}
            >
                <Text style={styles.buttonText}>The Sprint is done!</Text>
            </TouchableOpacity>
            <ConfettiCannon 
            ref={confettiRef}
            count={50}
            origin={{ x:width / 2, y:-20 }}
            autoStart={false}
            fadeOut
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    containerLate: {
        backgroundColor: theme.colorRed,
    },
    activityIndicatorContainer: {
        backgroundColor: theme.colorWhite,
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    text: {
        fontSize: 24,
    },
    button: {
        backgroundColor: theme.colorBlack,
        padding: 12,
        borderRadius: 6,
    },
    buttonText: {
        color: "#fff",
        fontWeight: "bold",
        textTransform: "uppercase",
        letterSpacing: 1,
    },
    row: {
        flexDirection: "row",
        marginBottom: 24,
    },
    heading: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 24,
    },
    whiteText: {
        color: theme.colorWhite,
    },

});