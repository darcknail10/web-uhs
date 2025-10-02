/*
 * Created Date: January 16th 2025, 9:00:32 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: July 14th 2025, 2:38:41 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { ReactNode } from 'react'

import TabBadge from '../badge/TabBadge'

interface IFilterSelectionProps {
  selectionValues?: string[] | number[]
  selectionOptions: string[] | WithCountOptionType[]
  activeSelection: string
  onSelect?: (_selection: string, _values: string | number) => void
}

const FilterSelection: React.FC<IFilterSelectionProps> = ({
  selectionValues,
  selectionOptions,
  activeSelection,
  onSelect,
}: IFilterSelectionProps): ReactNode => {
  return (
    <div className="flex flex-row gap-4 py-2">
      {typeof selectionOptions[0] === 'string'
        ? (selectionOptions as string[]).map((option: string, index) => (
            <TabBadge
              key={`${option}-badge`}
              tabName={option}
              isSelected={activeSelection === option}
              onClick={() => onSelect?.(option, selectionValues?.[index] || '')}
            />
          ))
        : (selectionOptions as WithCountOptionType[]).map(
            (option: WithCountOptionType, index) => (
              <TabBadge
                key={`${option.label}-badge`}
                tabName={option.label}
                isSelected={activeSelection === option.label}
                onClick={() =>
                  onSelect?.(option.label, selectionValues?.[index] || '')
                }
                count={option.count}
              />
            ),
          )}
    </div>
  )
}

export default FilterSelection
