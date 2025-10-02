import { z, ZodType } from 'zod'

const NominateUsernameSchema: ZodType<NominateUsernameType> = z.object({
  username: z.string().nonempty().min(10).max(30),
})

export default NominateUsernameSchema
