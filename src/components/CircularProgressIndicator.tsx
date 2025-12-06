import React, { useState, useEffect } from 'react';
import CircularProgress from 'react-native-circular-progress-indicator';

// Define the props interface
interface CircularProgressIndicatorProps {
  progressValue: number;
}

const CircularProgressIndicator: React.FC<CircularProgressIndicatorProps> = ({ progressValue }) => {
  const [value, setValue] = useState<number>(progressValue);

  useEffect(() => {
    setValue(progressValue); // Update value when progressValue prop changes
  }, [progressValue]);

  return (
    <CircularProgress
      radius={40}
      value={value}
      valueSuffix={'%'}
      activeStrokeColor={'#bc3a3c'}
      inActiveStrokeColor={'#e64272'}
      inActiveStrokeOpacity={0.2}
      inActiveStrokeWidth={10}
      duration={300}
      onAnimationComplete={() => console.log('Animation Completed!')}
    />
  );
};

export default CircularProgressIndicator;
