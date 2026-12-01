<script setup>
/**
 * web 数据页入口：转发到共享核心组件。
 */
import TaskManagerCore from './TaskManagerCore.vue'
</script>

<template>
  <TaskManagerCore v-bind="$attrs" />
</template>
