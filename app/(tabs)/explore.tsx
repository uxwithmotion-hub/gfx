import React, { useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import {
  Appbar,
  Avatar,
  Button,
  Card,
  Chip,
  FAB,
  Searchbar,
  SegmentedButtons,
  Text,
  useTheme,
} from 'react-native-paper';
import { useAppStore } from '../../src/store/useAppStore';

const CATEGORIES = ['All', 'Cafes & Dining', 'Salons & Spa', 'Fitness & Gyms'] as const;

export default function ExploreScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { shops, users, currentUser, toggleFollow } = useAppStore();

  const [mode, setMode] = useState<'shops' | 'people'>('shops');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('All');

  const q = query.trim().toLowerCase();

  const filteredShops = shops.filter((s) => {
    const matchCat = category === 'All' || s.category === category;
    const matchQ =
      !q ||
      s.name.toLowerCase().includes(q) ||
      s.area.toLowerCase().includes(q) ||
      s.tags.some((t) => t.toLowerCase().includes(q));
    return matchCat && matchQ;
  });

  const filteredUsers = users.filter(
    (u) =>
      !currentUser.blockedUsers.includes(u.id) &&
      (!q || u.publicName.toLowerCase().includes(q) || u.interestTags.some((t) => t.toLowerCase().includes(q)))
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Appbar.Header>
        <Appbar.Content title="Explore" titleStyle={{ fontWeight: '700' }} />
        <Appbar.Action icon="bell-outline" onPress={() => router.push('/notifications')} />
      </Appbar.Header>

      <View style={styles.controls}>
        <Searchbar
          placeholder={mode === 'shops' ? 'Search shops, tags, or areas...' : 'Search people by name...'}
          value={query}
          onChangeText={setQuery}
          style={styles.searchbar}
        />

        <SegmentedButtons
          value={mode}
          onValueChange={(v) => setMode(v as 'shops' | 'people')}
          buttons={[
            { value: 'shops', label: 'Shops', icon: 'storefront-outline' },
            { value: 'people', label: 'People', icon: 'account-group-outline' },
          ]}
        />

        {mode === 'shops' && (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipsRow}>
            {CATEGORIES.map((cat) => (
              <Chip key={cat} selected={category === cat} onPress={() => setCategory(cat)}>
                {cat}
              </Chip>
            ))}
          </ScrollView>
        )}
      </View>

      {mode === 'shops' ? (
        <FlatList
          data={filteredShops}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <Card
              mode="outlined"
              style={[styles.card, { borderColor: theme.colors.outlineVariant }]}
              onPress={() => router.push(`/shop/${item.id}`)}
            >
              <Card.Content style={{ gap: 10 }}>
                <View style={styles.rowBetween}>
                  <View style={{ flex: 1 }}>
                    <Text variant="titleMedium" style={{ fontWeight: '700' }}>
                      {item.name}
                    </Text>
                    <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                      {item.category} · {item.area}, {item.city}
                    </Text>
                  </View>
                  <Chip
                    compact
                    style={{ backgroundColor: item.trustScore ? theme.colors.primaryContainer : '#FFEBCC' }}
                    textStyle={{
                      color: item.trustScore ? theme.colors.onPrimaryContainer : '#331B00',
                      fontWeight: '700',
                      fontSize: 11,
                    }}
                  >
                    {item.trustScore ? `${item.trustScore} / 100` : 'Building score'}
                  </Chip>
                </View>

                <View style={styles.tagsWrap}>
                  {item.tags.slice(0, 3).map((t) => (
                    <Chip key={t} compact style={{ backgroundColor: theme.colors.elevation.level2 }} textStyle={{ fontSize: 11 }}>
                      {t}
                    </Chip>
                  ))}
                </View>

                <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  {item.verifiedCount} verified feedbacks
                </Text>
              </Card.Content>
            </Card>
          )}
        />
      ) : (
        <FlatList
          data={filteredUsers}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => {
            const following = currentUser.following.includes(item.id);
            return (
              <Card mode="outlined" style={[styles.card, { borderColor: theme.colors.outlineVariant }]}>
                <Card.Content style={styles.rowBetween}>
                  <Pressable style={styles.userLeft} onPress={() => router.push(`/user/${item.id}`)}>
                    <Avatar.Text size={40} label={item.initials} style={{ backgroundColor: item.color }} color="#FFFFFF" />
                    <View style={{ flex: 1 }}>
                      <Text variant="titleSmall" style={{ fontWeight: '700' }}>
                        {item.publicName}
                      </Text>
                      <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                        {item.followersCount} followers
                      </Text>
                      <View style={[styles.tagsWrap, { marginTop: 6 }]}>
                        {item.interestTags.map((tag) => (
                          <Chip key={tag} compact textStyle={{ fontSize: 10 }}>
                            {tag}
                          </Chip>
                        ))}
                      </View>
                    </View>
                  </Pressable>
                  <Button
                    mode={following ? 'outlined' : 'contained'}
                    compact
                    onPress={() => toggleFollow(item.id)}
                  >
                    {following ? 'Following' : 'Follow'}
                  </Button>
                </Card.Content>
              </Card>
            );
          }}
        />
      )}

      <FAB
        icon="qrcode-scan"
        label="Scan QR"
        onPress={() => router.push('/scan')}
        style={[styles.fab, { backgroundColor: theme.colors.primaryContainer }]}
        color={theme.colors.onPrimaryContainer}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  controls: { paddingHorizontal: 16, gap: 10, paddingBottom: 8 },
  searchbar: { borderRadius: 999 },
  chipsRow: { gap: 8, paddingVertical: 4 },
  listContent: { padding: 16, paddingTop: 8, paddingBottom: 100 },
  card: { borderRadius: 18, marginBottom: 12 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 10 },
  userLeft: { flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 },
  tagsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  fab: { position: 'absolute', right: 16, bottom: 16, borderRadius: 16 },
});
