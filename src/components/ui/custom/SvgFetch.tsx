/*
 * Created Date: February 24th 2025, 5:29:15 pm
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: February 24th 2025, 5:31:14 pm
 * Modified By: Gerald S. Bellen (gbellen@yondu.com)
 */

import { useEffect, useState } from 'react'
import { NULL_STRING } from '@/utils/fixtures'

export default function InlineSvg({ svgUrl }: { svgUrl?: string }) {
  const [svgContent, setSvgContent] = useState('')

  useEffect(() => {
    if (svgUrl && !NULL_STRING.includes(svgUrl)) {
      fetch(svgUrl)
        .then(res => res.text())
        .then(data => setSvgContent(data))
        .catch(err => console.error('Error fetching SVG:', err))
    }
  }, [svgUrl])

  return svgContent ? (
    <div dangerouslySetInnerHTML={{ __html: svgContent }} />
  ) : (
    <p>Loading...</p>
  )
}
