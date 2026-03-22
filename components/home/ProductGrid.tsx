import { PRODUCTS } from "@/constants/mockData";
import "@/theme/unistyles";
import React from "react";
import { Text, View } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { ProductCard } from "./ProductCard";

export const ProductGrid = () => {
  const { theme } = useUnistyles();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recommended For You</Text>
      <View style={styles.grid}>
        {PRODUCTS.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create((theme) => ({
  container: {
    paddingHorizontal: theme.spacing.md,
    paddingBottom: theme.spacing.xl,
  },
  title: {
    fontSize: theme.typography.size.xl,
    fontWeight: theme.typography.weight.bold,
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
}));
