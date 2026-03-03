import { View, StyleSheet } from "react-native";
import Header from "./src/component/Header";
import TodoList from "./src/component/TodoList";

export default function App() {
  return (
    <View style={styles.container}>
      <Header />
      <TodoList />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});