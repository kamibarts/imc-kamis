import { useState } from "react";
import { Text, View, Button } from "react-native";
import { StyleSheet } from "react-native";
import { TextInput } from "react-native-gesture-handler";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "#e0f7fa", // azul claro
  },
  title: {
    fontSize: 22,
    color: "#898a8aff", // verde escuro
    fontWeight: "bold",
  },
  text: {
    fontSize: 20,
    color: "#004d40", // verde mais escuro
  },
  input: {
    width: "80%",
    borderWidth: 2,
    padding: 10,
    borderRadius: 8,
    backgroundColor: "#ffffff"
  },
  button: {
    marginVertical: 10,
    backgroundColor: "#00838f"
  },
  imcResult: {
    fontSize: 18,
    color: "#159ad8ff", // laranja
    marginTop: 10,
    fontWeight: "bold"
  }
});

export default function Index() {
  // IMC
  const [peso, setPeso] = useState("");
  const [altura, setAltura] = useState("");
  const [resultadoIMC, setResultadoIMC] = useState("");

  const calcularIMC = () => {
    const pesoNum = parseFloat(peso.replace(",", "."));
    const alturaNum = parseFloat(altura.replace(",", "."));
    if (!pesoNum || !alturaNum) {
      setResultadoIMC("Preencha peso e altura corretamente.");
      return;
    }
    const imc = pesoNum / (alturaNum * alturaNum);
    let classificacao = "";
    if (imc < 18.5) {
      classificacao = "Abaixo do peso";
    } else if (imc < 24.9) {
      classificacao = "Peso normal";
    } else if (imc < 29.9) {
      classificacao = "Sobrepeso";
    } else if (imc < 34.9) {
      classificacao = "Obesidade grau I";
    } else if (imc < 39.9) {
      classificacao = "Obesidade grau II";
    } else {
      classificacao = "Obesidade grau III";
    }
    setResultadoIMC(`Seu IMC é ${imc.toFixed(2)} e você está classificado como ${classificacao}.`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Peso:</Text>
      <TextInput
        placeholder="Digite seu peso (kg)"
        style={styles.input}
        value={peso}
        onChangeText={setPeso}
        keyboardType="numeric"
      />
      <Text style={styles.title}>Altura:</Text>
      <TextInput
        placeholder="Digite sua altura (m)"
        style={styles.input}
        value={altura}
        onChangeText={setAltura}
        keyboardType="numeric"
      />
      <Button
        title="Calcular IMC"
        color="#d84315"
        onPress={calcularIMC}
      />
      {resultadoIMC !== "" && (
        <Text style={styles.imcResult}>{resultadoIMC}</Text>
      )}
    </View>
  );
}