/*
 * Created Date: February 6th 2025, 10:27:50 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: February 25th 2025, 3:45:35 pm
 * Modified By: <Francis Alcasid> (falcasid@yondu.com)
 */
import { ReactNode } from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

const SupportContactTable: React.FC<ISupportContactTableProps> = ({
  location,
  mobilePhone,
  email,
}: ISupportContactTableProps): ReactNode => (
  <Table className="w-full border border-black table-fixed mb-2">
    <colgroup>
      <col style={{ width: '40%' }} />
      <col style={{ width: '60%' }} />
    </colgroup>

    <TableHeader className="bg-gray-200">
      <TableRow>
        <TableHead
          className="px-4 py-2 border border-black text-left text-foreground h6-semibold !text-textPrimary"
          colSpan={2}>
          {location}
        </TableHead>
      </TableRow>
    </TableHeader>

    <TableBody>
      <TableRow>
        <TableCell className="support-contact-label">Mobile Phone</TableCell>
        <TableCell className="support-contact-value">{mobilePhone}</TableCell>
      </TableRow>
      <TableRow>
        <TableCell className="support-contact-label">Email</TableCell>
        <TableCell className="support-contact-value break-words text-[12px]">
          {email}
        </TableCell>
      </TableRow>
    </TableBody>
  </Table>
)

export default SupportContactTable
