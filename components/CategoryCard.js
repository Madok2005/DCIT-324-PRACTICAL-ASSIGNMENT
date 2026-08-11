import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radii } from '../theme/theme';

export default function CategoryCard({ category, onPress }) {
  const { title, count, image, icon, tint, iconColor } = category;

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={styles.card}
      onPress={onPress}
    >
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.count}>{count} Tasks</Text>

      <View style={styles.illustrationWrap}>
        {image ? (
          <Image source={image} style={styles.image} resizeMode="contain" />
        ) : (
          <View style={[styles.iconTile, { backgroundColor: tint }]}>
            <Ionicons name={icon} size={40} color={iconColor} />
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 176,
    height: 192,
    backgroundColor: colors.cardBackground,
    borderRadius: radii.card,
    padding: 16,
    marginRight: 14,
    overflow: 'hidden',
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  count: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  illustrationWrap: {
    flex: 1,
    marginTop: 8,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  iconTile: {
    width: 88,
    height: 88,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
});
