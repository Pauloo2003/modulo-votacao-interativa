<script setup>
import { storeToRefs } from 'pinia'
import { usePollStore } from '../stores/poll'

const pollStore = usePollStore()
const { title, description, options, selectedOption, isSubmitting, canSubmit } = storeToRefs(pollStore)
const { submitVote } = pollStore
</script>

<template>
  <section class="card">
    <header class="card-header">
      <h1>{{ title }}</h1>
      <p>{{ description }}</p>
    </header>

    <form class="options" @submit.prevent="submitVote">
      <label
        v-for="option in options"
        :key="option.id"
        class="option"
        :class="{ selected: selectedOption === option.id }"
      >
        <input type="radio" name="vote" :value="option.id" v-model="selectedOption" />
        <span>{{ option.label }}</span>
      </label>

      <button class="primary-button" type="submit" :disabled="!canSubmit">
        {{ isSubmitting ? 'Enviando...' : 'Enviar voto' }}
      </button>
    </form>
  </section>
</template>
