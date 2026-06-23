import React from "react";
import { View, TextInput as RNTextInput } from "react-native";
import { styles } from "./TextInputStyle";

interface TextInputProps {
  pass: string;
}

export function TextInput(props: TextInputProps) {
  return (
    <View>
      <RNTextInput
        placeholder="Senha"
        style={styles.passInput}
        value={props.pass}
      ></RNTextInput> 
    </View>
  );
}
