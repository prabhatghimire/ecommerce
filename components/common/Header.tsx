import "@/theme/unistyles";
import { Link } from "expo-router";
import { Bell, Search, ShoppingCart } from "lucide-react-native";
import { Text, TouchableOpacity, View } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

export const Header = () => {
  const { theme } = useUnistyles();

  return (
    <View style={styles.container}>
      <Link href="/search" asChild>
        <TouchableOpacity style={styles.searchBar}>
          <Search
            size={20}
            color={theme.colors.subtext}
            style={styles.searchIcon}
          />
          <Text style={styles.placeholderText}>What are you looking for?</Text>
        </TouchableOpacity>
      </Link>
      <View style={styles.actions}>
        <TouchableOpacity style={styles.actionButton}>
          <Bell size={24} color={theme.colors.text} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <ShoppingCart size={24} color={theme.colors.text} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create((theme) => ({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: theme.spacing.md,
    // paddingTop: theme.spacing.xl,
    paddingBottom: theme.spacing.md,
    backgroundColor: theme.colors.background,
    gap: theme.spacing.sm,
  },
  searchBar: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.surface,
    paddingHorizontal: theme.spacing.md,
    height: 44,
    borderRadius: 22,
  },
  searchIcon: {
    marginRight: theme.spacing.sm,
  },
  placeholderText: {
    color: theme.colors.subtext,
    fontSize: theme.typography.size.md,
  },
  input: {
    flex: 1,
    color: theme.colors.text,
    fontSize: theme.typography.size.md,
  },
  actions: {
    flexDirection: "row",
    gap: theme.spacing.sm,
  },
  actionButton: {
    width: 44,
    height: 44,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: theme.colors.surface,
    borderRadius: 22,
  },
}));
