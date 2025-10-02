import { ReactNode, useEffect, useMemo, useState } from 'react'
import { NextRouter, useRouter } from 'next/router'
import { Loader2 } from 'lucide-react'
import ContentContainer from '@/components/layouts/ContentContainer'
import { DiagnosticResultTableData } from '@/components/layouts/records/diagnostic-results/DiagnosticResultTableData'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import InPatientDetailsCard from '@/components/ui/card/InPatientDetailsCard'
import SearchBar from '@/components/ui/input/SearchBar'
import { getInpatientPatientDetails } from '@/services/inpatientService'
import {
  getDiagnosticsResults,
  getRecordsDiagnosticsResultDepartment,
} from '@/services/recordsService'
import { NEW_DEPARTMENT_LIST, NEW_DEPARTMENTS_ID } from '@/utils/fixtures'

interface IDepartmentOptionsCard {
  departments: NewSortValueDataType[]
  isLoading: boolean
  activeDepartment?: NewSortValueDataType
  onSelectDepartment: (item: NewSortValueDataType) => void
}
const DepartmentOptionsCard: React.FC<IDepartmentOptionsCard> = ({
  departments,
  activeDepartment,
  onSelectDepartment,
  isLoading,
}): ReactNode => {
  const handleDepartmentClick = (item: NewSortValueDataType) => {
    onSelectDepartment(item)
  }
  return (
    <div>
      <Card className="flex flex-col gap-2 px-3 py-4 border hover:border-gray-300">
        {!isLoading &&
          departments?.map(item => (
            <Button
              onClick={() => {
                handleDepartmentClick(item)
              }}
              key={item.departmentId}
              className={`w-full normal-case justify-start ${
                activeDepartment?.departmentId === item.departmentId
                  ? 'bg-gray-200 text-textPrimary'
                  : 'bg-white text-gray-500'
              } hover:bg-gray-200`}>
              {`${item.description} Results`}
            </Button>
          ))}
        {isLoading && <Loader2 className="animate-spin w-full" />}
      </Card>
    </div>
  )
}

const InPatientDiagnosticResults: React.FC = (): ReactNode => {
  const [diagnosticResults, setDiagnosticResults] = useState<
    DiagnosticsResult[]
  >([])
  const [selectedDepartment, setSelectedDepartment] =
    useState<NewSortValueDataType>()
  const [departments, setDepartments] = useState<
    NewSortValueDataType[] | undefined
  >([])
  const [inPatientDetails, setInPatientDetails] =
    useState<InPatientDataType | null>()
  const [isFetchingDept, setIsFetchingDept] = useState<boolean>(false)
  const [, setIsFetchingResults] = useState<boolean>(false)
  const [searchValue, setSearchValue] = useState<string>('')
  const router: NextRouter = useRouter()
  const { id, admission_no } = router.query
  const patientId: string = id as string
  const admissionNo: string = admission_no as string

  const fetchDepartments = async () => {
    try {
      setIsFetchingDept(true)
      const dept: GetRecordsDiagnosticsResultDepartmentData | null =
        await getRecordsDiagnosticsResultDepartment()
      const sortedDepartments: NewSortValueDataType[] = [
        ...(dept?.departments ?? []),
      ].sort((a, b) => {
        if (
          a.departmentId === NEW_DEPARTMENTS_ID[NEW_DEPARTMENT_LIST.LABORATORY]
        )
          return -1
        if (
          b.departmentId === NEW_DEPARTMENTS_ID[NEW_DEPARTMENT_LIST.LABORATORY]
        )
          return 1
        return 0
      })
      setDepartments(sortedDepartments)
      setSelectedDepartment(
        dept?.departments.find(
          department =>
            department.departmentId ===
            NEW_DEPARTMENTS_ID[NEW_DEPARTMENT_LIST.LABORATORY],
        ),
      )
    } catch (error) {
      console.error(error)
    } finally {
      setIsFetchingDept(false)
    }
  }
  const fetchInPatientDetails = async () => {
    try {
      const response: InpatientPatientDetailsResponseType =
        await getInpatientPatientDetails(admissionNo)

      setInPatientDetails(response.data)
    } catch (error) {
      console.error(error)
    }
  }
  useEffect(() => {
    fetchDepartments()
    fetchInPatientDetails()
  }, [router.isReady, admissionNo])

  useEffect(() => {
    const fetchDiagnosticResults = async () => {
      try {
        setIsFetchingResults(true)
        const response = await getDiagnosticsResults({
          patientId: patientId,
          department: selectedDepartment?.description || '',
          departmentId: selectedDepartment?.departmentId?.toString() || '',
        })

        setDiagnosticResults(response ?? [])
      } catch (error) {
        console.error(error)
      } finally {
        setIsFetchingResults(false)
      }
    }

    if (patientId && selectedDepartment?.departmentId) {
      fetchDiagnosticResults()
    }
  }, [selectedDepartment?.departmentId])

  const filteredDiagnosticResults: DiagnosticsResult[] = useMemo(() => {
    if (!searchValue) return diagnosticResults

    const lowerSearch = searchValue.toLowerCase()

    return diagnosticResults.filter(item => {
      const searchKey = [
        item?.dept_description,
        item?.product_name,
        item?.exam_Description,
        item?.date_Performed,
        item?.Date_Performed,
        item?.date_Exam,
      ]
        .filter(Boolean)
        .join('')
        .toLowerCase()

      return searchKey.includes(lowerSearch)
    })
  }, [searchValue, diagnosticResults])

  const onSelectDepartment = (item: NewSortValueDataType) => {
    setSelectedDepartment(item)
  }
  return (
    <ContentContainer
      title="Diagnostic Results"
      hasTitleButton={false}
      contentClassName="p-0 bg-transparent">
      <div className="grid grid-cols-[1fr_2fr] gap-4">
        <div className="flex flex-col gap-2">
          {inPatientDetails && <InPatientDetailsCard {...inPatientDetails} />}
          <DepartmentOptionsCard
            departments={departments ?? []}
            isLoading={isFetchingDept}
            activeDepartment={selectedDepartment}
            onSelectDepartment={onSelectDepartment}
          />
        </div>
        <Card className="border hover:border-gray-300">
          <CardHeader>
            <CardTitle className="text-sm text-textPrimary">
              Result List
            </CardTitle>
            <hr />
          </CardHeader>
          <CardContent>
            <SearchBar
              className="w-full"
              placeholder="Search"
              onSearch={setSearchValue}
            />
            <div className="grid gap-2">
              {selectedDepartment && (
                <DiagnosticResultTableData
                  departmentName={selectedDepartment.description}
                  departmentId={selectedDepartment.departmentId}
                  isSearching={Boolean(searchValue)}
                  tableData={filteredDiagnosticResults}
                  patientDetails={inPatientDetails}
                  viewTabularLabel="View Tabular Results"
                  viewLabel="View Latest Results"
                />
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </ContentContainer>
  )
}

export default InPatientDiagnosticResults
