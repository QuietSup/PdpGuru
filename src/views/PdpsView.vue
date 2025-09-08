<template>
  <DataTable
    :value="pdps"
    @row-click="({ data }) => router.push(`/pdps/${data.id}`)"
    :row-hover="true"
  >
    <template #header>
      <div class="flex items-center justify-between gap-2">
        <span class="text-xl font-bold">Personal Development Plans</span>
        <Button @click="router.push('/pdps/create')">
          Create
          <PlusIcon />
        </Button>
      </div>
    </template>

    <Column field="time" header="Time" />
    <Column field="items" header="Items" />
    <Column field="completion" header="Completion" />
  </DataTable>
</template>

<script setup lang="ts">
import DataTable from '@/volt/DataTable.vue'
import Column from 'primevue/column'
import { useRouter } from 'vue-router'
import Button from '@/volt/Button.vue'
import { PlusIcon } from '@primevue/icons'

const router = useRouter()

const pdps = [
  {
    id: 1,
    time: 'autumn 2024 - spring 2025',
    items: ['Python', 'JavaScript'],
    completion: 0.71,
  },
  {
    id: 2,
    time: 'autumn 2023 - spring 2024',
    items: ['Java', 'C++'],
    completion: 0.75,
  },
].map((pdp) => ({
  ...pdp,
  items: pdp.items.join(', '),
  completion: Math.round(pdp.completion * 100),
}))
</script>
