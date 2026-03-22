import "@/theme/unistyles";
import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { FLASH_SALE } from '@/constants/mockData';

export const FlashSale = () => {
  const { theme } = useUnistyles();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Flash Sale</Text>
        <View style={styles.timer}>
          <Text style={styles.timerText}>02:45:12</Text>
        </View>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.content}>
        {FLASH_SALE.map((item) => (
          <TouchableOpacity key={item.id} style={styles.item}>
            <View style={styles.imageContainer}>
              <Image source={typeof item.image === 'string' ? { uri: item.image } : item.image} style={styles.image} />
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{item.discount}</Text>
              </View>
            </View>
            <Text style={styles.price}>Rs. {item.price.toLocaleString()}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create((theme) => ({
  container: {
    paddingVertical: theme.spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  title: {
    fontSize: theme.typography.size.xl,
    fontWeight: theme.typography.weight.bold,
    color: theme.colors.text,
  },
  timer: {
    backgroundColor: theme.colors.sale,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 2,
    borderRadius: 4,
  },
  timerText: {
    color: theme.colors.white,
    fontSize: theme.typography.size.xs,
    fontWeight: theme.typography.weight.bold,
  },
  content: {
    paddingHorizontal: theme.spacing.md,
  },
  item: {
    marginRight: theme.spacing.md,
    width: 140,
    gap: theme.spacing.xs,
  },
  imageContainer: {
    width: 140,
    height: 140,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: theme.colors.surface,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  badge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: theme.colors.sale,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  badgeText: {
    color: theme.colors.white,
    fontSize: 10,
    fontWeight: 'bold',
  },
  price: {
    fontSize: theme.typography.size.md,
    fontWeight: theme.typography.weight.bold,
    color: theme.colors.text,
  },
}));
