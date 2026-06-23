import React from "react";
import { Text, Image } from "react-native";
import { styles } from "./LogoStyle";
import logo from "../../../assets/Lock.png";

export function Logo() {
  return (
    <>
      <Text style={styles.title}>Pass Generator</Text>
      <Image source={logo} style={styles.logo} />
    </>
  );
}
