/*
 * Created Date: July 22nd 2025, 11:40:56 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: August 26th 2025, 5:31:58 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode, useEffect, useState } from 'react'
import ContentContainer from '@/components/layouts/ContentContainer'
import DokiNotificationCard from '@/components/ui/card/DokiNotificationCard'
import NothingFollows from '@/components/ui/custom/NothingFollows'
import OptionsDropdown from '@/components/ui/dropdown/OptionsDropdown'
import SearchBar from '@/components/ui/input/SearchBar'
import NoSearchResults from '@/components/ui/placeholder/NoSearchResults'
import { useNotification } from '@/context/NotificationProvider'
import {
  DOCTOR_SIDEBAR_OPTION,
  NOTIFICATION_FILTER,
  NOTIFICATION_FILTER_MAP,
  NOTIFICATION_FILTER_OPTIONS,
  NOTIFICATION_FILTER_VALUE,
} from '@/fixtures/doki'
import { getRelativeDayLabel } from '@/utils/datetimeHelper'
import { sortListByKey } from '@/utils/listHelper'

const NotificationCenterPage: React.FC = (): ReactNode => {
  const { notificationList } = useNotification()!

  const [notifications, setNotifications] = useState<
    DokiNotificationResponseType[]
  >([])
  const [displayNotifications, setDisplayNotifications] = useState<
    GroupedDokiNotificationCardPropsType[]
  >([])

  const [searchString, setSearchString] = useState<string>('')
  const [selectedFilter, setSelectedFilter] = useState<string>(
    NOTIFICATION_FILTER.LATEST,
  ) // set to default value 'Latest'

  // Handles sorting when notificationList or selectedFilter changes
  useEffect(() => {
    let sorted: DokiNotificationResponseType[] = []

    if (selectedFilter === NOTIFICATION_FILTER.EARLIEST) {
      sorted = sortListByKey(
        notificationList,
        'dateTimeSend',
      ) as DokiNotificationResponseType[]
    } else {
      // Default to LATEST or any other value
      sorted = sortListByKey(
        notificationList,
        'dateTimeSend',
        'desc',
      ) as DokiNotificationResponseType[]
    }

    setNotifications([...sorted])
  }, [notificationList, selectedFilter])

  // Handles searching and filtering by messageType
  useEffect(() => {
    let filteredData: DokiNotificationResponseType[] = [...notifications]

    if (searchString.length > 0) {
      const transformSearchString: string = searchString.toLowerCase()
      filteredData = filteredData.filter(
        (item: DokiNotificationResponseType) =>
          item.messageType.toLowerCase().includes(transformSearchString) ||
          item.message.toLowerCase().includes(transformSearchString),
      )
    }

    // Only filter by messageType if not LATEST or EARLIEST
    if (
      ![
        NOTIFICATION_FILTER_VALUE.LATEST,
        NOTIFICATION_FILTER_VALUE.EARLIEST,
      ].includes(selectedFilter)
    ) {
      filteredData = filteredData.filter(
        (item: DokiNotificationResponseType) =>
          item.messageType === selectedFilter,
      )
    }

    setDisplayNotifications([...groupDataByDate(filteredData)])
  }, [searchString, selectedFilter, notifications])

  const handleSearch = (value: string) => {
    setSearchString(value)
  }

  const groupDataByDate = (
    list: DokiNotificationResponseType[],
  ): GroupedDokiNotificationCardPropsType[] => {
    //group by dateTimeSend
    const formatted: DokiNotificationCardPropsType[] = list.map(item => ({
      ...(item as DokiNotificationDataType),
      formattedDate: getRelativeDayLabel(item.dateTimeSend),
    }))

    const grouped: Partial<Record<string, DokiNotificationCardPropsType[]>> =
      Object.groupBy(formatted, ({ formattedDate }) => formattedDate)

    const byDateArray: GroupedDokiNotificationCardPropsType[] = []
    for (const [key, value] of Object.entries(grouped)) {
      byDateArray.push({
        formattedDate: key,
        date: value ? value[0].dateTimeIn : '',
        data: value ? [...value] : [],
      })
    }

    return [...byDateArray]
  }

  return (
    <ContentContainer
      title={DOCTOR_SIDEBAR_OPTION.NOTIFICATION_CENTER}
      hasTitleButton={false}
      className="content-container">
      <div className="flex flex-col gap-5">
        <SearchBar onSearch={handleSearch} />
        <OptionsDropdown
          selectedOption={selectedFilter}
          selectOption={setSelectedFilter}
          options={NOTIFICATION_FILTER_OPTIONS}
          statusMap={NOTIFICATION_FILTER_MAP}
          withLine
        />
        {displayNotifications.length > 0 ? (
          <>
            {displayNotifications.map(
              (item: GroupedDokiNotificationCardPropsType) => (
                <div key={item.formattedDate}>
                  <h6 className="h6-semibold text-secondary border-b border-stroke py-2">
                    {item.formattedDate}
                  </h6>
                  <div className="flex flex-col gap-3">
                    {item.data.map(item => (
                      <DokiNotificationCard key={item._id} {...item} />
                    ))}
                  </div>
                </div>
              ),
            )}
            <NothingFollows />
          </>
        ) : (
          <NoSearchResults />
        )}
      </div>
    </ContentContainer>
  )
}

export default NotificationCenterPage
