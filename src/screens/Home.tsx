import React from "react";
import { View, StyleSheet } from "react-native";
import { Logo } from "../components/Logo/Logo";
import { CopyBtn } from "../components/CopyBtn/CopyBtn";

const Home = () => {
  return (
    <View style={styles.home}>
      <View>
        <Logo />
      </View>
      <View style={styles.container}>
        <CopyBtn />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  home: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#222",
  },
  container: {
    width: "100%",
    marginTop: -20,
  },
});

export default Home;
