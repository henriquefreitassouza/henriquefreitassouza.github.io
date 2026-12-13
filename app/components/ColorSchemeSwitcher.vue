<script setup lang="ts">
// Light / dark / automatic choice. Native radio buttons: keyboard (arrows) and screen readers work with no extra ARIA.
// It needs JavaScript to apply a choice, so it stays hidden until the page is interactive; without JavaScript the
// palette simply follows the device setting.
const { t } = useI18n()
type Choice = 'auto' | 'light' | 'dark'
const choice = ref<Choice>('auto')
const ready = ref(false)
const choices: Choice[] = ['auto', 'light', 'dark']

onMounted(() => {
  const dataset = document.documentElement.dataset.colorScheme
  choice.value = dataset === 'light' || dataset === 'dark' ? dataset : 'auto'
  ready.value = true
})

function choose(value: Choice) {
  choice.value = value
  const root = document.documentElement
  try {
    if (value === 'auto') localStorage.removeItem('color-scheme')
    else localStorage.setItem('color-scheme', value)
  }
  catch {
    // Storage blocked: the choice still applies to this page.
  }
  if (value === 'auto') delete root.dataset.colorScheme
  else root.dataset.colorScheme = value
}
</script>

<template>
  <fieldset
    v-if="ready"
    class="color-scheme-switcher"
  >
    <legend class="visually-hidden">
      {{ t('colorScheme.legend') }}
    </legend>
    <label
      v-for="value in choices"
      :key="value"
    >
      <input
        type="radio"
        name="color-scheme"
        :value="value"
        :checked="choice === value"
        @change="choose(value)"
      >
      {{ t(`colorScheme.${value}`) }}
    </label>
  </fieldset>
</template>
