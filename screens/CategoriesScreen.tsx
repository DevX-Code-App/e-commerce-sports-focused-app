import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { SportCategory } from '../types';
import { PRODUCTS } from '../data/products';

const CATEGORIES: Array<{
  name: SportCategory;
  emoji: string;
  color: string;
}> = [
  { name: 'Running', emoji: '🏃', color: '#FF6B6B' },
  { name: 'Football', emoji: '⚽', color: '#4ECDC4' },
  { name: 'Basketball', emoji: '🏀', color: '#FF8C42' },
  { name: 'Tennis', emoji: '🎾', color: '#95E1D3' },
  { name: 'Gym', emoji: '🏋️', color: '#A8E6CF' },
  { name: 'Cycling', emoji: '🚴', color: '#FFD93D' },
  { name: 'Swimming', emoji: '🏊', color: '#6BCF7F' },
  { name: 'Yoga', emoji: '🧘', color: '#DDA5E3' },
  { name: 'Outdoor', emoji: '⛰️', color: '#8BC6EC' },
];

interface CategoriesScreenProps {
  navigation: any;
}

const CategoriesScreen: React.FC<CategoriesScreenProps> = ({ navigation }) => {
  const getCategoryCount = (category: SportCategory) => {
    return PRODUCTS.filter((p) => p.category === category).length;
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Categories</Text>
        <Text style={styles.headerSubtitle}>Shop by Sport</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollView}>
        <View style={styles.grid}>
          {CATEGORIES.map((category) => (
            <TouchableOpacity
              key={category.name}
              style={[styles.categoryCard, { borderColor: category.color }]}
              onPress={() =>
                navigation.navigate('Home', {
                  screen: 'HomeTab',
                  params: { category: category.name },
                })
              }
              activeOpacity={0.7}
            >
              <View
                style={[styles.emojiContainer, { backgroundColor: category.color + '20' }]}
              >
                <Text style={styles.emoji}>{category.emoji}</Text>
              </View>
              <Text style={styles.categoryName}>{category.name}</Text>
              <Text style={styles.categoryCount}>
                {getCategoryCount(category.name)} items
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Popular Brands Section */}
        <View style={styles.brandsSection}>
          <Text style={styles.sectionTitle}>Popular Brands</Text>
          <View style={styles.brandsGrid}>
            {['Nike', 'Adidas', 'New Balance', 'Wilson', 'Spalding', 'Lululemon'].map(
              (brand) => (
                <View key={brand} style={styles.brandCard}>
                  <Text style={styles.brandName}>{brand}</Text>
                </View>
              )
            )}
          </View>
        </View>

        {/* Quick Stats */}
        <View style={styles.statsSection}>
          <Text style={styles.sectionTitle}>Store Stats</Text>
          <View style={styles.statsContainer}>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{PRODUCTS.length}</Text>
              <Text style={styles.statLabel}>Products</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{CATEGORIES.length}</Text>
              <Text style={styles.statLabel}>Categories</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>
                {PRODUCTS.filter((p) => p.tags?.includes('bestseller')).length}
              </Text>
              <Text style={styles.statLabel}>Bestsellers</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
  },
  scrollView: {
    flex: 1,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 15,
    gap: 12,
  },
  categoryCard: {
    width: '47.5%',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    borderWidth: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  emojiContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  emoji: {
    fontSize: 40,
  },
  categoryName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  categoryCount: {
    fontSize: 14,
    color: '#666',
  },
  brandsSection: {
    padding: 20,
    backgroundColor: '#fff',
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 15,
  },
  brandsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  brandCard: {
    backgroundColor: '#f8f9fa',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  brandName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  statsSection: {
    padding: 20,
    backgroundColor: '#fff',
    marginTop: 10,
    marginBottom: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  statNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    fontWeight: '600',
  },
});

export default CategoriesScreen;
