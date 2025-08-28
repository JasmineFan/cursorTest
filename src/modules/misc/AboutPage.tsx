import React from 'react';
import { Card, CardContent, Typography } from '@mui/material';

export function AboutPage(): JSX.Element {
  return (
    <Card>
      <CardContent>
        <Typography variant="h4" gutterBottom>关于</Typography>
        <Typography>这是一个使用 React、TypeScript、MUI、ECharts、Cesium、Resium 构建的标准化前端模板。</Typography>
      </CardContent>
    </Card>
  );
}


