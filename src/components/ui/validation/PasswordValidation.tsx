/*
 * Created Date: January 10th 2025, 7:48:45 am
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: January 18th 2025, 10:41:02 pm
 * Modified By: Kirby Lopez (kirby.lopez@yondu.com)
 */

import React, { FC } from 'react'
import { passwordRequirements } from '@/fixtures/passwordRequirements'

import ValidationList from './ValidationList'

interface IPasswordValidationProps {
  password: string
}

const PasswordValidation: FC<IPasswordValidationProps> = ({ password }) => {
  const validationItems = passwordRequirements.map(requirement => ({
    text: requirement.text,
    isValid: requirement.validator(password),
    shouldValidate: password.length > 0,
  }))

  return (
    <div className="space-y-2">
      <div className="bodysub-bold text-muted-foreground">
        Password must be:
      </div>
      <ValidationList items={validationItems} />
    </div>
  )
}

export default PasswordValidation
