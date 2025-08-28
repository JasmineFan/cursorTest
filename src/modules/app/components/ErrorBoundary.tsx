import React from 'react';
import { Alert, AlertTitle } from '@mui/material';

type Props = { children: React.ReactNode };
type State = { hasError: boolean; error?: Error };

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error('Uncaught error:', error, errorInfo);
  }

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <Alert severity="error">
          <AlertTitle>应用出现错误</AlertTitle>
          {this.state.error?.message}
        </Alert>
      );
    }
    return this.props.children;
  }
}


