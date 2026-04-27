<script setup>
defineProps({
  show: {
    type: Boolean,
    default: false,
  },
  message: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <Transition name="toast-fade">
    <div v-if="show" class="toast">{{ message }}</div>
  </Transition>
</template>

<style scoped>
.toast {
  background: #16a34a;
  color: #ffffff;
  border-radius: 10px;
  padding: 10px 14px;
  font-weight: 600;
  box-shadow: 0 8px 20px rgba(22, 163, 74, 0.25);
}

.toast-fade-enter-active,
.toast-fade-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.toast-fade-enter-from,
.toast-fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
