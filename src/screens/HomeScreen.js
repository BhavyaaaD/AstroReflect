import { useState, useEffect, useRef } from "react";
import { View, Text, ScrollView, ImageBackground, TouchableOpacity, FlatList } from "react-native";
import { homeScreenStyles as styles } from "../styles/HomeScreenStyles";
import { getToday } from "../utils/date";
import { ZODIAC_SIGNS_ENUM, ZODIAC_SYMBOLS_ENUM } from "../utils/Constants";
import { default as sandboxApiResponse } from "../utils/zodiacSandboxResponse.json";

const zodiacSigns = Object.keys(ZODIAC_SIGNS_ENUM);

export default function HomeScreen({ navigation }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [horoscope, setHoroscope] = useState(null);
  const [loading, setLoading] = useState(true);

  const scrollRef = useRef(null);
  const horoscopeRef = useRef(null);
  const today = getToday();

  useEffect(() => {
    setLoading(true);
    const sign = ZODIAC_SIGNS_ENUM[selectedIndex];
    setHoroscope(sandboxApiResponse.response[sign]);
    setLoading(false);

    // Auto scroll to horoscope card
    setTimeout(() => {
      if (horoscopeRef.current && scrollRef.current) {
        horoscopeRef.current.measureLayout(
          scrollRef.current,
          (x, y) => {
            scrollRef.current.scrollTo({ y: y, animated: true });
          },
          (error) => console.log("measureLayout error:", error)
        );
      }
    }, 100);
  }, [selectedIndex]);

  const renderZodiacCard = ({ item, index }) => {
    const sign = ZODIAC_SIGNS_ENUM[item];
    const symbol = ZODIAC_SYMBOLS_ENUM[item];
    const isSelected = index === selectedIndex;
    return (
      <TouchableOpacity
        style={[styles.zodiacCard, isSelected && styles.zodiacCardSelected]}
        onPress={() => setSelectedIndex(index)}
      >
        <Text style={styles.zodiacSymbol}>{symbol}</Text>
        <Text style={styles.zodiacName}>{sign}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <ImageBackground
      source={require("../../assets/images/background-img-astro.jpg")}
      style={{ flex: 1 }}
    >
      <View style={styles.overlay}>
        <ScrollView ref={scrollRef} contentContainerStyle={{ paddingBottom: 20 }}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Daily Horoscope</Text>
            <Text style={styles.headerDate}>{today}</Text>
          </View>

          {/* Zodiac Grid */}
          <FlatList
            data={zodiacSigns}
            renderItem={renderZodiacCard}
            keyExtractor={(item) => item}
            numColumns={3}
            columnWrapperStyle={{ justifyContent: "space-between" }}
            scrollEnabled={false} // prevent nested scroll
            contentContainerStyle={{ marginBottom: 20 }}
          />

          {/* Horoscope Card */}
          <View ref={horoscopeRef} style={styles.horoscopeCard}>
            {loading ? (
              <Text style={styles.horoscopeText}>Loading...</Text>
            ) : (
              <>
                <Text style={styles.horoscopeTitle}>
                  {ZODIAC_SIGNS_ENUM[zodiacSigns[selectedIndex]]} Horoscope
                </Text>
                <Text style={styles.horoscopeText}>
                  {horoscope.description}
                </Text>
                <Text style={styles.horoscopeText}>
                  Born between {horoscope.date_range} | Mood: {horoscope.mood}
                </Text>
                <Text style={styles.horoscopeText}>
                  Compatible with: {horoscope.compatibility}
                </Text>
                <Text style={styles.horoscopeText}>
                  Lucky Color: {horoscope.color} | Lucky Number: {horoscope.lucky_number}
                </Text>
                <Text style={styles.horoscopeText}>
                  Lucky Time: {horoscope.lucky_time}
                </Text>
              </>
            )}
          </View>

          {/* Journal Button */}
          <TouchableOpacity
            style={styles.journalButton}
            onPress={() => navigation.navigate("Journal")}
          >
            <Text style={styles.journalButtonText}>Write Today's Journal ✍️</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </ImageBackground>
  );
}
