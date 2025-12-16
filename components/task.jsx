import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import { Ionicons } from "@expo/vector-icons"
import { useState } from 'react'

const Task = (props) => {
    const [complete, setComplete] = useState(null)

    const toggleCompleted = () => {
        setComplete((prev) => !prev)
    }

    return (
        <View style={styles.item}>
            <View style={styles.left}>
                <TouchableOpacity style={styles.checkbox} onPress={toggleCompleted}>
                    <Ionicons name={complete ? "checkbox-outline" : "checkbox"} size={24} />
                </TouchableOpacity>
                <Text style={styles.itemText}>{props.text}</Text>
            </View>
            <TouchableOpacity style={styles.trash} onPress={props.onPress}>
                <Ionicons name="trash" size={24} color={"#CC0000"} />
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    item: {
        backgroundColor: "#FFF",
        padding: 15,
        borderRadius: 10,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 20,
    },
    left: {
        flexDirection: "row",
        alignItems: "center",
        flexWrap: "wrap",
    },
    checkbox: {
        marginRight: 15,
    },
    itemText: {
        maxWidth: "80%"
    },
    trash: {
        justifyContent: "center",
    }
})

export default Task
