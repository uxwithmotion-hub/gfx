import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Avatar, Button, Card, Chip, IconButton, Surface, Text, useTheme } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Feedback, Shop } from '../types/models';

interface Props {
  feedback: Feedback;
  authorName: string;
  authorInitials: string;
  authorColor: string;
  shop?: Shop;
  showShopHeader?: boolean;
  showModerationStatus?: boolean;
  onPressShop?: () => void;
  onPressAuthor?: () => void;
  onPressReport?: () => void;
  onSimulatePost?: () => void;
}

export function FeedbackCard({
  feedback,
  authorName,
  authorInitials,
  authorColor,
  shop,
  showShopHeader = false,
  showModerationStatus = false,
  onPressShop,
  onPressAuthor,
  onPressReport,
  onSimulatePost,
}: Props) {
  const theme = useTheme();

  const statusColors = {
    Posted: { bg: theme.colors.primaryContainer, fg: theme.colors.onPrimaryContainer },
    Pending: { bg: '#FFEBCC', fg: '#331B00' },
    'Not posted': { bg: theme.colors.errorContainer, fg: theme.colors.onErrorContainer },
  }[feedback.status];

  return (
    <Card mode="outlined" style={[styles.card, { borderColor: theme.colors.outlineVariant }]}>
      <Card.Content style={{ gap: 10 }}>
        <View style={styles.rowBetween}>
          <Pressable style={styles.row} onPress={onPressAuthor} disabled={!onPressAuthor}>
            <Avatar.Text size={34} label={authorInitials} style={{ backgroundColor: authorColor }} color="#FFFFFF" />
            <View>
              <Text variant="titleSmall" style={{ fontWeight: '700' }}>
                {authorName}
              </Text>
              <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                {feedback.timeLabel}
              </Text>
            </View>
          </Pressable>

          {showModerationStatus ? (
            <Chip compact style={{ backgroundColor: statusColors.bg }} textStyle={{ color: statusColors.fg, fontSize: 11, fontWeight: '700' }}>
              {feedback.status}
            </Chip>
          ) : onPressReport ? (
            <IconButton icon="dots-horizontal" size={20} onPress={onPressReport} />
          ) : null}
        </View>

        {showShopHeader && shop && (
          <Pressable onPress={onPressShop}>
            <Surface style={[styles.shopBox, { backgroundColor: theme.colors.elevation.level1 }]} elevation={0}>
              <View style={{ flex: 1 }}>
                <Text variant="titleSmall" style={{ fontWeight: '700' }}>
                  {shop.name}
                </Text>
                <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  {shop.category} · {shop.area}
                </Text>
              </View>
              <Chip
                compact
                style={{
                  backgroundColor: shop.trustScore ? theme.colors.primaryContainer : '#FFEBCC',
                }}
                textStyle={{
                  color: shop.trustScore ? theme.colors.onPrimaryContainer : '#331B00',
                  fontSize: 11,
                  fontWeight: '700',
                }}
              >
                {shop.trustScore ? `${shop.trustScore} Trust` : 'Building'}
              </Chip>
            </Surface>
          </Pressable>
        )}

        <View style={styles.rowBetween}>
          <View style={styles.starsRow}>
            {[1, 2, 3, 4, 5].map((n) => (
              <MaterialCommunityIcons
                key={n}
                name={n <= feedback.rating ? 'star' : 'star-outline'}
                size={16}
                color="#D98A00"
              />
            ))}
          </View>
          <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
            QR Verified
          </Text>
        </View>

        <Text variant="bodyMedium" style={{ lineHeight: 20 }}>
          {feedback.text}
        </Text>

        <View style={styles.tagsRow}>
          {feedback.tags.map((tag) => (
            <Chip key={tag} compact style={{ backgroundColor: theme.colors.elevation.level2 }} textStyle={{ fontSize: 11 }}>
              {tag}
            </Chip>
          ))}
        </View>

        {feedback.ownerReply && (
          <Surface
            style={[
              styles.replyBox,
              { backgroundColor: theme.colors.elevation.level1, borderLeftColor: theme.colors.primary },
            ]}
            elevation={0}
          >
            <Text variant="labelSmall" style={{ color: theme.colors.primary, fontWeight: '700' }}>
              Shopkeeper reply
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 2 }}>
              {feedback.ownerReply}
            </Text>
          </Surface>
        )}

        {showModerationStatus && feedback.status === 'Pending' && onSimulatePost && (
          <Surface style={[styles.pendingBanner, { backgroundColor: theme.colors.elevation.level1 }]} elevation={0}>
            <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant, flex: 1 }}>
              Visible only to you &amp; moderators
            </Text>
            <Button mode="contained-tonal" compact onPress={onSimulatePost}>
              Simulate Post
            </Button>
          </Surface>
        )}

        {showModerationStatus && feedback.status === 'Not posted' && (
          <Text variant="labelSmall" style={{ color: theme.colors.error }}>
            Not posted: {feedback.notPostedReason ?? 'Did not pass moderation guidelines'}. Never shown publicly.
          </Text>
        )}
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 18,
    marginBottom: 12,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  shopBox: {
    borderRadius: 12,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  starsRow: {
    flexDirection: 'row',
    gap: 2,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  replyBox: {
    padding: 10,
    borderRadius: 10,
    borderLeftWidth: 3,
  },
  pendingBanner: {
    padding: 10,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
});
