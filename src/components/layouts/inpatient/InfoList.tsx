/*
 * Created Date: June 24th 2025, 4:32:54 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: August 26th 2025, 11:05:49 am
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { ReactNode } from 'react'
import clsx from 'clsx'

interface IInfoListProps {
  infoList: InfoListItemType[]
  className?: string
}

const InfoListItem: React.FC<InfoListItemType> = ({
  icon,
  description,
}: InfoListItemType): ReactNode => (
  <div className="flex gap-2">
    {icon}
    <p>{description}</p>
  </div>
)

const InfoList: React.FC<IInfoListProps> = ({
  infoList,
  className,
}: IInfoListProps): ReactNode => (
  <div
    className={clsx(
      'flex flex-col gap-0.5 bodysub-regular text-textTertiary',
      className,
    )}>
    {infoList.map((item: InfoListItemType) => (
      <InfoListItem key={item.description} {...item} />
    ))}
  </div>
)

export default InfoList
