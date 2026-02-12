import React, { useState, useEffect } from 'react';
import { Text, View, FlatList, StyleSheet } from 'react-native';
import { concerts } from './Formulaire';

type Concert = {
  titre: string;
  note: string;
  date: string;
};

export default function ConcertComponent() {
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRefreshKey(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const renderConcert = ({ item }: { item: Concert }) => (
    <View style={styles.concertCard}>
      <Text style={styles.titre}>{item.titre}</Text>
      <Text style={styles.note}>Note : {item.note}</Text>
      <Text style={styles.date}>Date : {item.date}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>
        Mes Concerts ({concerts.length})
      </Text>
      
      {concerts.length === 0 ? (
        <Text style={styles.empty}>Aucun concert enregistré</Text>
      ) : (
        <FlatList
          data={concerts as Concert[]}  
          renderItem={renderConcert}
          keyExtractor={(item, index) => index.toString()}
          extraData={refreshKey}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  empty: {
    textAlign: 'center',
    fontSize: 16,
    marginTop: 50,
  },
  concertCard: {
    backgroundColor: 'white',
    padding: 15,
    marginVertical: 5,
    borderRadius: 8,
    elevation: 2,
  },
  titre: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  note: {
    fontSize: 16,
    marginBottom: 3,
  },
  date: {
    fontSize: 14,
    color: '#666',
  },
});
