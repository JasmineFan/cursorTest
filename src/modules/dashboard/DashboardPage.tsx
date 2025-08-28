import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import { Card, CardContent, Grid, Typography } from '@mui/material';

export function DashboardPage(): JSX.Element {
  const chartRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;
    const chart = echarts.init(chartRef.current);
    const option = {
      title: { text: '示例折线图' },
      tooltip: { trigger: 'axis' },
      xAxis: { type: 'category', data: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'] },
      yAxis: { type: 'value' },
      series: [{ data: [120, 200, 150, 80, 70, 110, 130], type: 'line', smooth: true }],
    } as echarts.EChartsOption;
    chart.setOption(option);
    const onResize = () => chart.resize();
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      chart.dispose();
    };
  }, []);

  return (
    <Grid container spacing={2}>
      <Grid item xs={12}>
        <Typography variant="h4">仪表盘</Typography>
      </Grid>
      <Grid item xs={12} md={8}>
        <Card>
          <CardContent>
            <div ref={chartRef} style={{ height: 360 }} />
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}


