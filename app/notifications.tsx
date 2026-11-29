import React, { useEffect } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Appbar, Card, Divider, List, Switch, Text, useTheme } from 'react-native-paper';
import { useAppStore } from '../src/store/useAppStore';

export default function NotificationsScreen() {
  const router = useRouter();
  const theme = useTheme();
  const { notifications, currentUser, toggleNotifPref, markNotificationsRead } = useAppStore();

  useEffect(() => {
    markNotificationsRead();
  }, []);

  const prefs = currentUser.notifPrefs;

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => router.back()} />
        <Appbar.Content title="Notifications" titleStyle={{ fontWeight: '700' }} />
      </Appbar.Header>

      <ScrollView contentContainerStyle={styles.content}>
        <Text variant="labelSmall" style={styles.sectionLabel}>
          RECENT ACTIVITY
        </Text>
        <Card mode="outlined" style={[styles.card, { borderColor: theme.colors.outlineVariant }]}>
          {notifications.map((n, i) => (
            <React.Fragment key={n.id}>
              <List.Item title={n.text} titleNumberOfLines={2} description={n.time} />
              {i < notifications.length - 1 && <Divider />}
            </React.Fragment>
          ))}
        </Card>

        <Text variant="labelSmall" style={[styles.sectionLabel, { marginTop: 18 }]}>
          PUSH NOTIFICATION PREFERENCES
        </Text>
        <Card mode="outlined" style={[styles.card, { borderColor: theme.colors.outlineVariant }]}>
          <List.Item
            title="New follower"
            description="When someone follows your profile"
            right={() => <Switch value={prefs.newFollower} onValueChange={() => toggleNotifPref('newFollower')} />}
          />
          <Divider />
          <List.Item
            title="Feedback moderation status"
            description="When your feedback is posted or not posted"
            right={() => <Switch value={prefs.feedbackStatus} onValueChange={() => toggleNotifPref('feedbackStatus')} />}
          />
          <Divider />
          <List.Item
            title="Following activity"
            description="When someone you follow posts feedback"
            right={() => <Switch value={prefs.followingPosted} onValueChange={() => toggleNotifPref('followingPosted')} />}
          />
        </Card>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 40 },
  sectionLabel: { opacity: 0.7, fontWeight: '700', marginBottom: 8 },
  card: { borderRadius: 18, overflow: 'hidden' },
});
