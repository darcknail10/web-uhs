/*
 * Created Date: July 2nd 2025, 9:47:22 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: August 26th 2025, 10:57:07 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode, useEffect, useState } from 'react'
import clsx from 'clsx'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'

interface CollapisbleCardProps {
  header: string
  description: string
}

const CollapsibleCard: React.FC<CollapisbleCardProps> = ({
  header,
  description,
}: CollapisbleCardProps): ReactNode => {
  const exceedsMaxLength: boolean = description.length > 150
  const [isCollapsed, setIsCollapsed] = useState<boolean>(false)
  const [isTruncated, setIsTruncated] = useState<boolean>(exceedsMaxLength)

  useEffect(() => {
    if (!isCollapsed && exceedsMaxLength) {
      setIsTruncated(true)
    } else {
      setIsTruncated(false)
    }
  }, [isCollapsed])

  const handleClickViewMore = () => {
    setIsCollapsed(!isCollapsed)
  }

  const tokenizeDescription: string[] = description
    .split('\r\n')
    .filter((item: string) => item.trim() !== '')

  return (
    <Card className="p-4">
      <CardHeader className="card-header">{header}</CardHeader>
      <CardContent className="flex flex-col gap-3 p-0 pt-4">
        <div className="body-regular">
          {/* Only display first line with ellipsis if truncated */}
          {isTruncated ? (
            <p
              className={clsx({
                truncate: isTruncated,
                '': !isTruncated,
              })}>
              {tokenizeDescription[0]}
            </p>
          ) : (
            // display entire description
            tokenizeDescription.map((item: string) => (
              <p
                key={item}
                className={clsx({
                  truncate: isTruncated,
                  '': !isTruncated,
                })}>
                {item}
              </p>
            ))
          )}
        </div>
        {exceedsMaxLength && (
          <Button
            variant="outline"
            onClick={handleClickViewMore}
            className="button-card-button">
            <p>Show {isCollapsed ? 'Less' : 'More'} </p>
            {isCollapsed ? <ChevronUp /> : <ChevronDown />}
          </Button>
        )}
      </CardContent>
    </Card>
  )
}

export default CollapsibleCard
