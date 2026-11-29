import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { CameraView, useCameraPermissions } from 'expo-camera';
import {
  Appbar,
  Button,
  Card,
  Chip,
  Dialog,
  Portal,
  Surface,
  Text,
  TextInput,
  useTheme,
} from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAppStore } from '../src/store/useAppStore';
import { McqOption } from '../src/types/models';

export default function ScanAndFeedbackScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { shops, submitFeedback } = useAppStore();
  const [permission, requestPermission] = useCameraPermissions();

  const [stage, setStage] = useState<'scan' | 'mcq' | 'review'>('scan');
  const [selectedShopId, setSelectedShopId] = useState<string | null>(null);
  const [token, setToken] = useState('');
  const [expiredDialog, setExpiredDialog] = useState(false);

  const [mcqAnswers, setMcqAnswers] = useState<Record<number, McqOption>>({});
  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState('');

  const shop = shops.find((s) => s.id === selectedShopId);

  const startForShop = (shopId: string) => {
    setSelectedShopId(shopId);
    setToken(`JG-${Math.floor(1000 + Math.random() * 9000)}`);
    setMcqAnswers({});
    setRating(0);
    setReviewText('');
    setStage('mcq');
  };

  const handleBarcodeScanned = ({ data }: { data: string }) => {
    if (stage !== 'scan') return;
    if (data.toLowerCase().includes('expired')) {
      setExpiredDialog(true);
      return;
    }
    const matched = shops.find((s) => data.includes(s.id)) ?? shops[0];
    startForShop(matched.id);
  };

  const suggestedTags = Array.from(
    new Set(
      Object.values(mcqAnswers)
        .map((o) => o.tag)
        .filter((t): t is string => Boolean(t))
    )
  );

  const handleSubmit = () => {
    if (!shop || rating < 1) return;
    submitFeedback(shop.id, rating, reviewText, suggestedTags);
    router.replace('/(tabs)/profile');
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Appbar.Header>
        <Appbar.BackAction
          onPress={() => {
            if (stage === 'review') setStage('mcq');
            else if (stage === 'mcq') setStage('scan');
            else router.back();
          }}
        />
        <Appbar.Content
          title={stage === 'scan' ? 'Scan Shop QR' : 'Verified Feedback'}
          titleStyle={{ fontWeight: '700' }}
        />
      </Appbar.Header>

      <ScrollView contentContainerStyle={styles.content}>
        {stage === 'scan' && (
          <>
            <Surface style={styles.cameraBox} elevation={2}>
              {permission?.granted ? (
                <CameraView
                  style={styles.camera}
                  barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
                  onBarcodeScanned={handleBarcodeScanned}
                />
              ) : (
                <View style={styles.cameraPlaceholder}>
                  <MaterialCommunityIcons name="qrcode-scan" size={56} color="#89D8B8" />
                  <Text variant="titleSmall" style={{ color: '#FFFFFF', marginTop: 10 }}>
                    Camera needed to scan in-shop QR
                  </Text>
                  <Button mode="contained-tonal" onPress={requestPermission} style={{ marginTop: 12 }}>
                    Allow Camera
                  </Button>
                </View>
              )}
            </Surface>

            <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 8, fontWeight: '700' }}>
              DEMO TRIGGERS (TEST WITHOUT A PRINTED QR)
            </Text>

            <Card mode="outlined" style={styles.demoCard} onPress={() => startForShop('s1')}>
              <Card.Title
                title="Simulate Valid QR — Roast & Co. Cafe"
                subtitle="Active rotating token · Starts MCQ flow"
                right={(p) => <MaterialCommunityIcons name="chevron-right" size={22} color={theme.colors.primary} style={{ marginRight: 12 }} />}
              />
            </Card>

            <Card mode="outlined" style={styles.demoCard} onPress={() => startForShop('s4')}>
              <Card.Title
                title="Simulate Valid QR — Kesar Bakery"
                subtitle="Building score shop (< 5 reviews)"
                right={(p) => <MaterialCommunityIcons name="chevron-right" size={22} color={theme.colors.primary} style={{ marginRight: 12 }} />}
              />
            </Card>

            <Card
              mode="outlined"
              style={[styles.demoCard, { borderColor: theme.colors.error }]}
              onPress={() => setExpiredDialog(true)}
            >
              <Card.Title
                title="Test Photographed / Expired QR Code"
                titleStyle={{ color: theme.colors.error }}
                subtitle="Verifies rotating token anti-fraud guard"
                right={() => <MaterialCommunityIcons name="shield-alert-outline" size={22} color={theme.colors.error} style={{ marginRight: 12 }} />}
              />
            </Card>
          </>
        )}

        {stage === 'mcq' && shop && (
          <>
            <Surface style={[styles.tokenBar, { backgroundColor: theme.colors.elevation.level1 }]} elevation={0}>
              <View>
                <Text variant="titleSmall" style={{ fontWeight: '700' }}>{shop.name}</Text>
                <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  Verified QR Token #{token}
                </Text>
              </View>
              <Chip compact style={{ backgroundColor: theme.colors.primaryContainer }} textStyle={{ color: theme.colors.onPrimaryContainer }}>
                Step 1 of 2
              </Chip>
            </Surface>

            <Text variant="titleMedium" style={{ fontWeight: '700', marginBottom: 4 }}>
              Quick visit check-in
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 14 }}>
              Answers help AI suggest accurate tags for the moderator. Tags never alter TrustScore.
            </Text>

            {shop.mcqs.map((m, idx) => (
              <Card key={m.q} mode="outlined" style={[styles.mcqCard, { borderColor: theme.colors.outlineVariant }]}>
                <Card.Content style={{ gap: 8 }}>
                  <Text variant="titleSmall" style={{ fontWeight: '700' }}>
                    {idx + 1}. {m.q}
                  </Text>
                  {m.options.map((opt) => {
                    const selected = mcqAnswers[idx]?.label === opt.label;
                    return (
                      <Pressable
                        key={opt.label}
                        onPress={() => setMcqAnswers((prev) => ({ ...prev, [idx]: opt }))}
                        style={[
                          styles.mcqOption,
                          {
                            borderColor: selected ? theme.colors.primary : theme.colors.outlineVariant,
                            backgroundColor: selected ? theme.colors.primaryContainer : 'transparent',
                          },
                        ]}
                      >
                        <Text
                          variant="bodyMedium"
                          style={{
                            color: selected ? theme.colors.onPrimaryContainer : theme.colors.onSurface,
                            fontWeight: selected ? '700' : '400',
                            flex: 1,
                          }}
                        >
                          {opt.label}
                        </Text>
                        {opt.tag && <Chip compact textStyle={{ fontSize: 10 }}>{opt.tag}</Chip>}
                      </Pressable>
                    );
                  })}
                </Card.Content>
              </Card>
            ))}

            <Button
              mode="contained"
              disabled={Object.keys(mcqAnswers).length < shop.mcqs.length}
              onPress={() => setStage('review')}
              contentStyle={{ height: 48 }}
            >
              Continue to Rating &amp; Review
            </Button>
          </>
        )}

        {stage === 'review' && shop && (
          <>
            <Surface style={[styles.tokenBar, { backgroundColor: theme.colors.elevation.level1 }]} elevation={0}>
              <View>
                <Text variant="titleSmall" style={{ fontWeight: '700' }}>{shop.name}</Text>
                <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  Verified QR Token #{token}
                </Text>
              </View>
              <Chip compact style={{ backgroundColor: theme.colors.primaryContainer }} textStyle={{ color: theme.colors.onPrimaryContainer }}>
                Step 2 of 2
              </Chip>
            </Surface>

            <Card mode="outlined" style={[styles.mcqCard, { borderColor: theme.colors.outlineVariant }]}>
              <Card.Content style={{ gap: 14 }}>
                <Text variant="titleSmall" style={{ fontWeight: '700', textAlign: 'center' }}>
                  Rate your overall experience
                </Text>

                <View style={styles.starsPicker}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Pressable key={n} onPress={() => setRating(n)} style={styles.starTap}>
                      <MaterialCommunityIcons
                        name={n <= rating ? 'star' : 'star-outline'}
                        size={34}
                        color={n <= rating ? '#D98A00' : theme.colors.outline}
                      />
                    </Pressable>
                  ))}
                </View>

                <TextInput
                  mode="outlined"
                  label="Share specific details from your visit"
                  multiline
                  numberOfLines={4}
                  value={reviewText}
                  onChangeText={setReviewText}
                />

                <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  Goes through AI pre-screening &amp; a human moderator before publishing. Visible only to you as Pending until posted.
                </Text>
              </Card.Content>
            </Card>

            <Button mode="contained" disabled={rating < 1} onPress={handleSubmit} contentStyle={{ height: 48 }}>
              Submit Feedback
            </Button>
          </>
        )}
      </ScrollView>

      <Portal>
        <Dialog visible={expiredDialog} onDismiss={() => setExpiredDialog(false)}>
          <Dialog.Title>QR Code Expired</Dialog.Title>
          <Dialog.Content>
            <Text variant="bodyMedium">
              This rotating token is no longer valid. Photographed QR codes stop working after rotation to ensure feedback comes from real in-shop visits.
            </Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setExpiredDialog(false)}>Scan Live QR</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 40 },
  cameraBox: {
    height: 240,
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: '#0F1714',
    marginBottom: 16,
  },
  camera: { flex: 1 },
  cameraPlaceholder: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  demoCard: { borderRadius: 16, marginBottom: 10 },
  tokenBar: {
    borderRadius: 14,
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  mcqCard: { borderRadius: 18, marginBottom: 14 },
  mcqOption: {
    borderWidth: 1.5,
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  starsPicker: { flexDirection: 'row', justifyContent: 'center', gap: 10 },
  starTap: { padding: 4 },
});
