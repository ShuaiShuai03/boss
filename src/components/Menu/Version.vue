<script lang="ts" setup>
import { store } from '@/components/StoreIcons'
import { useHelper, VITE_VERSION } from '@/composables/useHelper'

const helper = useHelper()

const emits = defineEmits<{
  close: [value: boolean]
}>()
</script>

<template>
  <UModal title="BossHelper扩展商店" @open="helper.initNetConf">
    <template #body>
      <div class="mb-4 space-y-1 text-center text-sm text-toned">
        <div>你的版本: {{ VITE_VERSION }}</div>
        <div>最新版本: {{ helper.netConf.value?.version ?? '暂未获取到版本信息' }}</div>
        <div class="text-base text-highlighted">更新内容：</div>
        <div class="whitespace-pre-line">
          {{ helper.netConf.value?.version_description ?? '暂未获取到更新日志' }}
        </div>
      </div>
      <div class="flex flex-wrap gap-2">
        <a
          v-for="(item, key) in store"
          :key="key"
          class="group"
          :href="helper.netConf.value?.store?.[key]?.[1] ?? item[2]"
          target="_blank"
        >
          <div
            class="flex h-45 w-35 flex-col items-center gap-2.5 rounded-md border border-default bg-elevated p-2.5 text-default shadow-(--cr-shadow-1) transition-colors duration-200 group-hover:border-primary group-hover:bg-(color:--cr-acc-soft)"
          >
            <component :is="item[0]" />
            <img
              :src="helper.netConf.value?.store?.[key]?.[2] ?? item[3]"
              alt="store"
              class="h-5"
            />
            <span>{{ helper.netConf.value?.store?.[key]?.[0] ?? item[1] }}</span>
          </div>
        </a>
      </div>
    </template>
    <template #footer>
      <div class="dialog-footer">
        <UButton color="primary" @click="emits('close', false)"> 关闭 </UButton>
      </div>
    </template>
  </UModal>
</template>
