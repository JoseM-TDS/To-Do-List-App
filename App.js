import { StyleSheet, Text, View } from "react-native";
import Task from "./components/task";

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.wrapper}>
        <Text style={styles.title}>List of Items To-Do!</Text>
        <View styles={styles.items}>
          <Task text={"Task #1"} />
          <Task text={"Task #2"} />
          <Task text={"Task #3"} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E8EAED",
  },
  wrapper: {
    paddingTop: 60,
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
  items: {
    marginTop: 20,
  },
});
