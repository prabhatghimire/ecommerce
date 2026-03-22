import "@/theme/unistyles";
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { ShoppingBag, Trash2, ChevronRight, Minus, Plus } from 'lucide-react-native';
import { PRODUCTS } from '@/constants/mockData';

export default function CartScreen() {
  const { theme } = useUnistyles();
  const cartItems = [PRODUCTS[0], PRODUCTS[2]];

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <View style={styles.header}>
        <Text style={styles.title}>Shopping Cart</Text>
        <Text style={styles.itemCount}>{cartItems.length} Items</Text>
      </View>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {cartItems.map((item) => (
          <View key={item.id} style={styles.cartItem}>
            <Image source={typeof item.image === 'string' ? { uri: item.image } : item.image} style={styles.productImage} />
            <View style={styles.productInfo}>
              <View style={styles.nameRow}>
                <Text style={styles.productName} numberOfLines={1}>{item.name}</Text>
                <TouchableOpacity>
                  <Trash2 size={20} color={theme.colors.error} />
                </TouchableOpacity>
              </View>
              <Text style={styles.productCategory}>{item.category}</Text>
              <View style={styles.priceRow}>
                <Text style={styles.productPrice}>Rs. {item.price.toLocaleString()}</Text>
                <View style={styles.quantity}>
                  <TouchableOpacity style={styles.qtyBtn}><Minus size={16} color={theme.colors.text} /></TouchableOpacity>
                  <Text style={styles.qtyText}>1</Text>
                  <TouchableOpacity style={styles.qtyBtn}><Plus size={16} color={theme.colors.text} /></TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>Rs. 204,000</Text>
        </View>
        <TouchableOpacity style={styles.checkoutBtn}>
          <Text style={styles.checkoutText}>Proceed to Checkout</Text>
          <ChevronRight size={24} color={theme.colors.white} />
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
    paddingHorizontal: theme.spacing.md,
    paddingTop: theme.spacing.xl,
    paddingBottom: theme.spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
  },
  title: {
    fontSize: theme.typography.size.xxl,
    fontWeight: theme.typography.weight.bold,
    color: theme.colors.text,
  },
  itemCount: {
    fontSize: theme.typography.size.md,
    color: theme.colors.subtext,
  },
  scrollContent: {
    padding: theme.spacing.md,
    gap: theme.spacing.md,
  },
  cartItem: {
    flexDirection: 'row',
    backgroundColor: theme.colors.cardBackground,
    borderRadius: 20,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.surface,
  },
  productImage: {
    width: 100,
    height: 100,
    borderRadius: 12,
    backgroundColor: theme.colors.surface,
  },
  productInfo: {
    flex: 1,
    marginLeft: theme.spacing.md,
    justifyContent: 'space-between',
  },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  productName: {
    fontSize: theme.typography.size.lg,
    fontWeight: theme.typography.weight.bold,
    color: theme.colors.text,
    flex: 1,
    marginRight: 4,
  },
  productCategory: {
    fontSize: theme.typography.size.sm,
    color: theme.colors.subtext,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: theme.spacing.sm,
  },
  productPrice: {
    fontSize: theme.typography.size.md,
    fontWeight: theme.typography.weight.bold,
    color: theme.colors.primary,
  },
  quantity: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    padding: 4,
    borderRadius: 20,
    gap: 8,
  },
  qtyBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: theme.colors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: theme.colors.text,
    minWidth: 16,
    textAlign: 'center',
  },
  footer: {
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.background,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    gap: theme.spacing.md,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: theme.typography.size.lg,
    color: theme.colors.subtext,
  },
  totalValue: {
    fontSize: theme.typography.size.xl,
    fontWeight: theme.typography.weight.bold,
    color: theme.colors.text,
  },
  checkoutBtn: {
    height: 56,
    backgroundColor: theme.colors.primary,
    borderRadius: 28,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  checkoutText: {
    color: theme.colors.white,
    fontSize: theme.typography.size.lg,
    fontWeight: theme.typography.weight.bold,
  },
}));
