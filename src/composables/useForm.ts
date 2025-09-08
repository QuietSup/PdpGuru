import { reactive, ref } from 'vue'
import { z } from 'zod/v4'
import type { ZodType } from 'zod/v4'
import type { $ZodErrorTree } from 'zod/v4/core'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function useForm<Schema extends ZodType<any>>(
  schema: Schema,
  initialValues: z.infer<Schema>
) {
  type FormData = z.infer<Schema>
  type ErrorTreeWithProperties<T> = $ZodErrorTree<T> & {
    properties?: { [K in keyof T]?: $ZodErrorTree<T[K]> }
  }


  const errors = ref<ErrorTreeWithProperties<FormData>['properties'] | null>(null)
  const data = ref<FormData | null>(null)

  const form = reactive({ ...initialValues }) as FormData

  const submit = async () => {
    errors.value = null
    const result = schema.safeParse(form)
    if (result.success) {
      data.value = result.data
    } else {
      const tree = z.treeifyError<FormData>(result.error) as ErrorTreeWithProperties<FormData>
      errors.value = tree.properties
    }
  }

  return {
    form,
    errors,
    data,
    submit,
  }
}
