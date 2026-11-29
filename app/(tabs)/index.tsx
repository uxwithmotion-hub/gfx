import React, { useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Appbar, Badge, Button, Chip, FAB, Surface, Text, useTheme } from 'react-native-paper';
import { useAppStore } from '../../src/store/useAppStore';
import { FeedbackCard } from '../../src/components/FeedbackCard';
import { ReportBlockModal } from '../../src/components/ReportBlockModal';

export default function FollowingFeedScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { currentUser, users, shops, feedbacks, notifications, showSnackbar } = useAppStore();
  const [reportFbId, setReportFbId] = useState<string | null>(null);

  const unreadCount = notifications.filter((n) => n.unread).length;
  const feedItems = feedbacks.filter(
    (fb) =>
      fb.status === 'Posted' &&
      currentUser.following.includes(fb.userId) &&
      !currentUser.blockedUsers.includes(fb.userId)
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Appbar.Header>
        <Appbar.Content title="JustGroww" titleStyle={{ fontWeight: '700' }} />
        <View>
          <Appbar.Action icon="bell-outline" onPress={() => router.push('/notifications')} />
          {unreadCount > 0 && <Badge size={8} style={styles.badgeDot} />}
        </View>
      </Appbar.Header>

      <FlatList
        data={feedItems}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.headerRow}>
            <View>
              <Text variant="titleSmall" style={{ fontWeight: '700' }}>
                Following Feed
              </Text>
              <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Moderator-verified feedback from people you follow
              </Text>
            </View>
            <Chip compact style={{ backgroundColor: theme.colors.primaryContainer }} textStyle={{ color: theme.colors.onPrimaryContainer, fontSize: 11 }}>
              {currentUser.following.length} following
            </Chip>
          </View>
        }
        ListEmptyComponent={
          <Surface style={[styles.emptyCard, { backgroundColor: theme.colors.elevation.level1 }]} elevation={0}>
            <Text variant="titleMedium" style={{ fontWeight: '700', marginBottom: 6 }}>
              Your Following feed is quiet
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center', marginBottom: 14 }}>
              Follow people in Explore to see their moderator-verified shop visits here.
            </Text>
            <Button mode="contained" onPress={() => router.push('/(tabs)/explore')}>
              Find people to follow
            </Button>
          </Surface>
        }
        renderItem={({ item }) => {
          const author = users.find((u) => u.id === item.userId);
          const shop = shops.find((s) => s.id === item.shopId);
          if (!author || !shop) return null;
          return (
            <FeedbackCard
              feedback={item}
              authorName={author.publicName}
              authorInitials={author.initials}
              authorColor={author.color}
              shop={shop}
              showShopHeader
              onPressShop={() => router.push(`/shop/${shop.id}`)}
              onPressAuthor={() => router.push(`/user/${author.id}`)}
              onPressReport={() => setReportFbId(item.id)}
            />
          );
        }}
      />

      <FAB
        icon="qrcode-scan"
        label="Scan QR"
        onPress={() => router.push('/scan')}
        style={[styles.fab, { backgroundColor: theme.colors.primaryContainer }]}
        color={theme.colors.onPrimaryContainer}
      />

      <ReportBlockModal
        visible={!!reportFbId}
        targetType="feedback"
        targetLabel="Feedback"
        onDismiss={() => setReportFbId(null)}
        onReport={(reason) => {
          setReportFbId(null);
          showSnackbar(`Report submitted (${reason}) for moderator review.`);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  badgeDot: { position: 'absolute', top: 10, right: 10 },
  listContent: { padding: 16, paddingBottom: 100 },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  emptyCard: {
    padding: 24,
    borderRadius: 18,
    alignItems: 'center',
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
    borderRadius: 16,
  },
});
