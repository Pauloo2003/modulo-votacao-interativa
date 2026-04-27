<script setup>
import { storeToRefs } from 'pinia'
import { usePollStore } from '../stores/poll'

const pollStore = usePollStore()
const { totalVotes, results } = storeToRefs(pollStore)
const { restartVote } = pollStore
</script>

<template>
  <section class="card">
    <header class="card-header">
      <h2>Resultado consolidado</h2>
      <p>Total de votos: {{ totalVotes }}</p>
    </header>

    <ul class="results" aria-label="Resultado da votacao">
      <li v-for="item in results" :key="item.id" class="result-item">
        <div class="result-top">
          <strong>{{ item.label }}</strong>
          <span>{{ item.votes }} votos ({{ item.percentage.toFixed(1) }}%)</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill" :style="{ width: `${item.percentage}%` }"></div>
        </div>
      </li>
    </ul>

    <button class="secondary-button" type="button" @click="restartVote">Votar novamente</button>
  </section>
</template>
