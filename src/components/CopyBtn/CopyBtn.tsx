import React, { useState } from "react";
import { Text, Pressable } from "react-native";
import { styles } from "./CopyBtnStyle";
import { TextInput } from "../TextInput/TextInput";
import generatePass from "../../services/password-service";
import * as Clipboard from "expo-clipboard";

export function CopyBtn() {
  const [pass, setPass] = useState("");

  function handleGenerateButton() {
    let generateToken = generatePass();
    setPass(generateToken);
  }

  function handleCopyButton() {
    Clipboard.setStringAsync(pass);
  }

  return (
    <>
      <TextInput pass={pass} />

      <Pressable onPress={handleGenerateButton}>
        <Text style={styles.copyBtn}>🔃 Gerar</Text>
      </Pressable>

      <Pressable onPress={handleCopyButton}>
        <Text style={styles.copyBtn}>🔗 Copiar</Text>
      </Pressable>
    </>
  );
}
