<script setup lang="ts">
import { ref } from 'vue'

interface DownloadItem {
  label: string
  url: string
  code?: string
}

defineProps<{
  name: string
  version?: string
  platform?: string
  updated?: string
  downloads: DownloadItem[]
}>()

const copiedIndex = ref<number | null>(null)

async function copyCode(code: string, idx: number) {
  try {
    await navigator.clipboard.writeText(code)
    copiedIndex.value = idx
    setTimeout(() => {
      if (copiedIndex.value === idx) copiedIndex.value = null
    }, 1800)
  } catch {
    // 忽略剪贴板权限异常
  }
}
</script>

<template>
  <div class="dl-card">
    <div class="dl-header">
      <div class="dl-title">{{ name }}</div>
      <div class="dl-badges">
        <span v-if="version" class="dl-badge">{{ version }}</span>
        <span v-if="platform" class="dl-badge">{{ platform }}</span>
        <span v-if="updated" class="dl-badge">更新：{{ updated }}</span>
      </div>
    </div>

    <div class="dl-list">
      <div v-for="(item, idx) in downloads" :key="idx" class="dl-row">
        <a :href="item.url" target="_blank" rel="noopener noreferrer" class="dl-btn">
          {{ item.label }}
        </a>
        <button
          v-if="item.code"
          type="button"
          class="dl-code-btn"
          @click="copyCode(item.code, idx)"
        >
          {{ copiedIndex === idx ? '已复制提取码' : `提取码：${item.code}（点此复制）` }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dl-card {
  margin: 20px 0;
  padding: 18px 20px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background-color: var(--vp-c-bg-soft);
}
.dl-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-bottom: 14px;
}
.dl-title {
  font-size: 16px;
  font-weight: 700;
  color: var(--vp-c-text-1);
}
.dl-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.dl-badge {
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 999px;
  background-color: var(--vp-c-default-soft);
  color: var(--vp-c-text-2);
}
.dl-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.dl-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}
.dl-btn {
  display: inline-block;
  padding: 7px 16px;
  border-radius: 8px;
  background-color: var(--vp-c-brand-1);
  color: #fff !important;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none !important;
  transition: opacity 0.2s;
}
.dl-btn:hover {
  opacity: 0.88;
}
.dl-code-btn {
  padding: 6px 12px;
  border: 1px dashed var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  font-size: 13px;
  cursor: pointer;
}
.dl-code-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}
</style>
