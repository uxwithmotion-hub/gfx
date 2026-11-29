import React, { useState } from 'react';
import { Linking, ScrollView, StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Appbar, Button, Chip, Surface, Text, useTheme } from 'react-native-paper';
import { useAppStore } from '../../src/store/useAppStore';
import { TrustScoreCard } from '../../src/components/TrustScoreCard';
import { FeedbackCard } from '../../src/components/FeedbackCard';

export default function ShopProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const theme = useTheme();
  const { shops, feedbacks, users, currentUser, showSnackbar } = useAppStore();
  const [showOlder, setShowOlder] = useState(false);

  const shop = shops.find((s) => s.id === id);
  if (!shop) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <Appbar.Header>
          <Appbar.BackAction onPress={() => router.back()} />
          <Appbar.Content title="Shop Profile" />
        </Appbar.Header>
        <View style={{ padding: 20 }}>
          <Text>Shop not found.</Text>
        </View>
      </View>
    );
  }

  const allPosted = feedbacks.filter(
    (fb) => fb.shopId === shop.id && fb.status === 'Posted' && !currentUser.blockedUsers.includes(fb.userId)
  );
  const recentPosted = allPosted.filter((fb) => fb.daysAgo <= 30);
  const olderCount = allPosted.length - recentPosted.length;
  const visibleFeedback = showOlder ? allPosted : recentPosted;

  const openExternal = async (url: string, fallbackMsg: string) => {
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        showSnackbar(fallbackMsg);
      }
    } catch {
      showSnackbar(fallbackMsg);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => router.back()} />
        <Appbar.Content title="Shop Profile" titleStyle={{ fontWeight: '700' }} />
      </Appbar.Header>

      <ScrollView contentContainerStyle={styles.content}>
        <Chip compact style={{ alignSelf: 'flex-start', backgroundColor: theme.colors.primaryContainer, marginBottom: 8 }} textStyle={{ color: theme.colors.onPrimaryContainer, fontSize: 11 }}>
          Invite-only verified shop
        </Chip>
        <Text variant="headlineSmall" style={{ fontWeight: '700' }}>
          {shop.name}
        </Text>
        <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 14 }}>
          {shop.category} · {shop.area}, {shop.city}
        </Text>

        <View style={styles.actionsRow}>
          <Button
            mode="contained-tonal"
            icon="phone"
            style={styles.actionBtn}
            onPress={() => openExternal(`tel:${shop.phone}`, `Dialing ${shop.phone}`)}
          >
            Call
          </Button>
          <Button
            mode="contained-tonal"
            icon="map-marker"
            style={styles.actionBtn}
            onPress={() =>
              openExternal(
                `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(shop.mapsQuery)}`,
                `Opening directions to ${shop.area}`
              )
            }
          >
            Maps
          </Button>
          <Button
            mode="contained-tonal"
            icon="whatsapp"
            style={styles.actionBtn}
            onPress={() => openExternal(`https://wa.me/${shop.whatsapp}`, `Opening WhatsApp for ${shop.name}`)}
          >
            WhatsApp
          </Button>
        </View>

        <TrustScoreCard shop={shop} />

        <Surface style={[styles.card, { borderColor: theme.colors.outlineVariant }]} elevation={1}>
          <View style={styles.rowBetween}>
            <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant, fontWeight: '700' }}>
              AI TAGS FROM VERIFIED VISITS
            </Text>
            <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
              Display only
            </Text>
          </View>
          <View style={styles.tagsWrap}>
            {shop.tags.map((tag) => (
              <Chip key={tag} compact style={{ backgroundColor: theme.colors.primaryContainer }} textStyle={{ color: theme.colors.onPrimaryContainer }}>
                {tag}
              </Chip>
            ))}
          </View>
        </Surface>

        <Surface style={[styles.qrBanner, { backgroundColor: theme.colors.elevation.level1 }]} elevation={0}>
          <View style={{ flex: 1 }}>
            <Text variant="titleSmall" style={{ fontWeight: '700' }}>
              Visited this shop?
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
              Scan the rotating QR at the counter to give verified feedback.
            </Text>
          </View>
          <Button mode="contained" compact onPress={() => router.push('/scan')}>
            Scan QR
          </Button>
        </Surface>

        <View style={[styles.rowBetween, { marginTop: 12, marginBottom: 10 }]}>
          <Text variant="titleSmall" style={{ fontWeight: '700' }}>
            Verified Feedback ({showOlder ? 'All time' : 'Last 30 days'})
          </Text>
          <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
            {visibleFeedback.length} shown
          </Text>
        </View>

        {visibleFeedback.map((fb) => {
          const author = fb.userId === 'me' ? currentUser : users.find((u) => u.id === fb.userId);
          if (!author) return null;
          return (
            <FeedbackCard
              key={fb.id}
              feedback={fb}
              authorName={author.publicName}
              authorInitials={author.initials}
              authorColor={author.color}
              onPressAuthor={fb.userId !== 'me' ? () => router.push(`/user/${author.id}`) : undefined}
            />
          );
        })}

        {!showOlder && olderCount > 0 && (
          <Button mode="outlined" onPress={() => setShowOlder(true)} style={{ marginTop: 4 }}>
            See older feedback ({olderCount} more)
          </Button>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 40 },
  actionsRow: { flexDirection: 'row', gap: 8, marginBottom: 14 },
  actionBtn: { flex: 1 },
  card: { borderRadius: 18, padding: 14, borderWidth: 1, marginBottom: 12, gap: 10 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  tagsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  qrBanner: {
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
});
