import "@/theme/unistyles";
import React from 'react';
import { ScrollView, View, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Header } from '@/components/common/Header';
import { Banner } from '@/components/home/Banner';
import { CategorySection } from '@/components/home/CategorySection';
import { FlashSale } from '@/components/home/FlashSale';
import { ProductGrid } from '@/components/home/ProductGrid';

export default function HomeScreen() {
  const { theme } = useUnistyles();

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <StatusBar barStyle={theme.colors.background === '#FFFFFF' ? 'dark-content' : 'light-content'} />
      <Header />
      <ScrollView showsVerticalScrollIndicator={false}>
        <Banner />
        <CategorySection />
        <FlashSale />
        <ProductGrid />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
}));
