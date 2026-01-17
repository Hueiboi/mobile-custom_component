import { StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider ,useSafeAreaInsets } from "react-native-safe-area-context";

function Square({color, text}) {
    const insets = useSafeAreaInsets();
    return(
        <View style={{paddingTop: insets.top, paddingBottom: insets.bottom}}>
            <View style={[styles.square, {backgroundColor: color}]}>
                <Text style={styles.text}>{text}</Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    square: {
        width: 300,
        height: 300,
        textAlign: 'center',
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        fontSize: 20,
        fontWeight: 'bold',
    }
})

export default () => {
    return (
        <SafeAreaProvider>
            <Square color="lightblue" text="Hello, World!" />
        </SafeAreaProvider>
    )
}