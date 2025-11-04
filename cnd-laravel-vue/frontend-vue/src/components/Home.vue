<template>
  <div>
    <h2>Consulta CND</h2>
    <input v-model="cnpj" placeholder="CNPJ" />
    <select v-model="prefeitura">
      <option value="sao_paulo">São Paulo</option>
      <option value="curitiba">Curitiba</option>
      <option value="porto_alegre">Porto Alegre</option>
    </select>
    <button @click="consultar">Consultar</button>

    <div v-if="resultado" style="margin-top:20px;">
      <p><b>Status:</b> {{ resultado.status }}</p>
      <p><b>Mensagem:</b> {{ resultado.mensagem }}</p>
      <a v-if="resultado.arquivo_cnd" :href="resultado.arquivo_cnd" target="_blank">Baixar PDF</a>
    </div>

    <div style="margin-top:20px;">
      <router-link to="/history">Ver histórico</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'
const cnpj = ref('')
const prefeitura = ref('sao_paulo')
const resultado = ref(null)

async function consultar(){
  try{
    const res = await axios.post('/api/cnd/' + prefeitura.value, { cnpj: cnpj.value })
    resultado.value = res.data
  }catch(e){
    alert('Erro na consulta')
  }
}
</script>
