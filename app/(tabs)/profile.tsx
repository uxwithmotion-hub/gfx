import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Appbar, Avatar, Button, Chip, Surface, Text, useTheme } from 'react-native-paper';
import { useAppStore } from '../../src/store/useAppStore';
import { FeedbackCard } from '../../src/components/FeedbackCard';

export default function MyProfileScreen() {
  const theme = useTheme();
  const router = useRouter();
  const {
    currentUser,
    shops,
    feedbacks,
    isDarkMode,
    toggleTheme,
    signOut,
    simulateModeratorPost,
  } = useAppStore();

  const myFeedbacks = feedbacks.filter((f) => f.userId === 'me');
  const postedCount = myFeedbacks.filter((f) => f.status === 'Posted').length;

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Appbar.Header>
        <Appbar.Content title="My Profile" titleStyle={{ fontWeight: '700' }} />
        <Appbar.Action icon={isDarkMode ? 'weather-sunny' : 'weather-night'} onPress={toggleTheme} />
        <Appbar.Action icon="bell-outline" onPress={() => router.push('/notifications')} />
      </Appbar.Header>

      <ScrollView contentContainerStyle={styles.content}>
        <Surface style={[styles.profileCard, { borderColor: theme.colors.outlineVariant }]} elevation={1}>
          <Avatar.Text size={64} label={currentUser.initials} style={{ backgroundColor: currentUser.color }} color="#FFFFFF" />
          <Text variant="titleLarge" style={{ fontWeight: '700', marginTop: 10 }}>
            {currentUser.publicName}
          </Text>
          <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 2 }}>
            Public name format · Email &amp; mobile hidden from others
          </Text>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text variant="titleMedium" style={{ fontWeight: '700' }}>{currentUser.followers.length}</Text>
              <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>Followers</Text>
            </View>
            <View style={styles.statBox}>
              <Text variant="titleMedium" style={{ fontWeight: '700' }}>{currentUser.following.length}</Text>
              <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>Following</Text>
            </View>
            <View style={styles.statBox}>
              <Text variant="titleMedium" style={{ fontWeight: '700' }}>{postedCount}</Text>
              <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>Posted</Text>
            </View>
          </View>

          <View style={styles.tagsRow}>
            {currentUser.interestTags.map((tag) => (
              <Chip key={tag} compact style={{ backgroundColor: theme.colors.primaryContainer }} textStyle={{ color: theme.colors.onPrimaryContainer }}>
                ★ {tag}
              </Chip>
            ))}
          </View>
          <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 6 }}>
            AI interest tags appear after 3 posted feedbacks in one category
          </Text>
        </Surface>

        <View style={styles.sectionHeader}>
          <Text variant="titleSmall" style={{ fontWeight: '700' }}>
            My Feedback &amp; Moderation Status
          </Text>
          <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
            {myFeedbacks.length} items
          </Text>
        </View>

        {myFeedbacks.map((fb) => {
          const shop = shops.find((s) => s.id === fb.shopId);
          return (
            <FeedbackCard
              key={fb.id}
              feedback={fb}
              authorName={shop?.name ?? 'Shop'}
              authorInitials={currentUser.initials}
              authorColor={currentUser.color}
              showModerationStatus
              onPressAuthor={() => shop && router.push(`/shop/${shop.id}`)}
              onSimulatePost={() => simulateModeratorPost(fb.id)}
            />
          );
        })}

        <Button mode="outlined" onPress={signOut} style={{ marginTop: 12 }}>
          Test Open OTP Sign-Up Screen
        </Button>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 40 },
  profileCard: {
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    alignItems: 'center',
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 28,
    marginVertical: 14,
  },
  statBox: { alignItems: 'center' },
  tagsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, justifyContent: 'center' },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
});
