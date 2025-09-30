import { useState, useContext, useEffect, useRef } from 'react';
import { View, ScrollView, KeyboardAvoidingView, Platform, ImageBackground, TouchableOpacity } from 'react-native';
import { Button, Input, Card, Text } from '@ui-kitten/components';
import { JournalContext } from '../context/JournalContext';
import { getToday } from '../utils/date';
import { journalScreenStyles as styles } from '../styles/JournalScreenStyles';

const JournalScreen = ({ navigation }) => {
  const { entries, saveEntry } = useContext(JournalContext);
  const today = getToday();
  const [text, setText] = useState('');
  const scrollRef = useRef(null);

  useEffect(() => {
    const entryForToday = entries[today];
    setText(entryForToday || '');
  }, [entries, today]);

  const entryExistsForToday = !!entries[today];
  const buttonText = entryExistsForToday ? 'Update Today’s Entry' : 'Add Journal Entry';

  const handleSave = () => {
    if (!text.trim()) {
      setText(entries[today]);
      return;
    }
    saveEntry(today, text);

    // Clear input after saving/updating today's entry
    // setText('');

    // Scroll to bottom to show all entries
    setTimeout(() => {
      scrollRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  const handleClear = () => {
    setText('');
  };

  return (
    <ImageBackground
      source={require('../../assets/images/background-img-astro.jpg')}
      style={{ flex: 1 }}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1 }}
        >
          <ScrollView ref={scrollRef} contentContainerStyle={{ paddingBottom: 20 }}>
            <Card style={styles.card}>
              <Text style={styles.journalHeader}>Journal for {today}</Text>
              <Input
                label={() => <Text style={styles.labelStyle}>What is on your mind...</Text>}
                value={text}
                onChangeText={setText}
                multiline
                placeholder='Today, I did ...'
                textStyle={{ minHeight: 150, color: "#fff" }}
                style={styles.input}
              />

              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 }}>
                <Button onPress={handleSave} style={[styles.journalButton, { flex: 1, marginRight: 8 }]}>
                  <Text style={styles.journalButtonText}>{buttonText}</Text>
                </Button>
                <Button onPress={handleClear} style={[styles.clearButton, { flex: 1, marginLeft: 8, backgroundColor: '#555' }]}>
                  <Text style={styles.journalButtonText}>Clear</Text>
                </Button>
              </View>
            </Card>

            {/* All Entries */}
            <View style={styles.listContainer}>
              <Text style={styles.listHeader}>All Entries</Text>
              {Object.keys(entries).length > 0 ? (
                Object.entries(entries)
                  .sort(([dateA], [dateB]) => new Date(dateB) - new Date(dateA))
                  .map(([date, entry]) => (
                    <Card key={date} style={styles.entryCard}>
                      <Text style={styles.entryDate}>{date}</Text>
                      <Text style={styles.journalEntry}>{entry}</Text>
                    </Card>
                  ))
              ) : (
                <Text style={{ color: "#ccc", fontStyle: "italic" }}>
                  No entries yet. Start journaling today!
                </Text>
              )}
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </View>
    </ImageBackground>
  );
};

export default JournalScreen;
