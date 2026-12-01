<script setup>
/**
 * Agent 定时任务管理插件配置页。
 *
 * 按官方 App 插件接入指南：Vue 配置页通过 `emit('save', completeConfig)`
 * 交给宿主保存，`emit('close')` 关闭，`emit('switch')` 可切换到数据页。
 * 插件不在配置页自行 POST /config，避免与宿主保存流程重复。
 */
import { reactive, ref, watch } from 'vue'

const props = defineProps({
  api: { type: Object, default: () => ({}) },
  pluginId: { type: String, default: '' },
  initialConfig: { type: Object, default: () => ({}) },
})
const emit = defineEmits(['save', 'close', 'switch'])

const form = reactive({
  enabled: true,
})

/** 同步宿主传入的初始配置。 */
watch(
  () => props.initialConfig,
  (config) => {
    if (!config) return
    form.enabled = config.enabled !== false
  },
  { immediate: true, deep: true },
)

const saving = ref(false)

/** 提交配置给宿主保存。 */
function saveConfig() {
  saving.value = true
  try {
    emit('save', { enabled: !!form.enabled })
  } finally {
    // 宿主保存是异步流程，短暂置灰避免重复点击。
    setTimeout(() => {
      saving.value = false
    }, 600)
  }
}
</script>

<template>
  <div class="atm-config">
    <v-card variant="outlined" rounded="lg">
      <v-card-title class="d-flex align-center">
        Agent 定时任务管理
        <v-spacer />
        <v-btn size="small" variant="text" icon="mdi-close" @click="emit('close')" />
      </v-card-title>
      <v-card-text>
        <v-alert type="info" variant="tonal" class="mb-4" density="compact">
          本插件只提供 Agent 自主定时任务的管理界面，不新建调度器。启用后可在左侧「系统」分组找到入口。
        </v-alert>

        <div class="d-flex align-center mb-4">
          <v-switch
            v-model="form.enabled"
            color="primary"
            density="compact"
            hide-details
            label="启用插件"
            class="mr-4"
          />
        </div>
      </v-card-text>
      <v-card-actions class="px-4 pb-4">
        <v-spacer />
        <v-btn color="primary" :loading="saving" @click="saveConfig">保存</v-btn>
      </v-card-actions>
    </v-card>
  </div>
</template>
