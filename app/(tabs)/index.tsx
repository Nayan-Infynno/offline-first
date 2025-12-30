import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import Book from "@/realm/model/book";
import { Ionicons } from "@expo/vector-icons";
import { useQuery, useRealm } from "@realm/react";
import React, { useState } from "react";
import {
  FlatList,
  Keyboard,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from "react-native";
import "react-native-get-random-values";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Realm from "realm";
const AnimatedPress = Animated.createAnimatedComponent(Pressable);

const Home = () => {
  const booksDetails = useQuery(Book);
  const insets = useSafeAreaInsets();
  const realm = useRealm();
  const [bookName, setBookName] = useState("");
  const scale = useSharedValue(1);

  const animatedScale = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Book Name"
          value={bookName}
          style={styles.input}
          onChangeText={setBookName}
        />
        <AnimatedPress
          style={[styles.button, animatedScale]}
          onPress={() => {
            if (bookName.trim() !== "") {
              realm.write(() => {
                realm.create("Book", {
                  _id: new Realm.BSON.ObjectId(),
                  name: bookName,
                });
              });
              setBookName("");
            }
          }}
          disabled={bookName.trim() === ""}
          onPressIn={() => {
            Keyboard.dismiss();
            scale.value = withSpring(0.95);
          }}
          onPressOut={() => {
            scale.value = withSpring(1);
          }}
        >
          <ThemedText style={styles.buttonText}>Add Book</ThemedText>
        </AnimatedPress>
      </View>
      <FlatList
        data={booksDetails}
        renderItem={({ item }) => (
          <ThemedView style={styles.textStyleContainer}>
            <ThemedText style={styles.textStyle}>{item.name}</ThemedText>
            <Ionicons
              name="trash-outline"
              size={24}
              color="red"
              onPress={() => {
                realm.write(() => {
                  realm.delete(item);
                });
              }}
            />
          </ThemedView>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  inputContainer: {
    padding: 16,
    flexDirection: "row",
    gap: 8,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 8,
  },
  button: {
    padding: 8,
    backgroundColor: "#007AFF",
    borderRadius: 8,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
  textStyleContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
  },
  textStyle: {
    borderBottomColor: "#ccc",
  },
});

export default Home;
