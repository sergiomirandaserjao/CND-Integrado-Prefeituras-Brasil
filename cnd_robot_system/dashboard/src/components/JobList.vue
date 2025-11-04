<template>
  <div>
    <div style="margin-bottom:12px;">
      <button @click="load">Atualizar</button>
    </div>
    <table border="1" cellpadding="6" style="border-collapse:collapse;width:100%">
      <tr><th>ID</th><th>CNPJ</th><th>Prefeitura</th><th>Status</th><th>PDF</th><th>Captcha</th></tr>
      <tr v-for="j in jobs" :key="j.id">
        <td>{{ j.id }}</td>
        <td>{{ j.cnpj }}</td>
        <td>{{ j.prefeitura }}</td>
        <td>{{ j.status }}</td>
        <td>
          <a v-if="j.pdf_path" :href="absolute(j.pdf_path)" target="_blank">Baixar</a>
        </td>
        <td>
          <img v-if="j.captcha_img" :src="absolute(j.captcha_img)" style="max-width:200px"/>
        </td>
      </tr>
    </table>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'
const jobs = ref([])
function absolute(p){ if(!p) return null; return p.startsWith('http')?p:('http://localhost:3002/' + p.replace(/^\/+/,'')); }
async function load(){
  try{
    const res = await axios.get('/api/logs')
    jobs.value = res.data
  }catch(e){
    alert('Erro ao carregar logs')
  }
}
load()
</script>
