import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from "react-native";
import { useState } from "react";

export default function TodoList() {
    const [tasks, setTasks] = useState([]);
    const [text, setText] = useState("");
    const [filter, setFilter] = useState("all");
    const filtered = tasks.filter(t =>
        filter === "all" ? true : filter === "done" ? t.completed : !t.completed
    );
    return (
        <View style={{ paddingLeft: 20, paddingTop: 20, paddingRight: 40, flex: 1 }}>
            <Text style={styles.title}>TodoList</Text>
            <TextInput
                style={styles.input}
                value={text}
                onChangeText={setText}
                placeholder="Nouvelle tâche"
            />
            <TouchableOpacity
                style={styles.addBtn}
                onPress={() => {
                    if (!text) return;
                    setTasks([...tasks, { id: Date.now(), name: text, completed: false }]);
                    setText("");
                }}
            >
                <Text style={styles.addText}>Ajouter</Text>
            </TouchableOpacity>
            <Text style={{ marginVertical: 5 }}> Filtrer par</Text>
            <View style={styles.filters}>
                <Text style={styles.Btn} onPress={() => setFilter("all")}>Tous</Text>
                <Text style={styles.Btn} onPress={() => setFilter("done")}>Faits</Text>
                <Text style={styles.Btn} onPress={() => setFilter("todo")}>Non faits</Text>
            </View>
            <FlatList
                style={{ marginTop: 10, flex: 1 }}              
                contentContainerStyle={{ paddingBottom: 700 }}     
                data={filtered}
                keyExtractor={i => i.id.toString()}
                renderItem={({ item }) => (
                    <View style={styles.task}>
                        <TouchableOpacity
                            style={[styles.checkbox, item.completed && styles.checked]}
                            onPress={() =>
                                setTasks(tasks.map(t =>
                                    t.id === item.id ? { ...t, completed: !t.completed } : t
                                ))
                            }
                        />

                        <Text style={[styles.taskText, item.completed && styles.done]}>
                            {item.name}
                        </Text>

                        <Text
                            style={styles.edit}
                            onPress={() => {
                                setText(item.name);
                                setTasks(tasks.filter(t => t.id !== item.id));
                            }}
                        >
                            MODIFIER
                        </Text>

                        <Text
                            style={styles.delete}
                            onPress={() => setTasks(tasks.filter(t => t.id !== item.id))}
                        >
                            SUPPRIMER
                        </Text>
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    title: { fontSize: 22, marginBottom: 10, paddingVertical: 10 },

    input: {
        borderWidth: 1,
        padding: 8,
        marginBottom: 10,
        borderRadius: 5
    },

    addBtn: {
        backgroundColor: "#4CAF50",
        padding: 10,
        alignItems: "center",
        borderRadius: 5
    },
    addText: { color: "white", fontWeight: "bold" },

    filters: {
        flexDirection: "row",
        justifyContent: "start",
        gap: 10,
        marginVertical: 10,
    },

    task: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 10,
        backgroundColor: "#f0f0f0",
        padding: 10,
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 5,
    },

    checkbox: {
        width: 20,
        height: 20,
        borderWidth: 1,
        marginRight: 8
    },
    checked: {
        backgroundColor: "green"
    },

    taskText: { flex: 1 },

    done: {
        textDecorationLine: "line-through",
        color: "gray"
    },

    edit: { color: "blue", marginHorizontal: 5 },
    delete: { color: "red" },

    Btn: {
        backgroundColor: "#2196F3",
        color: "white",
        padding: 5,
        borderRadius: 3
    },

});