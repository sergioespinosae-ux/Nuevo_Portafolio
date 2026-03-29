<template>
  <div class="container py-4">
    <h1 class="mb-3">{{ msg }}</h1>
    <Timeline />
  </div>
</template>

<script>
import Timeline from './Timeline.vue'

export default {
  name: 'InicioSection',
  components: { Timeline },
  props: {
    msg: {
      type: String,
      default: ''
    }
  }
}
</script>

