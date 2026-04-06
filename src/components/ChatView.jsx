import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, View, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import MessageBubble from './MessageBubble';
import InputBar from './InputBar';
import { handleInput } from '../Order';

export default function ChatView({ onOrderComplete }) {
  const [messages, setMessages] = useState([]);
  const [inputBarText, setInputBarText] = useState('');
  const scrollViewRef = useRef(null);

  // Scroll helper
  const scrollToBottom = (animated = true) => {
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated });
    }, 100);
  };

  // Initial bot message
  useEffect(() => {
    const welcomeMessages = handleInput('');
    const formatted = welcomeMessages.map(msg => ({
      direction: 'left',
      text: msg
    }));
    setMessages(formatted);
  }, []);

  // Scroll when messages update
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = () => {
    if (inputBarText.trim().length === 0) return;

    // User message
    let newMessages = [
      ...messages,
      { direction: 'right', text: inputBarText }
    ];

    // Bot response
    const response = handleInput(inputBarText);

    response.forEach(msg => {
      newMessages.push({ direction: 'left', text: msg });
    });

    setMessages(newMessages);

    // ADD POINTS HERE
    if (inputBarText.toLowerCase().startsWith('y')) {
      onOrderComplete && onOrderComplete();
    }

    setInputBarText('');
  };

  return (
    <View style={styles.outer}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        
        {/* Messages */}
        <ScrollView
          ref={scrollViewRef}
          style={{ flex: 1 }}
          contentContainerStyle={{
            padding: 10,
            flexGrow: 1,
            justifyContent: 'flex-end'
          }}
          onContentSizeChange={() => scrollToBottom()}
        >
          {messages.map((msg, index) => (
            <MessageBubble
              key={index}
              direction={msg.direction}
              text={msg.text}
            />
          ))}
        </ScrollView>

        {/* Input at bottom */}
        <View style={{ padding: 10 }}>
          <InputBar
            onSendPressed={sendMessage}
            onSizeChange={() => scrollToBottom(false)}
            onChangeText={setInputBarText}
            text={inputBarText}
          />
        </View>

      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    flex: 1,
    backgroundColor: 'white',
  },
});