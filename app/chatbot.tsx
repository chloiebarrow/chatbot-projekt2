import { useState } from 'react';
import { View, Text, TextInput, Pressable, FlatList, StyleSheet } from 'react-native';

type Message = {
  id: string;
  sender: 'bot' | 'user';
  text: string;
};

export default function ChatbotScreen() {

  const [messages, setMessages] = useState<Message[]>([
    { id: '1', sender: 'bot', text: 'Hej! Jeg er Mr Beacon 🤖 Hvordan kan jeg hjælpe?' }
  ]);

  const [input, setInput] = useState('');

  async function fetchReply(message: string) {
    try {

      //indsæt rigtige API her:
      const response = await fetch("http://192.168.1.25:3000/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: message
        })
      });

      const data = await response.json();

      return data.reply;

    } catch (e) {
      console.log(e);
      return "Server fejl.";
    }
  }

  //tjekker input ikke er tom
  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      sender: "user",
      text: input
    };

    setMessages(prev => [...prev, userMessage]);

    const reply = await fetchReply(input);

    const botMessage: Message = {
      id: (Date.now() + 1).toString(),
      sender: "bot",
      text: reply
    };

    setMessages(prev => [...prev, botMessage]);

    setInput('');
  };

  return (
    <View style={styles.container}>

      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={item.sender === "bot" ? styles.botBubble : styles.userBubble}>
            <Text style={item.sender === "bot" ? styles.botText : styles.userText}>
              {item.text}
            </Text>
          </View>
        )}
      />

      <View style={styles.inputContainer}>

        <TextInput
          value={input}
          onChangeText={setInput}
          placeholder="Stil Mr Beacon et spørgsmål..."
          style={styles.input}
        />

        <Pressable onPress={handleSend} style={styles.sendButton}>
          <Text style={styles.buttonText}>Send</Text>
        </Pressable>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  botBubble: {
    backgroundColor: '#e0f7fa',
    padding: 10,
    borderRadius: 10,
    marginVertical: 4,
    alignSelf: 'flex-start',
  },
  userBubble: {
    backgroundColor: '#1D3D47',
    padding: 10,
    borderRadius: 10,
    marginVertical: 4,
    alignSelf: 'flex-end',
  },
  botText: {
    color: '#000'
  },
  userText: {
    color: '#fff'
  },
  inputContainer: {
    flexDirection: 'row',
    marginTop: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 8,
    padding: 8,
  },
  sendButton: {
    marginLeft: 8,
    backgroundColor: '#1D3D47',
    padding: 10,
    borderRadius: 8,
  },
  buttonText: {
    color: 'white',
  },
});