<script setup lang="ts">
// Not given on the 404 page, which already offers all three languages.
defineProps<{ alternates?: Alternate[] }>()
const { t, locale } = useI18n()
const localePath = useLocalePath()
const site = useSiteConfig()
const nav = computed(() => useAppConfig().navigation[locale.value])
</script>

<template>
  <footer class="site-footer">
    <div class="page-width footer-columns">
      <div>
        <h2>{{ t('footer.site') }}</h2>
        <nav
          id="footer-site"
          :aria-label="t('footer.site')"
        >
          <ul>
            <li>
              <NuxtLink :to="localePath('/')">
                {{ t('a11y.home') }}
              </NuxtLink>
            </li>
            <li
              v-for="link in nav?.main ?? []"
              :key="link.path"
            >
              <NuxtLink :to="link.path">
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </nav>
      </div>
      <div>
        <h2>{{ t('footer.about') }}</h2>
        <nav :aria-label="t('a11y.footerMenu')">
          <ul>
            <li
              v-for="link in nav?.footer ?? []"
              :key="link.path"
            >
              <NuxtLink :to="link.path">
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </nav>
      </div>
      <div v-if="alternates">
        <h2>{{ t('footer.languages') }}</h2>
        <LanguageSwitcher :alternates="alternates" />
      </div>
      <div>
        <h2>{{ t('footer.follow') }}</h2>
        <ul>
          <li>
            <a :href="`/feed/${locale}.xml`">{{ t('blog.feed') }}</a>
          </li>
        </ul>
      </div>
    </div>
    <div class="footer-legal">
      <p class="page-width">
        © {{ new Date().getFullYear() }} {{ site.name }}
      </p>
    </div>
  </footer>
</template>
