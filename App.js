import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Image, FlatList, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ChatScreen() {
  const [messages, setMessages] = useState([
    { id: "1", text: "Olá!", time: "11:59 am", sender: "me" },
    { id: "2", text: "Oi!", time: "11:59 am", sender: "other" },
    { id: "3", text: "Algum ponto de referencia?", time: "11:59 am", sender: "me" },
    { id: "4", text: "Mercado", time: "11:59 am", sender: "other" },
    { id: "5", text: "Em frente ao mercado Cardoso", time: "11:59 am", sender: "other" },
    { id: "6", text: "Ok, obrigado", time: "11:59 am", sender: "me" },
  ]);

  const [input, setInput] = useState("");

  const renderItem = ({ item }) => (
    <View
      style={[
        styles.messageContainer,
        item.sender === "me" ? styles.myMessage : styles.otherMessage,
      ]}
    >
      <Text style={styles.messageText}>{item.text}</Text>
      <Text style={styles.messageTime}>{item.time}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity>
          <Ionicons name="arrow-back" size={28} color="red" />
        </TouchableOpacity>
        <Image
          source={{ uri: "https://png.pngtree.com/png-vector/20220814/ourmid/pngtree-black-and-white-illustration-of-a-vintage-tow-truck-or-wrecker-png-image_5860629.png" }} // Avatar fake
          style={styles.avatar}
        />
        <View>
          <Text style={styles.userName}>Bob Santos</Text>
          <Text style={styles.online}>Online</Text>
        </View>
      </View>

      {/* Data */}
      <View style={styles.dateContainer}>
        <Text style={styles.dateText}>Sábado, 18</Text>
      </View>

      {/* Chat */}
      <FlatList
        data={messages}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 10 }}
      />

      {/* Input */}
      <View style={styles.inputContainer}>
        <TouchableOpacity>
          <Ionicons name="happy-outline" size={28} color="#1E2A38" />
        </TouchableOpacity>
        <TextInput
          style={styles.input}
          placeholder="Digite uma mensagem..."
          value={input}
          onChangeText={setInput}
        />
        <TouchableOpacity>
          <Ionicons name="send" size={24} color="#1E2A38" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    backgroundColor: "#f0f0f0",
  },
  avatar: { width: 40, height: 40, borderRadius: 20, marginHorizontal: 10 },
  userName: { fontWeight: "bold", fontSize: 16 },
  online: { color: "green", fontSize: 12 },

  dateContainer: {
    alignSelf: "center",
    backgroundColor: "#1E2A38",
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 15,
    marginVertical: 10,
  },
  dateText: { color: "#fff", fontWeight: "bold" },

  messageContainer: {
    maxWidth: "70%",
    padding: 10,
    borderRadius: 10,
    marginVertical: 5,
  },
  myMessage: {
    backgroundColor: "#444",
    alignSelf: "flex-start",
  },
  otherMessage: {
    backgroundColor: "#222",
    alignSelf: "flex-end",
  },
  messageText: { color: "#fff", fontSize: 14 },
  messageTime: { fontSize: 10, color: "#ddd", marginTop: 5 },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    borderTopWidth: 1,
    borderColor: "#ddd",
  },
  input: {
    flex: 1,
    marginHorizontal: 10,
    backgroundColor: "#f9f9f9",
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 8,
  },
});
