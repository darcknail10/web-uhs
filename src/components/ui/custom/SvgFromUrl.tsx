/*
 * Created Date: February 20th 2025, 10:19:49 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: February 20th 2025, 12:33:40 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { createElement, ReactNode, useEffect, useState } from 'react'

interface ISvgFromUrlProps {
  url: string
}

const innerFunction = (element: HTMLElement | Element): ReactNode => {
  const tagName: string = element.tagName
  const _props: Record<string, string | null> = {}

  for (const attribute of element.attributes) {
    if (attribute.nodeName) {
      _props[attribute.nodeName] = attribute.nodeValue
    }
  }

  const children = Array.from(element.children).map(item => innerFunction(item))
  return createElement(tagName, _props, children)
}

const convertDocumentElementToReact = (element: HTMLElement): ReactNode => {
  try {
    return innerFunction(element)
  } catch (error) {
    console.error('SVG Image Loading error:', error)
    return createElement('span', {}, 'Error loading svg image')
  }
}

const SvgFromUrl = ({ url }: ISvgFromUrlProps) => {
  const [svgComponent, setSvgComponent] = useState<ReactNode | null>(null)
  const [loading, setLoading] = useState<boolean>(false)

  useEffect(() => {
    setLoading(true)

    fetch(url)
      .then(result => result.text())
      .then(result => {
        const domParser = new DOMParser()
        const ele = domParser.parseFromString(result, 'image/svg+xml')

        ele.documentElement.setAttribute('width', '40px')
        ele.documentElement.setAttribute('height', '40px')

        setSvgComponent(convertDocumentElementToReact(ele.documentElement))
        setLoading(false)
      })
  }, [])

  return loading ? '...' : svgComponent
}

export default SvgFromUrl
