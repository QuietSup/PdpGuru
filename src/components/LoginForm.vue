<template>
  <Card class="w-96 h-fit m-auto">
    <template #title>
      <h2 class="text-2xl font-bold text-center">Login</h2>
    </template>
    <template #content>
      <form class="space-y-4" @submit.prevent="submit">
        <InputText
          v-model="form.email"
          type="email"
          placeholder="Email"
          :invalid="!!errors?.email"
          fluid
        />
        <Message v-if="!!errors?.email" size="small" severity="error" variant="simple">{{
          errors?.email?.errors[0]
        }}</Message>
        <Password
          v-model="form.password"
          placeholder="password"
          :invalid="!!errors?.password"
          toggleMask
          fluid
        />
        <Message v-if="!!errors?.password" size="small" severity="error" variant="simple">{{
          errors?.password?.errors[0]
        }}</Message>
        <Button type="submit" class="w-full">Login</Button>
      </form>
    </template>
    <template #footer>
      <p class="text-base mt-2">
        Don't have an account? <RouterLink to="/register">Sign up</RouterLink>
      </p>
    </template>
  </Card>
  <Message v-if="!!data" size="small" severity="success" variant="simple">
    {{ data }}
  </Message>
</template>

<script setup lang="ts">
import Card from '@/volt/Card.vue'
import InputText from '@/volt/InputText.vue'
import Button from '@/volt/Button.vue'
import Password from '@/volt/Password.vue'
import { useLoginForm } from '@/composables/forms/useLoginForm'
import Message from '@/volt/Message.vue'

const { form, submit, errors, data } = useLoginForm()
</script>
