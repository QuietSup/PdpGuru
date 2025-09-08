<template>
  <nav class="flex sticky top-0 w-full pt-2 pb-2 justify-between items-center z-100">
    <RouterLink to="/" class="text-lg font-bold">PDP Guru</RouterLink>
    <div class="flex flex-row flex-auto pl-16 pr-16 gap-6">
      <SecondaryButton label="Dashboard" variant="text" @click="router.push('/')" />
      <SecondaryButton label="PDPs" variant="text" @click="router.push('/pdps')" />
    </div>
    <div>
      <Button type="button" class="mr-2" variant="outlined" @click="router.push('/login')"
        >Login</Button
      >
      <Button type="button" class="ml-2" @click="router.push('/register')">Sign up</Button>
    </div>
  </nav>
</template>

<script lang="ts" setup>
import Button from '@/volt/Button.vue'
import SecondaryButton from '@/volt/SecondaryButton.vue'
import { useRouter } from 'vue-router'

const router = useRouter()
</script>
