<script setup>
import { ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { usePollStore } from './stores/poll'
import PollForm from './components/PollForm.vue'
import PollResults from './components/PollResults.vue'
import BaseToast from './components/BaseToast.vue'

const pollStore = usePollStore()
const { voteSent } = storeToRefs(pollStore)
const showNotification = ref(false)

watch(voteSent, (hasVoted) => {
  if (!hasVoted) {
    return
  }

  showNotification.value = true
  setTimeout(() => {
    showNotification.value = false
  }, 3000)
})
</script>

<template>
  <main class="page">
    <BaseToast :show="showNotification" message="Seu voto foi enviado com sucesso" />

    <img
      class="brand-logo"
      src="https://igorsvp.com.br/assets/logo-Bv_XC7Gw.png"
      alt="Logo I2GO"
    />

    <div class="poll-wrapper">
      <PollForm v-if="!voteSent" />
      <PollResults v-else />
    </div>
  </main>
</template>
