import "@/theme/unistyles";
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

export const Banner = () => {
  const { theme } = useUnistyles();

  return (
    <View style={styles.container}>
      <View style={styles.banner}>
        <View style={styles.content}>
          <Text style={styles.subtitle}>UP TO 50% OFF</Text>
          <Text style={styles.title}>BIG SUMMER{"\n"}SALE</Text>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Shop Now</Text>
          </TouchableOpacity>
        </View>
        <Image 
          source={{ uri: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=400' }} 
          style={styles.bannerImage}
          resizeMode="contain"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create((theme) => ({
  container: {
    paddingHorizontal: theme.spacing.md,
    marginVertical: theme.spacing.md,
  },
  banner: {
    backgroundColor: theme.colors.primary,
    borderRadius: 20,
    overflow: 'hidden',
    height: 180,
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.lg,
  },
  content: {
    flex: 1.2,
    gap: 4,
  },
  title: {
    color: theme.colors.white,
    fontSize: 28,
    lineHeight: 32,
    fontWeight: '900',
  },
  subtitle: {
    color: theme.colors.white,
    fontSize: theme.typography.size.sm,
    fontWeight: 'bold',
    opacity: 0.9,
  },
  button: {
    backgroundColor: theme.colors.white,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    alignSelf: 'flex-start',
    marginTop: 12,
  },
  buttonText: {
    color: theme.colors.primary,
    fontWeight: 'bold',
    fontSize: 12,
  },
  bannerImage: {
    flex: 1,
    height: 150,
    marginRight: -20,
  },
}));
