import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

export const usePollStore = defineStore('poll', () => {
  const title = ref('Votacao Interativa - Encontro Corporativo 2026')
  const description = ref(
    'Escolha o tema que voce considera mais relevante para o proximo ciclo de inovacao da empresa.',
  )
  const options = ref([
    { id: 'ia', label: 'Aplicacoes de IA no dia a dia corporativo', votes: 14 },
    { id: 'seguranca', label: 'Cultura de seguranca da informacao', votes: 9 },
    { id: 'produtividade', label: 'Automacao e produtividade de processos', votes: 11 },
    { id: 'lideranca', label: 'Lideranca colaborativa em times hibridos', votes: 7 },
  ])
  const selectedOption = ref('')
  const voteSent = ref(false)
  const isSubmitting = ref(false)

  const totalVotes = computed(() => options.value.reduce((acc, option) => acc + option.votes, 0))

  const results = computed(() =>
    options.value.map((option) => ({
      ...option,
      percentage: totalVotes.value === 0 ? 0 : (option.votes / totalVotes.value) * 100,
    })),
  )

  const canSubmit = computed(() => selectedOption.value && !isSubmitting.value && !voteSent.value)

  const submitVote = async () => {
    if (!canSubmit.value) return

    isSubmitting.value = true
    await new Promise((resolve) => setTimeout(resolve, 500))

    const target = options.value.find((option) => option.id === selectedOption.value)
    if (target) {
      target.votes += 1
    }

    voteSent.value = true
    isSubmitting.value = false
  }

  const restartVote = () => {
    selectedOption.value = ''
    voteSent.value = false
  }

  return {
    title,
    description,
    options,
    selectedOption,
    voteSent,
    isSubmitting,
    totalVotes,
    results,
    canSubmit,
    submitVote,
    restartVote,
  }
})
