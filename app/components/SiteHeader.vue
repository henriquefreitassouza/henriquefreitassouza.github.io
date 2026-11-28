<script setup lang="ts">
defineProps<{ alternates: Alternate[] }>()
const { t, locale } = useI18n()
const localePath = useLocalePath()
const site = useSiteConfig()
const links = computed(() => useAppConfig().navigation[locale.value]?.main ?? [])
</script>

<template>
  <header class="site-header">
    <div class="site-header__bar">
      <NuxtLink
        :to="localePath('/')"
        class="site-brand"
      >
        {{ site.name }}
      </NuxtLink>
      <nav
        class="site-nav"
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
      <LanguageSwitcher :alternates="alternates" />
    </div>
  </header>
</template>
