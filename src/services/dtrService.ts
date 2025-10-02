/* eslint-disable @typescript-eslint/no-explicit-any */
/*
 * Created Date: February 13th 2025, 4:40:44 pm
 * Author: <Francis Alcasid> (falcasid@yondu.com)
 * Last Modified: June 18th 2025, 8:24:51 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { AxiosInstance } from 'axios'
import { endpoints } from '@/lib/constants'
import useAuthStore from '@/state/useAuthStore'
import ApiConnector from '@/utils/ApiConnector'
import { formatDateTime } from '@/utils/datetimeHelper'
import { DATETIME_FORMAT } from '@/utils/fixtures'

const apiConnector: ApiConnector = new ApiConnector()
const api: AxiosInstance = apiConnector.api

export const createDTRRequest = async ({
  doctorCode,
  noteToHospital,
  admittingDiagnosis,
  dTRPhotos,
  appointmentDate,
  roomID,
}: CreateDTRRequestType): Promise<CreateDTRResponseType> => {
  try {
    const formData = new FormData()
    const { user } = useAuthStore.getState()
    formData.append('PatientId', user?.patientId || '')
    formData.append('DoctorCode', doctorCode)
    formData.append('NoteToHospital', noteToHospital)
    formData.append('AdmittingDiagnosis', admittingDiagnosis)
    formData.append(
      'AppointmentDate',
      formatDateTime(new Date(appointmentDate), DATETIME_FORMAT.ISO),
    )
    formData.append('RoomId', roomID)

    dTRPhotos.forEach(photo => {
      formData.append('DTRPhotos', photo)
    })

    const { data } = await api.post(
      endpoints.HOSPITAL_DTR_ADMISSION_INSERT,
      formData,
      {
        headers: { 'Content-Type': 'multipart/form-data' },
      },
    )

    return {
      data,
    }
  } catch (error: any) {
    console.error(
      'Create DTR Admission Request error: ',
      error?.message ?? 'An error occurred',
    )
    return {
      data: {
        data: {
          result: '',
        },
        hasData: false,
        message: error?.message ?? 'An error occurred',
      },
    }
  }
}

export const getPatientDTRData = async ({
  patientId,
  status,
}: GetPatientDTRRequestType) => {
  try {
    const { data } = await api.get(
      `${endpoints.HOSPITAL_DTR_ADMISSION_PATIENT_DATA}/${patientId}/${status}`,
    )

    return {
      data,
    }
  } catch (error: any) {
    console.error(
      'Create DTR Admission Request error: ',
      error?.message ?? 'An error occurred',
    )
    return {
      data: [],
    }
  }
}

export const getDTRRequestDetails = async ({
  serviceRequestId,
}: GetDTRRequestDetailsType): Promise<any> => {
  try {
    const { data } = await api.get(endpoints.DTR_REQUEST_DETAILS, {
      params: {
        serviceRequestId,
      },
    })

    return {
      data,
    }
  } catch (error: any) {
    console.error(
      'Create DTR Admission Request error: ',
      error?.message ?? 'An error occurred',
    )
    return {
      data: [],
    }
  }
}
