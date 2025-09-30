import { StyleSheet, Dimensions } from "react-native";

const { width } = Dimensions.get("window");
const cardWidth = (width - 60) / 3;

export const homeScreenStyles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    padding: 16,
  },
  header: {
    marginBottom: 20,
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FFD700",
    textAlign: "center",
  },
  headerDate: {
    fontSize: 18,
    color: "#EEE",
  },

  zodiacCard: {
    width: cardWidth,
    backgroundColor: "rgba(255,255,255,0.1)",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: "center",
  },
  zodiacCardSelected: {
    backgroundColor: "rgba(255,215,0,0.3)",
  },
  zodiacSymbol: {
    fontSize: 28,
    marginBottom: 8,
    color: "#FFD700",
  },
  zodiacName: {
    color: "#FFF",
    fontSize: 16,
  },

  horoscopeCard: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  horoscopeTitle: {
    fontSize: 24,
    fontWeight: "600",
    color: "#FFD166",
    marginBottom: 10,
  },
  horoscopeText: {
    fontSize: 16,
    color: "#E0E6ED",
    marginBottom: 6,
  },

  journalButton: {
    backgroundColor: "#8E2DE2",
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: "center",
    marginBottom: 20,
  },
  journalButtonText: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "bold",
  },
});
