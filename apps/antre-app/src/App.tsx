import { useEffect, useState } from "react";
import { ActivityIndicator, Platform, Pressable, ScrollView, StatusBar, StyleSheet, Text, View } from "react-native";
import { fetchDemoArtwork, type ArtworkResult } from "./demo-artwork-client";

type ScreenState = ArtworkResult | { kind: "loading" };

const errorMessages = {
  "not-configured": "Set the local API address to connect to the demo.",
  "invalid-response": "The local API returned artwork data the app could not read.",
  unavailable: "The local artwork API is unavailable. Check that Art Voice is running and try again.",
};

export function App() {
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState<ScreenState>({ kind: "loading" });

  useEffect(() => {
    const controller = new AbortController();
    void fetchDemoArtwork(process.env.EXPO_PUBLIC_API_ORIGIN, controller.signal).then((result) => {
      if (!controller.signal.aborted) setState(result);
    });
    return () => controller.abort();
  }, [attempt]);

  function retry() {
    setState({ kind: "loading" });
    setAttempt((previous) => previous + 1);
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      contentInsetAdjustmentBehavior="automatic"
    >
      <StatusBar barStyle="dark-content" />
      <View style={styles.masthead}>
        <Text accessibilityRole="header" style={styles.brand}>Antre App</Text>
        <Text style={styles.muted}>Local demo · Synthetic data</Text>
      </View>

      {state.kind === "loading" ? (
        <View style={styles.loading} accessibilityLiveRegion="polite">
          <ActivityIndicator color="#36332b" />
          <Text style={styles.body}>Loading artwork…</Text>
        </View>
      ) : state.kind === "ready" ? (
        <View>
          <Text accessibilityRole="header" style={styles.title}>{state.data.artwork.title}</Text>
          <Text style={styles.muted}>{state.data.artwork.artistDisplayName}</Text>
          <Text style={styles.muted}>{state.data.artwork.medium}</Text>
          <Text style={[styles.body, styles.description]}>{state.data.artwork.description}</Text>
          <View style={styles.interpretation}>
            <Text accessibilityRole="header" style={styles.heading}>Simulated ACIE interpretation</Text>
            <Text style={styles.body}>{state.data.interpretation.text}</Text>
          </View>
        </View>
      ) : (
        <View accessibilityLiveRegion="polite">
          <Text accessibilityRole="header" style={styles.heading}>Artwork unavailable</Text>
          <Text style={styles.body}>{errorMessages[state.kind]}</Text>
          <Pressable
            accessibilityRole="button"
            style={({ pressed }) => [styles.retry, pressed && styles.retryPressed]}
            onPress={retry}
          >
            <Text style={styles.retryLabel}>Try again</Text>
          </Pressable>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f7f5ef" },
  content: {
    paddingHorizontal: 24,
    paddingTop: 24 + (Platform.OS === "android" ? (StatusBar.currentHeight ?? 0) : 0),
    paddingBottom: 48,
  },
  masthead: { gap: 5, paddingBottom: 14, marginBottom: 28, borderBottomWidth: 1, borderColor: "#d5cec2" },
  brand: { color: "#282520", fontSize: 17, fontWeight: "700" },
  muted: { color: "#655b50", fontSize: 15, lineHeight: 23 },
  loading: { flexDirection: "row", alignItems: "center", gap: 10 },
  title: { color: "#282520", fontFamily: Platform.OS === "ios" ? "Georgia" : "serif", fontSize: 40, marginBottom: 8 },
  heading: { color: "#282520", fontSize: 17, fontWeight: "700", marginBottom: 6 },
  body: { color: "#282520", fontSize: 16, lineHeight: 25 },
  description: { marginTop: 16 },
  interpretation: { borderTopWidth: 1, borderColor: "#d5cec2", marginTop: 24, paddingTop: 14 },
  retry: { alignSelf: "flex-start", marginTop: 16, paddingHorizontal: 20, paddingVertical: 13, backgroundColor: "#36332b" },
  retryPressed: { opacity: 0.8 },
  retryLabel: { color: "#ffffff", fontWeight: "600", fontSize: 16 },
});
