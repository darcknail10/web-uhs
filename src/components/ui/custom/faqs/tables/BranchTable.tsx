/*
 * Created Date: July 30th 2025, 11:20:53 am
 * Author: Paolo Manlangit (pmanlangit@yondu.com)
 * Last Modified: July 30th 2025, 5:36:08 pm
 * Modified By: Paolo Manlangit (pmanlangit@yondu.com)
 */

import React from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

type BranchData = {
  branch: string
  contact: ContactItem[]
  hours: string[]
  location: string
}

type BranchTableProps = {
  header: string[]
  data: BranchData[]
  centerContact?: boolean
}

type ContactItem = {
  value: string
  align?: 'center' | 'left'
  className?: string
}

const BranchTable: React.FC<BranchTableProps> = ({ header, data }) => (
  <div>
    <Table className="border rounded-lg shadow-md text-center">
      <TableHeader>
        <TableRow>
          {header.map(item => (
            <TableHead key={item} className="text-center">
              {item}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map(branch => (
          <TableRow key={branch.branch}>
            <TableCell>{branch.branch}</TableCell>
            <TableCell>
              {branch.contact.map((contactItem, idx) => (
                <p
                  key={idx}
                  className={`whitespace-pre-line ${
                    contactItem.align === 'left'
                      ? 'text-left'
                      : 'text-center w-full'
                  } ${contactItem.className ?? ''}`}>
                  {contactItem.value || '\u00A0'}
                </p>
              ))}
            </TableCell>
            <TableCell>
              {branch.hours.map(hour => (
                <p key={hour} className="whitespace-nowrap">
                  {hour || '\u00A0'}
                </p>
              ))}
            </TableCell>
            <TableCell>{branch.location}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </div>
)

export default BranchTable
