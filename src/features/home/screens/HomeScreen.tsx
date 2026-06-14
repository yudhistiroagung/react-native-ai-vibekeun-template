import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { YStack } from 'tamagui';
import { Text, Card } from '../../../components/ui';

export const HomeScreen = () => {
  const { t } = useTranslation('common');

  return (
    <View style={styles.container}>
      <Card elevated width="90%" maxWidth={400}>
        <YStack gap="$4" alignItems="center">
          <Text heading>{t('welcome')}</Text>
          <Text>This is your home screen.</Text>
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
