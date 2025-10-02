/*
 * Created Date: August 6th 2025, 12:56:12 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: August 7th 2025, 4:37:42 pm
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import { FC, ReactNode, useState } from 'react'
import { CircleX } from 'lucide-react'
import { Colors } from '@/fixtures/colors'
import { cn } from '@/lib/utils'
import { getCaseRates } from '@/services/dokiService'
import { CASE_RATE_MAPPING, CASE_RATES_TAB } from '@/utils/fixtures'

import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import NoSearchResults from '../ui/placeholder/NoSearchResults'
import SearchCaseRates from '../ui/placeholder/SearchCaseRates'
import FilterSelection from '../ui/tab/FilterSelection'

interface ICaseRatesFormProps {
  contentClassName?: string
}

interface CaseRatesInputPropsType {
  id: string
  label: string
  type: string
  value: string
  onChange?: (_value: string) => void
  maxLength?: number
  onClear?: () => void
}

const CaseRatesInput: FC<CaseRatesInputPropsType> = ({
  id,
  label,
  type,
  value,
  onChange,
  maxLength,
  onClear,
}): ReactNode => {
  return (
    <div className="grid w-full items-center gap-3">
      <Label className="font-black" htmlFor={id}>
        {label}
      </Label>
      <div className="flex items-center border border-input rounded-md">
        <Input
          id={id}
          type={type}
          value={value}
          onChange={e => onChange?.(e.target.value)}
          maxLength={maxLength}
          className="border-0"
        />
        {!!value && (
          <Button variant="plain" size="icon" type="button" onClick={onClear}>
            <CircleX stroke="#fff" fill={Colors.grey} />
          </Button>
        )}
      </div>
    </div>
  )
}

const CaseRatesTable: FC<CaseRatesResponseDataType> = ({
  case_desc,
  case_code,
  case_pf,
}): ReactNode => {
  return (
    <div className="flex gap-1 flex-col">
      <p className="font-black">{case_desc}</p>
      <p className="text-grey-300 text-sm">Case Code: {case_code}</p>
      <div className="rounded-lg px-2 py-1 bg-primary w-fit max-h-[25px]">
        <p className="text-white text-xs">PF: {case_pf}</p>
      </div>

      <hr className="mt-1" />
    </div>
  )
}

const CaseRatesForm: React.FC<ICaseRatesFormProps> = ({
  contentClassName = 'max-h-52',
}: ICaseRatesFormProps): ReactNode => {
  const [inputCode, setInputCode] = useState<string>('')
  const [inputDescription, setInputDescription] = useState<string>('')
  const [caseRatesData, setCaseRatesData] = useState<
    CaseRatesResponseDataType[] | undefined
  >(undefined)

  const caseTabs: string[] = [CASE_RATES_TAB.FIRST, CASE_RATES_TAB.SECOND]
  const [selectedTab, setSelectedTab] = useState<string>(CASE_RATES_TAB.FIRST)

  const fetchCaseRates = async () => {
    const payload = {
      case_class: CASE_RATE_MAPPING[selectedTab],
      case_code: inputCode,
      case_desc: inputDescription,
    }
    if (!inputCode && !inputDescription) return

    const { data } = await getCaseRates({ payload })
    setCaseRatesData(data)
  }

  const handleSearch = () => {
    fetchCaseRates()
  }

  return (
    <>
      {caseRatesData === undefined && <SearchCaseRates /> /* first load */}
      {caseRatesData &&
        (caseRatesData.length > 0 ? (
          <div
            className={cn('overflow-y-auto pr-2 space-y-3', contentClassName)}>
            {caseRatesData
              .sort((a, b) => a.case_code.localeCompare(b.case_code))
              .map(item => (
                <CaseRatesTable {...item} key={item.case_code} />
              ))}
          </div>
        ) : (
          <NoSearchResults minHeight={400} />
        ))}
      <div className="w-full flex flex-col gap-4 pt-4">
        <FilterSelection
          selectionOptions={caseTabs}
          activeSelection={selectedTab}
          onSelect={setSelectedTab}
        />
        <CaseRatesInput
          id="code"
          label="Code"
          type="text"
          value={inputCode}
          onChange={value => setInputCode(value)}
          onClear={() => setInputCode('')}
          maxLength={10}
        />
        <CaseRatesInput
          id="Description"
          label="Description"
          type="text"
          value={inputDescription}
          onChange={value => setInputDescription(value)}
          onClear={() => setInputDescription('')}
          maxLength={30}
        />
      </div>
      <div className="flex sm:justify-center items-center w-full">
        <Button
          size="icon"
          className="w-full normal-case rounded-lg"
          onClick={handleSearch}
          disabled={!inputCode && !inputDescription}>
          Search
        </Button>
      </div>
    </>
  )
}

export default CaseRatesForm
