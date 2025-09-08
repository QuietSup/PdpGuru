<template>
  <h1>Item</h1>
  <form class="grid grid-cols-[180px_1fr] gap-4 items-baseline" @submit.prevent>
    <label for="goal">Goal</label>
    <Textarea
      v-model="item.goal"
      label="Goal"
      placeholder="Enter your goal"
      class="resize-none"
      auto-resize
    />

    <label for="type">Type</label>
    <Select
      v-model="item.type"
      :options="['Hard Skills', 'Soft Skills', 'Other']"
      placeholder="Select type"
    />

    <label for="developmentActivity">Development Activity</label>
    <Textarea
      v-model="item.developmentActivity"
      placeholder="Enter development activity"
      class="resize-none"
      auto-resize
    />

    <label for="desiredOutcome">Desired Outcome</label>
    <Textarea
      v-model="item.desiredOutcome"
      placeholder="Enter desired outcome"
      class="resize-none"
      auto-resize
    />

    <label for="successCriteria">Success Criteria</label>
    <Textarea
      v-model="item.successCriteria"
      placeholder="Enter success criteria"
      class="resize-none"
      auto-resize
    />

    <label for="priority">Priority</label>
    <SelectButton
      v-model="item.priority"
      :options="['High', 'Medium', 'Low']"
      placeholder="Select priority"
    >
      <template #option="{ option }: { option: PriorityOption }">
        <span :class="priorityClasses[option]">{{ option }}</span>
      </template>
    </SelectButton>

    <label for="completion">Completion</label>
    <div class="grid grid-cols-[50px_1fr_auto] items-center gap-4">
      <span>{{ item.completion }}%</span>
      <Slider v-model="item.completion" :min="0" :max="100" :step="1" />

      <ButtonGroup>
        <SecondaryButton
          v-for="num in completionButtons"
          :key="num"
          @click="updateCompletion(num)"
          :disabled="item.completion >= 100"
        >
          +{{ num }}%
        </SecondaryButton>
        <Button
          type="button"
          @click="item.completion = 100"
          variant="outlined"
          class="col-span-2"
          :disabled="item.completion >= 100"
          >Complete
        </Button>
      </ButtonGroup>
    </div>

    <div class="flex justify-center gap-4 m-auto mt-8 col-span-2">
      <SecondaryButton type="button" @click="$router.back()" size="large" class="w-64">
        Cancel</SecondaryButton
      >
      <Button type="submit" size="large" class="w-64">Save</Button>
    </div>
  </form>
</template>

<script setup lang="ts">
import Select from '@/volt/Select.vue'
import ButtonGroup from '@/volt/ButtonGroup.vue'
import Button from '@/volt/Button.vue'
import SelectButton from '@/volt/SelectButton.vue'
import Textarea from '@/volt/Textarea.vue'
import Slider from '@/volt/Slider.vue'
import { reactive } from 'vue'
import SecondaryButton from '@/volt/SecondaryButton.vue'

const item = reactive({
  id: 1,
  goal: 'Improve React skills',
  type: 'Hard Skills',
  developmentActivity: 'Read React docs, create a sample project',
  desiredOutcome: 'Be able to use more advanced features of React',
  successCriteria: 'Have a project with main React features used',
  priority: 'High',
  completion: 90,
})

type PriorityOption = 'High' | 'Medium' | 'Low'
const priorityClasses = {
  High: 'text-red-500',
  Medium: 'text-yellow-500',
  Low: 'text-green-500',
}

const updateCompletion = (value: number) => {
  item.completion = Math.min(item.completion + value, 100)
}
const completionButtons = [5, 10]
</script>
