import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { YStack } from 'tamagui';

import { useAuthStore } from '../../auth/store/auth.store';
import { Text, Button, Card } from '../../../components/ui';

export const ProfileScreen = () => {
  const { t } = useTranslation('auth');
  const { user, clearAuth } = useAuthStore();

  const handleLogout = async () => {
    await clearAuth();
  };

  return (
    <View style={styles.container}>
      <Card elevated width="90%" maxWidth={400}>
        <YStack gap="$4" alignItems="center">
          <Text heading>{user?.name || 'User Profile'}</Text>
          <Text>{user?.email}</Text>
          <Button variant="outline" onPress={handleLogout} width="100%">
            {t('logout')}
          </Button>
        </YStack>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F7FA',
  },
});
