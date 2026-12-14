<script setup lang="ts">
const { t, locale } = useI18n()
const localePath = useLocalePath()
const site = useSiteConfig()
const route = useRoute()
const links = computed(() => useAppConfig().navigation[locale.value]?.main ?? [])

// Below the wide-screen breakpoint the links sit in a menu opened by a button (click, Enter or Space; never hover).
// Without JavaScript the button cannot work, so until the page hydrates a plain link to the footer menu takes its place.
const ready = ref(false)
const open = ref(false)
const toggle = useTemplateRef<HTMLButtonElement>('toggle')
onMounted(() => {
  ready.value = true
})
watch(() => route.fullPath, () => {
  open.value = false
})

function onEscape() {
  if (!open.value) return
  open.value = false
  toggle.value?.focus()
}
</script>

<template>
  <header
    class="site-header"
    @keydown.esc="onEscape"
  >
    <div class="site-header__bar">
      <NuxtLink
        :to="localePath('/')"
        class="site-brand"
      >
        {{ site.name }}
      </NuxtLink>
      <button
        v-if="ready"
        ref="toggle"
        type="button"
        class="menu-toggle"
        aria-controls="site-menu"
        :aria-expanded="open"
        @click="open = !open"
      >
        {{ t('a11y.menu') }}
      </button>
      <a
        v-else
        class="menu-toggle"
        href="#footer-site"
      >{{ t('a11y.menu') }}</a>
      <nav
        id="site-menu"
        class="site-nav"
        :data-open="open || undefined"
        :aria-label="t('a11y.mainMenu')"
      >
        <ul>
          <li
            v-for="link in links"
            :key="link.path"
          >
            <NuxtLink
              :to="link.path"
              class="nav-link"
            >
              {{ link.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>
