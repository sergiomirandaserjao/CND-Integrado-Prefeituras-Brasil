import React, { useState } from 'react';
import { View, TextInput, Button, Text, Picker, Alert, Linking } from 'react-native';

export default function App() {
  const [cnpj, setCnpj] = useState('');
  const [cidade, setCidade] = useState('sao_paulo');
  const [resultado, setResultado] = useState(null);

  const consultar = async () => {
    try {
      const resp = await fetch(`http://localhost:3001/api/cnd/${cidade}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cnpj })
      });
      const data = await resp.json();
      setResultado(data);
    } catch (err) {
      console.error(err);
      Alert.alert('Erro', 'Falha ao consultar CND');
    }
  };

  const baixarPDF = () => {
    if (resultado?.pdf_url) {
      Linking.openURL(resultado.pdf_url);
    } else {
      Alert.alert('PDF não disponível');
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>Consulta CND</Text>

      <Picker
        selectedValue={cidade}
        onValueChange={(itemValue) => setCidade(itemValue)}
      >
        <Picker.Item label="São Paulo" value="sao_paulo" />
        <Picker.Item label="Curitiba" value="curitiba" />
        <Picker.Item label="Porto Alegre" value="porto_alegre" />
      </Picker>

      <TextInput
        placeholder="CNPJ"
        value={cnpj}
        onChangeText={setCnpj}
        style={{ borderWidth: 1, marginBottom: 10, padding: 5 }}
      />

      <Button title="Consultar" onPress={consultar} />

      {resultado && (
        <View style={{ marginTop: 20 }}>
          <Text>Status: {resultado.status}</Text>
          <Button title="Baixar PDF" onPress={baixarPDF} disabled={!resultado.pdf_url} />
        </View>
      )}
    </View>
  );
}
