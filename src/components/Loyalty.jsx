import React, { useState } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { FAB, Text } from 'react-native-paper';
import ChatView from './ChatView';

export default function App() {
  const [visible, setVisible] = useState(false);
  const [points, setPoints] = useState(0);

  const addPoint = () => {
    setPoints((prev) => (prev + 1 >= 10 ? 0 : prev + 1));
  };

  return (
    <View style={styles.container}>
      
      {/* TITLE */}
      <Text style={styles.title}>Señor Salsa Loyalty</Text>
      <Text style={styles.points}>Points: {points} / 10</Text>

      {visible && (
        <View style={styles.overlay}>
          
          <Pressable style={styles.backdrop} onPress={() => setVisible(false)} />

          <View style={styles.modal}>
            <Text style={styles.modalTitle}>Order Bot</Text>

            <ChatView onOrderComplete={addPoint} />

            <Text style={styles.dismiss} onPress={() => setVisible(false)}>
              Dismiss
            </Text>
          </View>
        </View>
      )}

      <View style={styles.fabWrapper}>
        <FAB icon="chat" onPress={() => setVisible(true)} />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 60,
  },

  title: {
    fontSize: 28,
    fontWeight: '600',
  },

  points: {
    marginTop: 10,
    fontSize: 18,
  },

  overlay: {
    position: 'fixed',   
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)',
    zIndex: 999,
  },

  backdrop: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },

  modal: {
    width: '500px',
    maxWidth: '90%',
    backgroundColor: '#e6dff0',
    borderRadius: 25,
    padding: 20,
  },

  modalTitle: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 10,
  },

  dismiss: {
    marginTop: 10,
    textAlign: 'right',
    color: '#6a5acd',
  },

  fabWrapper: {
    position: 'fixed',  
    bottom: 20,
    right: 20,
    zIndex: 1000,
  },
});