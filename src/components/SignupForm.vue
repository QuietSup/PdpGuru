<template>
  <Card class="w-96 h-fit m-auto">
    <template #title>
      <h2 class="text-2xl font-bold text-center">Sign up</h2>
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

        <Password
          v-model="form.password"
          placeholder="Confirm password"
          :invalid="!!errors?.confirmPassword"
          fluid
        />
        <Message v-if="!!errors?.password" size="small" severity="error" variant="simple">{{
          errors?.password?.errors[0]
        }}</Message>
        <Button type="submit" class="w-full">Sign up</Button>
      </form>
    </template>
    <template #footer>
      <p class="text-base mt-2">
        Already have an account? <RouterLink to="/login">Login</RouterLink>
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
import Message from '@/volt/Message.vue'
import { useSignupForm } from '@/composables/forms/useSignupForm'

const { form, submit, errors, data } = useSignupForm()
</script>
