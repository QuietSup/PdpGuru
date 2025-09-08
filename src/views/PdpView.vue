<template>
  <DataTable :value="data">
    <template #header>
      <div class="flex items-center justify-between gap-2">
        <span class="text-xl font-bold">
          PDP for
          <span class="text-primary">{{ pdp.time }}</span>
        </span>
        <div class="flex items-center gap-2">
          <SecondaryButton @click="router.push('/pdps/create')" variant="text">
            Export
          </SecondaryButton>
          <Button @click="router.push('/items/create')">
            Create
            <PlusIcon />
          </Button>
        </div>
      </div>
    </template>

    <Column field="goal" header="Goal" />
    <Column field="type" header="Type">
      <template #body="{ data }">
        <Chip class="text-sm" :label="data.type" pt:root:class="w-[100px]" />
      </template>
    </Column>
    <Column field="developmentActivity" header="Development Activity" />
    <Column field="desiredOutcome" header="Desired Outcome" />
    <Column field="successCriteria" header="Success Criteria" />
    <Column field="priority" header="Priority">
      <template #body="{ data }">
        <Tag :value="data.priority" :severity="data.prioritySeverity" pt:root:class="w-[100px]" />
      </template>
    </Column>
    <Column field="completion" header="Completion" />
    <Column>
      <template #body="{ data }">
        <ContrastButton variant="text">
          <PencilIcon />
        </ContrastButton>
      </template>
    </Column>
  </DataTable>
</template>

<script setup lang="ts">
import DataTable from '@/volt/DataTable.vue'
import Column from 'primevue/column'
import Chip from '@/volt/Chip.vue'
import Tag from '@/volt/Tag.vue'
import { PencilIcon, PlusIcon } from '@primevue/icons'
import Button from '@/volt/Button.vue'
import { useRouter } from 'vue-router'
import SecondaryButton from '@/volt/SecondaryButton.vue'
import ContrastButton from '@/volt/ContrastButton.vue'

const router = useRouter()

const pdp = {
  id: 1,
  time: 'autumn 2024 - spring 2025',
  items: ['Python', 'JavaScript'],
  completion: 0.71,
}

const data = [
  {
    goal: 'Improve React skills',
    type: 'Hard Skills',
    developmentActivity: 'Read React docs, create a sample project',
    desiredOutcome: 'Be able to use more advanced features of React',
    successCriteria: 'Have a project with main React features used',
    priority: 'High',
    completion: '90%',
  },
  {
    goal: 'Learn Redux',
    type: 'Hard Skills',
    developmentActivity: 'Use it in the sample project',
    desiredOutcome: 'Be able to use Redux in the project',
    successCriteria: 'Have a project with main Redux features used',
    priority: 'Medium',
    completion: '90%',
  },
  {
    goal: 'Learn Rails optimization',
    type: 'Hard Skills',
    developmentActivity: "Complete 'Rails optimization' course by Thinknetica",
    desiredOutcome: 'Be able to optimize Rails applications',
    successCriteria: 'Complete the course homeworks',
    priority: 'Low',
    completion: '25%',
  },
].map((d) => ({
  ...d,
  prioritySeverity: { High: 'danger', Medium: 'warn', Low: 'info' }[d.priority] ?? '',
}))
</script>
