<script setup lang="ts">
// Blog index: intro text from content/<locale>/blog/blog.md, then page 1 of the posts.
const page = await useContentPage('pages')
const { t } = useI18n()
const localePath = useLocalePath()
</script>

<template>
  <div>
    <SiteBreadcrumbs :items="[{ label: t('a11y.home'), to: localePath('/') }, { label: page.title }]" />
    <h1>{{ page.title }}</h1>
    <ContentRenderer :value="page" />
    <PostListing :page="1" />
  </div>
</template>
