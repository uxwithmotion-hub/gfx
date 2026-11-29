import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, Divider, List, Modal, Portal, Text, useTheme } from 'react-native-paper';

interface Props {
  visible: boolean;
  targetType: 'feedback' | 'user';
  targetLabel: string;
  onDismiss: () => void;
  onReport: (reason: string) => void;
  onBlockUser?: () => void;
}

const REASONS = [
  'Fake or spam',
  'Abusive language',
  'Irrelevant to shop',
  'Duplicate submission',
];

export function ReportBlockModal({
  visible,
  targetType,
  targetLabel,
  onDismiss,
  onReport,
  onBlockUser,
}: Props) {
  const theme = useTheme();

  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={onDismiss}
        contentContainerStyle={[styles.modal, { backgroundColor: theme.colors.surface }]}
      >
        <Text variant="titleMedium" style={{ fontWeight: '700', marginBottom: 4 }}>
          Report {targetType === 'user' ? targetLabel : 'Feedback'}
        </Text>
        <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 12 }}>
          Moderators review every report. Negative feedback is never removed unless it breaks rules.
        </Text>

        {REASONS.map((reason) => (
          <List.Item
            key={reason}
            title={reason}
            right={(props) => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => onReport(reason)}
            style={styles.item}
          />
        ))}

        {targetType === 'user' && onBlockUser && (
          <View style={{ marginTop: 8 }}>
            <Divider style={{ marginBottom: 12 }} />
            <Button
              mode="contained"
              buttonColor={theme.colors.errorContainer}
              textColor={theme.colors.onErrorContainer}
              onPress={onBlockUser}
            >
              Block {targetLabel}
            </Button>
          </View>
        )}
      </Modal>
    </Portal>
  );
}

const styles = StyleSheet.create({
  modal: {
    margin: 20,
    padding: 20,
    borderRadius: 24,
  },
  item: {
    paddingHorizontal: 0,
  },
});
