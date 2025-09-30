import { StyleSheet } from "react-native";

export const journalScreenStyles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#1a1a2e", // dark cosmic background
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)', // semi-transparent dark overlay
    padding: 16,
  },
  card: {
    marginBottom: 20,
    borderRadius: 16,
    backgroundColor: "rgba(255,255,255,0.05)",
    padding: 10,
  },
  journalHeader: {
    fontSize: 24,
    fontWeight: "700",
    color: "#FFD700",
    marginBottom: 12,
  },
  labelStyle: {
    marginBottom: 8,
    color: "#ccc",
    fontSize: 16,
  },
  input: {
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 12,
    padding: 10,
    color: "#fff",
    fontSize: 16,
    textAlignVertical: "top",
  },
  journalButton: {
    marginTop: 12,
    backgroundColor: "#8E2DE2",
    borderRadius: 30,
    paddingVertical: 12,
    alignItems: "center",
  },
  journalButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
  listContainer: {
    marginTop: 24,
  },
  listHeader: {
    fontSize: 24,
    fontWeight: "600",
    color: "#FFD700",
    marginBottom: 12,
  },
  entryCard: {
    marginBottom: 12,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.05)",
    padding: 12,
  },
  entryDate: {
    color: "#FFD166",
    fontSize: 14,
    marginBottom: 6,
  },
  journalEntry: {
    color: "#E0E6ED",
    fontSize: 16,
  },
  clearButton: {
    marginTop: 12,
    borderRadius: 30,
    paddingVertical: 10,
    alignItems: "center",
  },
});
