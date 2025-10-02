/*
 * Created Date: July 17th 2025, 11:22:04 am
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import React, { useEffect, useRef, useState } from 'react'

interface SignaturePadProps {
  onSaveSignature: (url: string) => void
  currentSignature?: string
  requiredField?: boolean
  showValidation?: boolean
  onValidationError?: (hasError: boolean, errorMessage?: string) => void
  resetSignature?: boolean
  onResetComplete?: () => void
}

const SignaturePad: React.FC<SignaturePadProps> = ({
  onSaveSignature,
  currentSignature,
  resetSignature,
  onResetComplete,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [lastPoint, setLastPoint] = useState<{ x: number; y: number } | null>(
    null,
  )
  const [signature, setSignature] = useState<string>('')

  useEffect(() => {
    const canvas = canvasRef.current

    const setup = () => {
      if (!canvas) return

      const rect = canvas.getBoundingClientRect()
      const ctx = canvas.getContext('2d')
      const devicePixelRatio = window.devicePixelRatio || 1
      canvas.width = rect.width * devicePixelRatio
      canvas.height = rect.height * devicePixelRatio
      ctx?.scale(devicePixelRatio, devicePixelRatio)

      if (currentSignature) {
        const img = new Image()
        img.onload = () => {
          ctx?.clearRect(0, 0, rect.width, rect.height)
          ctx!.fillStyle = '#ffffff'
          ctx!.fillRect(0, 0, rect.width, rect.height)
          ctx?.drawImage(img, 0, 0, rect.width, rect.height)
          setSignature(currentSignature)
        }
        img.src = currentSignature
      } else {
        ctx!.strokeStyle = '#2D572C'
        ctx!.lineWidth = 2
        ctx!.lineCap = 'round'
        ctx!.lineJoin = 'round'
        ctx!.fillStyle = '#ffffff'
        ctx!.fillRect(0, 0, rect.width, rect.height)
      }
    }

    // Run on mount and on window resize
    const resizeAndSetup = () => {
      requestAnimationFrame(setup)
    }

    resizeAndSetup()
    window.addEventListener('resize', resizeAndSetup)

    return () => {
      window.removeEventListener('resize', resizeAndSetup)
    }
  }, [currentSignature])

  useEffect(() => {
    if (resetSignature) {
      clearSignature()
      if (typeof onResetComplete === 'function') {
        onResetComplete()
      }
    }
  }, [resetSignature])

  const resizeCanvasToFixedSize = (
    canvas: HTMLCanvasElement,
    width: number,
    height: number,
  ) => {
    const resized = document.createElement('canvas')
    resized.width = width
    resized.height = height

    const ctx = resized.getContext('2d')
    if (ctx) {
      ctx.drawImage(canvas, 0, 0, width, height)
    }

    return resized
  }

  const getCanvasPoint = (
    e:
      | React.MouseEvent<HTMLCanvasElement>
      | React.TouchEvent<HTMLCanvasElement>,
  ) => {
    const canvas = canvasRef.current
    if (!canvas) return { x: 0, y: 0 }

    const rect = canvas.getBoundingClientRect()
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY

    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
    }
  }

  const startDrawing = (
    e:
      | React.MouseEvent<HTMLCanvasElement>
      | React.TouchEvent<HTMLCanvasElement>,
  ) => {
    e.preventDefault()

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')

    ctx?.beginPath()
    setLastPoint(getCanvasPoint(e))

    setIsDrawing(true)
  }

  const draw = (
    e:
      | React.MouseEvent<HTMLCanvasElement>
      | React.TouchEvent<HTMLCanvasElement>,
  ) => {
    e.preventDefault()
    if (!isDrawing || !lastPoint) return
    const ctx = canvasRef.current?.getContext('2d')
    const currentPoint = getCanvasPoint(e)
    ctx?.beginPath()
    ctx?.moveTo(lastPoint.x, lastPoint.y)
    ctx?.lineTo(currentPoint.x, currentPoint.y)
    ctx?.stroke()
    setLastPoint(currentPoint)
  }

  const stopDrawing = () => {
    setIsDrawing(false)
    setLastPoint(null)
    saveSignature()
  }

  const saveSignature = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const imageData = ctx?.getImageData(0, 0, canvas.width, canvas.height)
    const data = imageData?.data || []
    const hasDrawing = Array.from(data).some(
      (val, i) =>
        i % 4 === 0 &&
        !(data[i] === 255 && data[i + 1] === 255 && data[i + 2] === 255),
    )
    if (hasDrawing) {
      const resizedCanvas = resizeCanvasToFixedSize(canvas, 200, 200)
      const dataURL = resizedCanvas.toDataURL('image/png')
      setSignature(dataURL)
      onSaveSignature(dataURL)
    } else {
      setSignature('')
      onSaveSignature('')
    }
  }

  const clearSignature = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const rect = canvas.getBoundingClientRect()

    if (ctx) {
      ctx.clearRect(0, 0, rect.width, rect.height)
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(0, 0, rect.width, rect.height)

      // Re-initialize the context
      ctx.strokeStyle = '#2D572C'
      ctx.lineWidth = 2
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'

      ctx.beginPath()
    }

    setIsDrawing(false)
    setLastPoint(null)
    setSignature('')
    onSaveSignature('')
  }

  return (
    <div className="w-full max-w-2xl mx-auto p-6 bg-white rounded-lg border border-gray-300">
      <canvas
        ref={canvasRef}
        className="w-full h-48 rounded-lg cursor-crosshair"
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={stopDrawing}
        onMouseLeave={stopDrawing}
        onTouchStart={startDrawing}
        onTouchMove={draw}
        onTouchEnd={stopDrawing}
      />
      {!signature && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none text-gray-400 text-sm">
          Sign here with your mouse or touch device
        </div>
      )}
    </div>
  )
}

export default SignaturePad
