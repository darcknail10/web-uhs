/*
 * Created Date: January 17th 2025, 1:08:18 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: February 25th 2025, 3:21:03 pm
 * Modified By: <John Carlo Castro> (jcastro@yondu.com)
 */

import React, { FC } from 'react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

const FaqsAccordion: FC<IFaqsAccordionProps> = ({ contents }) => {
  return (
    <Accordion type="multiple" className="w-full">
      {contents.map(content => {
        const isBranchInfo = content.topic === 'Branch Information'

        return (
          <AccordionItem
            key={content.topic}
            value={content.topic}
            className="flex flex-col gap-3 py-3">
            {isBranchInfo ? (
              <div>
                <p className="p-0 hover:no-underline normal-case font-poppins-bold text-base mb-2">
                  {content.topic}
                </p>
                {content.content}
              </div>
            ) : (
              <AccordionTrigger className="p-0 hover:no-underline normal-case font-poppins-bold text-base">
                {content.topic}
              </AccordionTrigger>
            )}
            {!isBranchInfo && (
              <AccordionContent>{content.content}</AccordionContent>
            )}
          </AccordionItem>
        )
      })}
    </Accordion>
  )
}

export default FaqsAccordion
