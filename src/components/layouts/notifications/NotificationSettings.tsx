import { useEffect, useRef, useState } from 'react'
import { isEqual } from 'lodash'
import SettingsToggle from '@/components/ui/toggle/SettingsToggle'
import { saveUserNotificationSettings } from '@/services/authService'
import { PUSH_NOTIFICATION_TYPES } from '@/utils/fixtures'

interface NotificationSettingsProps {
  defaultValue: UserNotificationPreferenceRequestType
  updateValue: (value: UserNotificationPreferenceRequestType) => void
}

const NotificationSettings = ({
  defaultValue,
  updateValue,
}: NotificationSettingsProps) => {
  const [userPreference, setUserPreference] =
    useState<UserNotificationPreferenceRequestType>(defaultValue)
  const userPreferenceRef = useRef(userPreference)

  const onToggle = (value: boolean, notifType: string) => {
    setUserPreference(prev => ({
      ...prev,
      [notifType]: value,
    }))
  }

  useEffect(() => {
    const saveUserNotificationPreference = async () => {
      await saveUserNotificationSettings(userPreference)
    }

    if (!isEqual(userPreference, userPreferenceRef.current)) {
      saveUserNotificationPreference()
      userPreferenceRef.current = userPreference
    }

    return () => {
      updateValue(userPreference)
    }
  }, [userPreference])

  return (
    <div className="flex gap-4 flex-col px-3 py-2">
      <SettingsToggle
        label="Alert me through push notification"
        value={userPreference.isPushNotificationEnabled}
        onToggle={value =>
          onToggle(value, PUSH_NOTIFICATION_TYPES.PUSH_NOTIFICATION)
        }
      />
      <SettingsToggle
        label="Notify me via SMS if my patient is admitted, transferred to another
          room, and about to be discharged."
        value={userPreference.isSmsNotificationEnabledForPatientStatus}
        onToggle={value =>
          onToggle(
            value,
            PUSH_NOTIFICATION_TYPES.PATIENT_STATUS_SMS_NOTIFICATION,
          )
        }
      />
      <SettingsToggle
        label="Alert me through Push Notifications when my patient is admitted."
        value={userPreference.isPushNotificationForAdmissionEnabled}
        onToggle={value =>
          onToggle(value, PUSH_NOTIFICATION_TYPES.ADMISSION_PUSH_NOTIFICATION)
        }
      />
      <SettingsToggle
        label=" Alert me through Push Notifications when my patient is about to be
          discharged."
        value={userPreference.isPushNotificationForDischargeEnabled}
        onToggle={value =>
          onToggle(value, PUSH_NOTIFICATION_TYPES.DISCHARGE_PUSH_NOTIFICATION)
        }
      />
    </div>
  )
}
export default NotificationSettings
