import "@/theme/unistyles";
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import * as Icons from 'lucide-react-native';
import { CATEGORIES } from '@/constants/mockData';

export const CategorySection = () => {
  const { theme } = useUnistyles();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Categories</Text>
        <TouchableOpacity>
          <Text style={styles.seeAll}>See All</Text>
        </TouchableOpacity>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {CATEGORIES.map((category) => {
          const IconComponent = (Icons as any)[category.icon.charAt(0).toUpperCase() + category.icon.slice(1).replace(/-([a-z])/g, (g: string) => g[1].toUpperCase())] || Icons.Smartphone;
          return (
            <TouchableOpacity key={category.id} style={styles.categoryItem}>
              <View style={styles.iconContainer}>
                <IconComponent size={24} color={theme.colors.primary} />
              </View>
              <Text style={styles.categoryName}>{category.name}</Text>
            </TouchableOpacity>
          );
        })}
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  title: {
    fontSize: theme.typography.size.xl,
    fontWeight: theme.typography.weight.bold,
    color: theme.colors.text,
  },
  seeAll: {
    color: theme.colors.primary,
    fontSize: theme.typography.size.md,
    fontWeight: theme.typography.weight.medium,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.sm,
  },
  categoryItem: {
    alignItems: 'center',
    marginHorizontal: theme.spacing.sm,
    width: 64,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: theme.colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.xs,
  },
  categoryName: {
    fontSize: theme.typography.size.xs,
    color: theme.colors.text,
    textAlign: 'center',
    fontWeight: theme.typography.weight.medium,
  },
}));
