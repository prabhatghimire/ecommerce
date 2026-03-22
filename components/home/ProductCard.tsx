import "@/theme/unistyles";
import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Star, Heart } from 'lucide-react-native';
import { Link } from 'expo-router';

export const ProductCard = ({ product }: { product: any }) => {
  const { theme } = useUnistyles();

  return (
    <Link href={`/product/${product.id}`} asChild>
      <TouchableOpacity style={styles.container}>
        <View style={styles.imageContainer}>
          <Image source={typeof product.image === 'string' ? { uri: product.image } : product.image} style={styles.image} resizeMode="cover" />
          <TouchableOpacity style={styles.favoriteButton}>
            <Heart size={16} color={theme.colors.subtext} />
          </TouchableOpacity>
        </View>
        <View style={styles.info}>
          <Text style={styles.name} numberOfLines={1}>{product.name}</Text>
          <View style={styles.ratingRow}>
            <Star size={12} color={theme.colors.rating} fill={theme.colors.rating} />
            <Text style={styles.rating}>{product.rating}</Text>
          </View>
          <Text style={styles.price}>Rs. {product.price.toLocaleString()}</Text>
        </View>
      </TouchableOpacity>
    </Link>
  );
};

const styles = StyleSheet.create((theme) => ({
  container: {
    backgroundColor: theme.colors.cardBackground,
    borderRadius: 16,
    padding: theme.spacing.sm,
    width: '48%',
    marginBottom: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.surface,
  },
  imageContainer: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: theme.colors.surface,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  favoriteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(255,255,255,0.8)',
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  info: {
    marginTop: theme.spacing.sm,
    gap: theme.spacing.xs,
  },
  name: {
    fontSize: theme.typography.size.sm,
    fontWeight: theme.typography.weight.medium,
    color: theme.colors.text,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rating: {
    fontSize: theme.typography.size.xs,
    color: theme.colors.subtext,
  },
  price: {
    fontSize: theme.typography.size.md,
    fontWeight: theme.typography.weight.bold,
    color: theme.colors.primary,
  },
}));
