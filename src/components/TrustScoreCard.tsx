import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Chip, Divider, ProgressBar, Surface, Text, useTheme } from 'react-native-paper';
import { Shop } from '../types/models';

export function TrustScoreCard({ shop }: { shop: Shop }) {
  const theme = useTheme();

  if (shop.trustScore === null || !shop.breakdown) {
    return (
      <Surface style={[styles.buildingCard, { backgroundColor: '#FFEBCC' }]} elevation={0}>
        <View style={styles.rowBetween}>
          <Chip compact style={{ backgroundColor: 'rgba(0,0,0,0.08)' }} textStyle={{ color: '#331B00', fontWeight: '700' }}>
            Building score
          </Chip>
          <Text variant="labelMedium" style={{ color: '#331B00', fontWeight: '700' }}>
            {shop.verifiedCount} / 5 verified feedbacks
          </Text>
        </View>
        <Text variant="bodySmall" style={{ color: '#331B00', marginTop: 8, lineHeight: 18 }}>
          TrustScore unlocks after 5 moderator-verified QR visits so early scores stay fair and reliable.
        </Text>
      </Surface>
    );
  }

  const b = shop.breakdown;
  const metrics = [
    { label: 'Satisfaction', value: b.satisfaction },
    { label: 'Service quality', value: b.serviceQuality },
    { label: 'Issue resolution', value: b.issueResolution },
    { label: 'Owner response rate', value: b.responseRate },
  ];

  return (
    <Surface style={[styles.card, { borderColor: theme.colors.outlineVariant }]} elevation={1}>
      <View style={styles.rowBetween}>
        <View>
          <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
            TRUSTSCORE V1
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 4 }}>
            <Text variant="headlineMedium" style={{ color: theme.colors.primary, fontWeight: '700' }}>
              {shop.trustScore}
            </Text>
            <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
              / 100
            </Text>
          </View>
        </View>
        <View style={{ alignItems: 'flex-end', gap: 4 }}>
          <Chip compact style={{ backgroundColor: theme.colors.primaryContainer }} textStyle={{ color: theme.colors.onPrimaryContainer, fontSize: 11 }}>
            {b.positiveCount} positive · {b.negativeCount} negative
          </Chip>
          <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
            {shop.verifiedCount} verified visits
          </Text>
        </View>
      </View>

      <Divider style={{ marginVertical: 12 }} />

      {metrics.map((m) => (
        <View key={m.label} style={{ marginBottom: 10 }}>
          <View style={styles.rowBetween}>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
              {m.label}
            </Text>
            <Text variant="labelMedium" style={{ fontWeight: '700' }}>
              {m.value}%
            </Text>
          </View>
          <ProgressBar progress={m.value / 100} color={theme.colors.primary} style={styles.bar} />
        </View>
      ))}
    </Surface>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    marginBottom: 12,
  },
  buildingCard: {
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bar: {
    height: 6,
    borderRadius: 999,
    marginTop: 5,
  },
});
