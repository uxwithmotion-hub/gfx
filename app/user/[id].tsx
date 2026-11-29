import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Appbar, Avatar, Button, Chip, Surface, Text, useTheme } from 'react-native-paper';
import { useAppStore } from '../../src/store/useAppStore';
import { FeedbackCard } from '../../src/components/FeedbackCard';
import { ReportBlockModal } from '../../src/components/ReportBlockModal';

export default function PublicUserProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const theme = useTheme();
  const { users, shops, feedbacks, currentUser, toggleFollow, blockUser, showSnackbar } = useAppStore();
  const [safetyModal, setSafetyModal] = useState(false);

  const user = users.find((u) => u.id === id);
  if (!user) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <Appbar.Header>
          <Appbar.BackAction onPress={() => router.back()} />
          <Appbar.Content title="User Profile" />
        </Appbar.Header>
        <View style={{ padding: 20 }}>
          <Text>User not found.</Text>
        </View>
      </View>
    );
  }

  const following = currentUser.following.includes(user.id);
  const postedFeedbacks = feedbacks.filter((fb) => fb.userId === user.id && fb.status === 'Posted');

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => router.back()} />
        <Appbar.Content title="User Profile" titleStyle={{ fontWeight: '700' }} />
        <Appbar.Action icon="dots-vertical" onPress={() => setSafetyModal(true)} />
      </Appbar.Header>

      <ScrollView contentContainerStyle={styles.content}>
        <Surface style={[styles.profileCard, { borderColor: theme.colors.outlineVariant }]} elevation={1}>
          <Avatar.Text size={64} label={user.initials} style={{ backgroundColor: user.color }} color="#FFFFFF" />
          <Text variant="titleLarge" style={{ fontWeight: '700', marginTop: 10 }}>
            {user.publicName}
          </Text>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text variant="titleMedium" style={{ fontWeight: '700' }}>{user.followersCount}</Text>
              <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>Followers</Text>
            </View>
            <View style={styles.statBox}>
              <Text variant="titleMedium" style={{ fontWeight: '700' }}>{user.followingCount}</Text>
              <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>Following</Text>
            </View>
            <View style={styles.statBox}>
              <Text variant="titleMedium" style={{ fontWeight: '700' }}>{postedFeedbacks.length}</Text>
              <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>Posted</Text>
            </View>
          </View>

          <View style={styles.tagsRow}>
            {user.interestTags.map((tag) => (
              <Chip key={tag} compact style={{ backgroundColor: theme.colors.primaryContainer }} textStyle={{ color: theme.colors.onPrimaryContainer }}>
                ★ {tag}
              </Chip>
            ))}
          </View>

          <Button
            mode={following ? 'outlined' : 'contained'}
            onPress={() => toggleFollow(user.id)}
            style={{ width: '100%', marginTop: 14 }}
          >
            {following ? 'Following' : `Follow ${user.publicName}`}
          </Button>
        </Surface>

        <Text variant="titleSmall" style={{ fontWeight: '700', marginBottom: 10 }}>
          Posted Feedback ({postedFeedbacks.length})
        </Text>

        {postedFeedbacks.map((fb) => {
          const shop = shops.find((s) => s.id === fb.shopId);
          if (!shop) return null;
          return (
            <FeedbackCard
              key={fb.id}
              feedback={fb}
              authorName={user.publicName}
              authorInitials={user.initials}
              authorColor={user.color}
              shop={shop}
              showShopHeader
              onPressShop={() => router.push(`/shop/${shop.id}`)}
            />
          );
        })}
      </ScrollView>

      <ReportBlockModal
        visible={safetyModal}
        targetType="user"
        targetLabel={user.publicName}
        onDismiss={() => setSafetyModal(false)}
        onReport={(reason) => {
          setSafetyModal(false);
          showSnackbar(`Reported ${user.publicName} (${reason}) for moderator review.`);
        }}
        onBlockUser={() => {
          setSafetyModal(false);
          blockUser(user.id);
          router.replace('/(tabs)');
        }}
      />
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
  statsRow: { flexDirection: 'row', gap: 28, marginVertical: 14 },
  statBox: { alignItems: 'center' },
  tagsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, justifyContent: 'center' },
});
