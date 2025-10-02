import clsx from 'clsx'
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart'

import BarChartLoader from './BarChartLoader'

interface TrendChartProps {
  chartLabel: string
  trendData: Option[]
  legend?: string
  dateFormatOptions?: Intl.DateTimeFormatOptions
  showYAxisLabel?: boolean
  isLoading: boolean
}
const TrendChart: React.FC<TrendChartProps> = ({
  chartLabel,
  trendData,
  legend,
  dateFormatOptions,
  showYAxisLabel,
  isLoading = false,
}) => {
  const chartConfig = {
    views: {
      label: 'Patients:',
    },
  } satisfies ChartConfig

  const handleTickFormatter = (value: string): string => {
    const defaultFormat: Intl.DateTimeFormatOptions = {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }
    const formatOptions: Intl.DateTimeFormatOptions =
      dateFormatOptions ?? defaultFormat

    // Handle "MM/YYYY"
    const mmYyyyRegex: RegExp = /^(1[0-2]|0?[1-9])\/\d{4}$/
    if (mmYyyyRegex.test(value)) {
      const [month, year] = value.split('/').map(Number)
      const date: Date = new Date(year, month - 1, 1)
      return date.toLocaleDateString('en-US', formatOptions)
    }

    // Handle "Month Day Year"
    const parsedDate: Date = new Date(value)
    if (!isNaN(parsedDate.getTime())) {
      return parsedDate.toLocaleDateString('en-US', formatOptions)
    }

    return 'Invalid Date'
  }

  const getTrendingMonth = (data: Option[]): string => {
    const monthCountMap: Map<string, number> = new Map<string, number>()

    data.forEach(item => {
      const date: Date = new Date(item.label)
      const key: string = date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
      })

      monthCountMap.set(key, (monthCountMap.get(key) || 0) + 1)
    })

    const trendMonth = [...monthCountMap.entries()].reduce(
      (maxEntry, currentEntry) =>
        currentEntry[1] > maxEntry[1] ? currentEntry : maxEntry,
      ['', 0],
    )[0]

    return trendMonth
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{chartLabel}</CardTitle>
        <CardDescription
          className={clsx('text-sm', !showYAxisLabel ? 'collapse' : '')}>
          {!isLoading ? getTrendingMonth(trendData) : 'Loading data'}
        </CardDescription>
      </CardHeader>
      <CardContent className="p-0 mr-8">
        {isLoading || !trendData[0].value ? (
          <BarChartLoader barCounts={25} />
        ) : (
          <ChartContainer config={chartConfig}>
            <BarChart accessibilityLayer data={trendData}>
              <CartesianGrid vertical={false} horizontal={false} />
              <XAxis
                dataKey="label"
                interval={0}
                tickMargin={8}
                minTickGap={32}
                tickFormatter={value => handleTickFormatter(value)}
              />
              <YAxis />
              <Bar dataKey="value" fill="var(--chart-2)" barSize={10} />
              <ChartTooltip
                content={<ChartTooltipContent nameKey="views" />}
                cursor={false}
                defaultIndex={1}
              />
            </BarChart>
          </ChartContainer>
        )}
        <CardFooter className="text-sm mt-4">
          {legend ? `Legend: ${legend}` : ''}
        </CardFooter>
      </CardContent>
    </Card>
  )
}

export default TrendChart
