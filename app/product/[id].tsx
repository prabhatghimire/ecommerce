import "@/theme/unistyles";
import React, { useState } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ChevronLeft, Heart, Star, Share2 } from 'lucide-react-native';
import { PRODUCTS } from '@/constants/mockData';

const { width } = Dimensions.get('window');

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { theme } = useUnistyles();
  
  const product = PRODUCTS.find(p => p.id === id) || PRODUCTS[0];
  const [selectedColor, setSelectedColor] = useState(product.variations?.[0]?.id || null);

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.iconButton}>
          <ChevronLeft size={24} color={theme.colors.text} />
        </TouchableOpacity>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.iconButton}>
            <Share2 size={24} color={theme.colors.text} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <Heart size={24} color={theme.colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.imageContainer}>
          <Image source={typeof product.image === 'string' ? { uri: product.image } : product.image} style={styles.image} resizeMode="contain" />
        </View>

        <View style={styles.content}>
          <View style={styles.infoRow}>
            <View style={styles.titleContainer}>
              <Text style={styles.category}>{product.category}</Text>
              <Text style={styles.name}>{product.name}</Text>
            </View>
            <Text style={styles.price}>Rs. {product.price.toLocaleString()}</Text>
          </View>

          <View style={styles.ratingSection}>
            <View style={styles.ratingRow}>
              <Star size={18} color={theme.colors.rating} fill={theme.colors.rating} />
              <Text style={styles.ratingText}>{product.rating} ({product.reviews} Reviews)</Text>
            </View>
            <View style={styles.stockBadge}>
              <Text style={styles.stockText}>In Stock</Text>
            </View>
          </View>

          {product.variations && (
            <View style={styles.variationSection}>
              <Text style={styles.sectionTitle}>Color</Text>
              <View style={styles.colorRow}>
                {product.variations.map((color: any) => (
                  <TouchableOpacity
                    key={color.id}
                    onPress={() => setSelectedColor(color.id)}
                    style={[
                      styles.colorCircle,
                      { backgroundColor: color.hex },
                      selectedColor === color.id && styles.selectedColor
                    ]}
                  />
                ))}
              </View>
            </View>
          )}

          <View style={styles.descriptionSection}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.description}>{product.description}</Text>
          </View>
          
          <View style={styles.reviewsSection}>
            <Text style={styles.sectionTitle}>Reviews</Text>
            <View style={styles.reviewPlaceholder}>
              <Text style={styles.reviewText}>No reviews yet. Be the first to review!</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.cartButton}>
          <Text style={styles.cartButtonText}>Add to Cart</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buyButton}>
          <Text style={styles.buyButtonText}>Buy Now</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    alignItems: 'center',
    zIndex: 10,
  },
  headerActions: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: theme.colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageContainer: {
    width: width,
    height: width * 0.8,
    backgroundColor: theme.colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '90%',
    height: '90%',
  },
  content: {
    padding: theme.spacing.lg,
    gap: theme.spacing.lg,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  titleContainer: {
    flex: 1,
    marginRight: theme.spacing.md,
  },
  category: {
    fontSize: theme.typography.size.sm,
    color: theme.colors.primary,
    fontWeight: theme.typography.weight.medium,
    marginBottom: 4,
  },
  name: {
    fontSize: theme.typography.size.xxl,
    fontWeight: theme.typography.weight.bold,
    color: theme.colors.text,
  },
  price: {
    fontSize: theme.typography.size.xl,
    fontWeight: theme.typography.weight.bold,
    color: theme.colors.primary,
  },
  ratingSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  ratingText: {
    fontSize: theme.typography.size.md,
    color: theme.colors.subtext,
  },
  stockBadge: {
    backgroundColor: 'rgba(82, 196, 26, 0.1)',
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: 8,
  },
  stockText: {
    color: theme.colors.success,
    fontSize: theme.typography.size.sm,
    fontWeight: theme.typography.weight.bold,
  },
  sectionTitle: {
    fontSize: theme.typography.size.lg,
    fontWeight: theme.typography.weight.bold,
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
  },
  variationSection: {
    gap: theme.spacing.sm,
  },
  colorRow: {
    flexDirection: 'row',
    gap: theme.spacing.md,
  },
  colorCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedColor: {
    borderColor: theme.colors.primary,
  },
  descriptionSection: {
    gap: theme.spacing.sm,
  },
  description: {
    fontSize: theme.typography.size.md,
    color: theme.colors.subtext,
    lineHeight: 22,
  },
  reviewsSection: {
    gap: theme.spacing.sm,
  },
  reviewPlaceholder: {
    padding: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    alignItems: 'center',
  },
  reviewText: {
    color: theme.colors.subtext,
    fontSize: theme.typography.size.sm,
  },
  footer: {
    flexDirection: 'row',
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
    backgroundColor: theme.colors.background,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  cartButton: {
    flex: 1,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartButtonText: {
    color: theme.colors.primary,
    fontSize: theme.typography.size.lg,
    fontWeight: theme.typography.weight.bold,
  },
  buyButton: {
    flex: 2,
    height: 56,
    borderRadius: 28,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buyButtonText: {
    color: theme.colors.white,
    fontSize: theme.typography.size.lg,
    fontWeight: theme.typography.weight.bold,
  },
}));
