import type { User } from "@/types/user"
import { defineStore } from "pinia"

export const useCurrentUserStore = defineStore('currentUser', {
  state: () => ({
    user: null as User | null,
    isLoading: false as boolean,
    error: null as string | null,
  }),
  getters: {},

  actions: {
    async fetchCurrentUser() {
      this.isLoading = true
      const response = await fetch('/me', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
      })
      const data = await response.json()
      this.isLoading = false
      if (response.ok) {
        this.user = data
        this.error = null
      }
      else {
        this.user = null
        this.error = data.message || 'Failed to fetch current user'
      }
    },
  }
})
