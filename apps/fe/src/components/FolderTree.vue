<template>
  <ul class="space-y-1">
    <li v-for="f in folders" :key="f.id" class="ml-2">
      <div
        class="flex items-center gap-2 cursor-pointer px-3 py-1.5 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition"
        @click="$emit('selectFolder', f.id)"
      >
        <span class="text-yellow-500">📂</span>
        <span class="font-medium">{{ f.name }}</span>
      </div>

      <FolderTree
        v-if="f.children"
        :folders="f.children"
        @selectFolder="$emit('selectFolder', $event)"
        class="ml-5 border-l border-gray-200 pl-3"
      />
    </li>
  </ul>
</template>

<script setup>
defineProps({
  folders: {
    type: Array,
    required: true
  }
});
</script>
