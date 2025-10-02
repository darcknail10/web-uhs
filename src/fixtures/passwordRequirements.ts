/*
 * Created Date: January 10th 2025, 7:47:20 am
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified:
 * Modified By:
 */

export const passwordRequirements: PasswordRequirement[] = [
  {
    id: 'length',
    text: 'At least 8 characters long',
    validator: (password: string) => password.length >= 8,
  },
  {
    id: 'number',
    text: 'Contains at least 1 number',
    validator: (password: string) => /\d/.test(password),
  },
  {
    id: 'uppercase',
    text: 'Contains at least 1 uppercase letter',
    validator: (password: string) => /[A-Z]/.test(password),
  },
  {
    id: 'lowercase',
    text: 'Contains at least 1 lowercase letter',
    validator: (password: string) => /[a-z]/.test(password),
  },
  {
    id: 'special',
    text: 'Contains at least 1 special character',
    validator: (password: string) => /[!@#$%^&*(),.?":{}|<>]/.test(password),
  },
]
