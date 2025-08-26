import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    container: {
        backgroundColor: "#01A6B3",
        padding: 10,
        width: "80%",
        alignItems: "center",
        justifyContent: "center",
        alignSelf: "center",
        borderRadius: 8,
    },
    button: {
        flexDirection: "row",
        // alignItems: "center",
        // justifyContent: "center",
        // padding: 12,
        // borderRadius: 8,
    },
    buttonText: {
        color: "#fff",
        fontWeight: "bold",
        fontStyle: "italic",
    },
    icon: {
        marginRight: 10,
    },
});

export default styles;
