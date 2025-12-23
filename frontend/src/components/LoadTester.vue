<template>
  <div>
    <div style="margin-bottom:12px;">
      <label>Количество запросов: </label>
      <input v-model.number="requestsCount" type="number" min="1" />
    </div>

    <div style="margin-bottom:12px;">
      <label>Задержка между запросами (ms): </label>
      <input v-model.number="delayMs" type="number" min="0" />
    </div>

    <div style="margin-bottom:12px;">
      <label>Limit (на запрос): </label>
      <input v-model.number="limit" type="number" min="1" />
      <label style="margin-left:8px">Offset: </label>
      <input v-model.number="offset" type="number" min="0" />
    </div>

    <button @click="start" :disabled="running">Старт нагрузочного теста</button>
    <button @click="stop" :disabled="!running" style="margin-left:8px">Стоп</button>

    <div style="margin-top:16px;">
      <div>Отправлено: {{ sent }}</div>
      <div>Успешно: {{ success }}</div>
      <div>Ошибки: {{ failed }}</div>
      <div>Прошло времени: {{ elapsed }} сек</div>
      <div>Среднее время ответа (успешные): {{ avgTime }} ms</div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import axios from 'axios';

const requestsCount = ref(200);
const delayMs = ref(10);
const limit = ref(50);
const offset = ref(0);

const running = ref(false);
const sent = ref(0);
const success = ref(0);
const failed = ref(0);
const startTs = ref(0);
const times = ref([]);

const elapsed = computed(() => {
  if (!startTs.value) return 0;
  return Math.floor((Date.now() - startTs.value) / 1000);
});

const avgTime = computed(() => {
  if (times.value.length === 0) return 0;
  return Math.round(times.value.reduce((a,b)=>a+b,0)/times.value.length);
});

let controller = { stop: false };

function sleep(ms){ return new Promise(r=>setTimeout(r, ms)); }

async function start(){
  running.value = true;
  sent.value = 0;
  success.value = 0;
  failed.value = 0;
  times.value = [];
  controller.stop = false;
  startTs.value = Date.now();

  for (let i=0;i<requestsCount.value;i++){
    if (controller.stop) break;
    sendOne(i).catch(()=>{});
    sent.value++;
    await sleep(delayMs.value);
  }

  running.value = false;
}

async function sendOne(i){
  const url = new URL(window.location.origin);
  url.hostname = window.location.hostname;
  url.port = window.location.port;
  url.pathname = '/api/items';
  url.searchParams.set('limit', limit.value);
  url.searchParams.set('offset', offset.value + i*limit.value);

  const t0 = Date.now();
  try{
    await axios.get(url.toString(), { timeout: 30000 });
    const dt = Date.now() - t0;
    times.value.push(dt);
    success.value++;
  }catch(e){
    failed.value++;
  }
}

function stop(){
  controller.stop = true;
  running.value = false;
}
</script>