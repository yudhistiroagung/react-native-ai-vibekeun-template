import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Button } from '../ui';

interface EmptyStateProps {
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState = ({
  title = 'No Data Found',
  description = 'There is nothing to display right now.',
  actionLabel,
  onAction,
}: EmptyStateProps) => {
  return (
    <View style={styles.container}>
      <Text subheading style={styles.title}>
        {title}
      </Text>
      <Text style={styles.description}>{description}</Text>
      {onAction && actionLabel && (
        <Button onPress={onAction}>
          {actionLabel}
        </Button>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#fff',
  },
  title: {
    marginBottom: 8,
    textAlign: 'center',
  },
  description: {
    color: '#666',
    textAlign: 'center',
    marginBottom: 16,
  },
});
