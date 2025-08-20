<template>
  <div class="mt-4 p-4 bg-white shadow-md rounded-lg h-full overflow-y-auto">
    <h3 class="text-lg font-semibold text-gray-700 mb-3">Sub Folders</h3>

    <ul v-if="folders.length" class="space-y-1">
      <li v-for="f in folders" :key="f.id" class="ml-2">
        <div
          class="cursor-pointer px-2 py-1 rounded hover:bg-blue-100 transition"
          @click="$emit('selectFolder', f.id)"
        >
          📂 {{ f.name }}
        </div>

        <RightPanel
          v-if="f.children && f.children.length"
          :folders="f.children"
          @selectFolder="$emit('selectFolder', $event)"
          class="ml-4 border-l border-gray-200 pl-2"
        />
      </li>
    </ul>

    <p v-else class="text-gray-400 italic">No subfolders</p>
  </div>
</template>

<script setup>
defineProps({
  folders: {
    type: Array,
    required: true,
  },
});
</script>
