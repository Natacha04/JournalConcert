import React, { useState } from 'react';
import { ScrollView, StyleSheet, Alert } from 'react-native';
import { TextInput, Button, Title, Card } from 'react-native-paper';

export let concerts: { titre: string, note: string, date: string }[] = [];

export default function Formulaire() {
  const [titre, setTitre] = useState('');
  const [note, setNote] = useState('');
  const [date, setDate] = useState(new Date().toLocaleDateString('fr-FR'));

  const handleSubmit = () => {
    console.log('Concert:', titre, note, date);
    
    concerts.push({ titre, note, date });
    
     Alert.alert(
    'Concert enregistré !', 
    `Groupe & Lieu : ${titre}\n Note : ${note}\n Date : ${date}`
  );
    
    setTitre('');
    setNote('');
    setDate(new Date().toLocaleDateString('fr-FR')); 
  };

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.title}>Nouveau Concert</Title>
          <TextInput
            label="Groupe & Lieu"
            value={titre}
            onChangeText={setTitre}
            mode="outlined"
            style={styles.input}
          />
          <TextInput
            label="Note"
            value={note}
            onChangeText={setNote}
            mode="outlined"
            multiline
            numberOfLines={4}
            style={styles.textArea}
          />
          <TextInput
            label="Date du concert"
            value={date}
            onChangeText={setDate}
            mode="outlined"
            style={styles.textArea}
          />
          <Button 
            mode="contained" 
            onPress={handleSubmit}
            style={styles.button}
          >
            Enregistrer le concert
          </Button>
        </Card.Content>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  card: {
    margin: 20,
    elevation: 4,
  },
  title: {
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    marginBottom: 15,
  },
  textArea: {
    marginBottom: 20,
  },
  button: {
    marginTop: 10,
  },
});
