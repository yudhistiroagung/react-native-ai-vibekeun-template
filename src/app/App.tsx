import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { QueryClientProvider } from '@tanstack/react-query';
import { TamaguiProvider, Theme } from 'tamagui';

// Initialize i18n
import '../config/i18n';

import config from '../config/tamagui.config';
import { queryClient } from '../config/queryClient';
import { RootNavigator } from './navigators/RootNavigator';
import { ErrorBoundary } from '../components/common/ErrorBoundary';

export default function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <TamaguiProvider config={config} defaultTheme="light">
          <Theme name="light">
            <NavigationContainer>
              <RootNavigator />
            </NavigationContainer>
          </Theme>
        </TamaguiProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}
