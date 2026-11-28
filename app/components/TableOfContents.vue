<script setup lang="ts">
import type { PostsCollectionItem } from '@nuxt/content'

defineProps<{ links: NonNullable<PostsCollectionItem['body']['toc']>['links'] }>()
const { t } = useI18n()
const id = useId()
</script>

<template>
  <!-- Open by default; readers can fold it away. A heading inside <summary> is valid HTML. -->
  <details
    class="toc"
    open
  >
    <summary>
      <h2 :id="id">
        {{ t('post.toc') }}
      </h2>
    </summary>
    <nav :aria-labelledby="id">
      <ol>
        <li
          v-for="link in links"
          :key="link.id"
        >
          <a :href="`#${link.id}`">{{ link.text }}</a>
          <ol v-if="link.children?.length">
            <li
              v-for="child in link.children"
              :key="child.id"
            >
              <a :href="`#${child.id}`">{{ child.text }}</a>
            </li>
          </ol>
        </li>
      </ol>
    </nav>
  </details>
</template>
