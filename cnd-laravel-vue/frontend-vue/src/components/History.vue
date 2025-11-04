<template>
  <div>
    <h2>Histórico</h2>
    <button @click="load">Atualizar</button>
    <table border="1" cellpadding="6" style="margin-top:10px;">
      <tr><th>ID</th><th>CNPJ</th><th>Prefeitura</th><th>Status</th><th>PDF</th></tr>
      <tr v-for="it in logs" :key="it.id">
        <td>{{ it.id }}</td>
        <td>{{ it.cnpj }}</td>
        <td>{{ it.prefeitura }}</td>
        <td>{{ it.status }}</td>
        <td v-if="it.arquivo_cnd"><a :href="it.arquivo_cnd" target="_blank">Ver</a></td>
      </tr>
    </table>
    <div style="margin-top:10px;"><router-link to="/">← Voltar</router-link></div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
const logs = ref([])

async function load(){
  try{
    const res = await axios.get('/api/logs')
    logs.value = res.data
  }catch(e){
    alert('Erro ao carregar histórico')
  }
}

onMounted(load)
</script>
