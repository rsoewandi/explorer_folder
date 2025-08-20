<template>
  <div class="flex h-screen">
    <div class="w-1/3 border-r border-gray-300 bg-gray-50 p-4 overflow-y-auto">
      <FolderTree :folders="folders" @selectFolder="loadChildren" />
    </div>

    <div class="flex-1 p-4 overflow-y-auto">
      <div v-if="children.length" class="mb-4">
        <h2 class="text-xl font-bold text-gray-700 mb-2">Sub Folders</h2>
        <div class="grid grid-cols-3 gap-4">
          <div
            v-for="f in children"
            :key="f.id"
            class="flex items-center p-2 bg-white rounded-lg shadow hover:bg-blue-50 cursor-pointer transition"
            @click="loadChildren(f.id)"
          >
            📂
            <span class="ml-2">{{ f.name }}</span>
          </div>
        </div>
      </div>
      <p v-else class="text-gray-400">Select a folder to see subfolders</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import FolderTree from "./components/FolderTree.vue";
import RightPanel from "./components/RightPanel.vue";
import { getFolders, getChildren } from "./api/folderService";

const folders = ref([]);
const children = ref([]);

onMounted(async () => {
  folders.value = await getFolders();
});

const loadChildren = async (id) => {
  children.value = await getChildren(id);
};
</script>
