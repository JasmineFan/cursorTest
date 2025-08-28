import React from 'react';
import { Card, CardContent, Typography } from '@mui/material';
import { Viewer, Entity, CameraFlyTo } from 'resium';
import * as Cesium from 'cesium';

export function GlobePage(): JSX.Element {
  const position = Cesium.Cartesian3.fromDegrees(116.4074, 39.9042, 3000000);
  return (
    <Card>
      <CardContent>
        <Typography variant="h4" gutterBottom>3D 地球</Typography>
        <div style={{ height: 500 }}>
          <Viewer full={false} timeline={false} animation={false}>
            <CameraFlyTo destination={position} duration={2} />
            <Entity name="Beijing" position={Cesium.Cartesian3.fromDegrees(116.4074, 39.9042)} point={{ pixelSize: 12, color: Cesium.Color.RED }} />
          </Viewer>
        </div>
      </CardContent>
    </Card>
  );
}


