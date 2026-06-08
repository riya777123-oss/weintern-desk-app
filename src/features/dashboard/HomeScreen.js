import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, FlatList, SafeAreaView, TouchableOpacity, Dimensions } from 'react-native';
import { COLORS, SIZES } from '../../core/constants';
import FeatureCard from '../../shared/FeatureCard';
import ActivityItem from '../../shared/ActivityItem';

const { width } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {
  const [refreshing, setRefreshing] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false); // Controls custom drawer toggle

  // Mock Data for Task 1C Performance metrics
  const recentActivities = [
    { id: '1', text: 'Submitted Week 1 App Architecture Design', timestamp: '2 hours ago', type: 'done' },
    { id: '2', text: 'Reviewed feedback on UI Prototypes', timestamp: 'Yesterday', type: 'info' },
    { id: '3', text: 'Joined WeIntern Developer Hub', timestamp: '3 days ago', type: 'done' },
  ];

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500); // Pull-to-refresh logic
  };

  return (
    <SafeAreaView style={styles.safeContainer}>
      {/* HEADER SECTION WITH BURGER MENU INTERACTION */}
      <View style={styles.topAppBar}>
        <TouchableOpacity onPress={() => setIsMenuOpen(true)} style={styles.menuButton}>
          <Text style={styles.menuButtonText}>☰</Text>
        </TouchableOpacity>
        <Text style={styles.appTitle}>WeIntern Desk</Text>
        <View style={{ width: 40 }} /> {/* Placeholder to balance title centering */}
      </View>

      <ScrollView 
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Section & Welcome Banner */}
        <View style={styles.header}>
          <View style={{ flex: 1 }}>
            <Text style={styles.greeting}>Welcome Back,</Text>
            <Text style={styles.userName}>Alex Developer 👋</Text>
            <Text style={styles.trackTag}>Mobile App Development Track</Text>
          </View>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>AD</Text>
          </View>
        </View>

        {/* Feature Grid Area */}
        <Text style={styles.sectionTitle}>Track Workspace</Text>
        <View style={styles.grid}>
          <FeatureCard 
            title="Weekly Task" 
            subtitle="Week 1 Assignment Build" 
            badge="Active" 
            icon="🛠️" 
            onPress={() => {}} 
          />
          <FeatureCard 
            title="Syllabus" 
            subtitle="View Framework Milestones" 
            icon="📚" 
            onPress={() => {}} 
          />
          <FeatureCard 
            title="Live Sessions" 
            subtitle="Join Mentor Call Q&A" 
            badge="6 PM" 
            icon="🎥" 
            onPress={() => {}} 
          />
          <FeatureCard 
            title="Support" 
            subtitle="Open Dev Troubleshooting" 
            icon="💬" 
            onPress={() => {}} 
          />
        </View>

        {/* Recent Activity List Block */}
        <Text style={styles.sectionTitle}>Recent Activity Log</Text>
        <View style={styles.activityCard}>
          <FlatList
            data={recentActivities}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <ActivityItem text={item.text} timestamp={item.timestamp} type={item.type} />
            )}
            scrollEnabled={false} // Nested context inside vertical parent ScrollView
            refreshing={refreshing}
            onRefresh={onRefresh}
          />
        </View>
      </ScrollView>

      {/* --- TASK 2: CUSTOM DRAWER SIDE NAVIGATION OVERLAY --- */}
      {isMenuOpen && (
        <View style={styles.drawerOverlay}>
          {/* Dimmed backdrop background overlay */}
          <TouchableOpacity 
            style={styles.backdrop} 
            activeOpacity={1} 
            onPress={() => setIsMenuOpen(false)} 
          />
          
          {/* Menu Drawer Side Body Container */}
          <View style={styles.drawerBody}>
            <Text style={styles.drawerHeaderTitle}>Dashboard Workspace</Text>
            
            <TouchableOpacity style={styles.drawerItem} onPress={() => setIsMenuOpen(false)}>
              <Text style={styles.drawerItemText}>🏠 Home Base</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.drawerItem} 
              onPress={() => {
                setIsMenuOpen(false);
                // Custom routing if needed
              }}
            >
              <Text style={styles.drawerItemText}>⚙️ System Settings</Text>
            </TouchableOpacity>

            {/* Logout Action item anchored perfectly to the bottom */}
            <TouchableOpacity 
              style={[styles.drawerItem, { marginTop: 'auto', marginBottom: 20 }]} 
              onPress={() => {
                setIsMenuOpen(false);
                navigation.replace('Login'); // Safely resets authentication state stack
              }}
            >
              <Text style={[styles.drawerItemText, { color: '#E63946', fontWeight: 'bold' }]}>
                🚪 Logout
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeContainer: { flex: 1, backgroundColor: COLORS.background },
  container: { padding: SIZES.padding },
  
  /* Top App Bar Styling */
  topAppBar: {
    height: 55,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    backgroundColor: COLORS.background,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  menuButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  menuButtonText: {
    fontSize: 26,
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  appTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  /* Original Layout Styles */
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    backgroundColor: COLORS.primary, 
    padding: SIZES.padding, 
    borderRadius: SIZES.radius,
    marginBottom: SIZES.margin * 1.5 
  },
  greeting: { color: COLORS.border, fontSize: SIZES.fontSmall + 2 },
  userName: { color: '#FFF', fontSize: SIZES.fontLarge, fontWeight: 'bold', marginTop: 2 },
  trackTag: { color: COLORS.accent, fontSize: SIZES.fontSmall, marginTop: 4, fontWeight: '600' },
  avatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: COLORS.secondary, justifyContent: 'center', alignItems: 'center', marginLeft: 10 },
  avatarText: { color: '#FFF', fontWeight: 'bold', fontSize: SIZES.fontMedium },
  sectionTitle: { fontSize: SIZES.fontMedium + 2, fontWeight: 'bold', color: COLORS.textPrimary, marginBottom: SIZES.margin / 2 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  activityCard: { backgroundColor: COLORS.surface, borderRadius: SIZES.radius, paddingHorizontal: SIZES.padding, paddingBottom: SIZES.padding },

  /* Pure JS Side Drawer Overlay Styles */
  drawerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    zIndex: 9999, // Floating safely above all Tab Navigators
  },
  backdrop: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
  },
  drawerBody: {
    width: width * 0.7, // Calculates 70% device screen width coverage
    height: '100%',
    backgroundColor: '#FFF',
    paddingTop: 50,
    paddingHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: { width: 4, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
    elevation: 16,
  },
  drawerHeaderTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: 30,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
    paddingBottom: 15,
  },
  drawerItem: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F9F9F9',
  },
  drawerItemText: {
    fontSize: 16,
    color: COLORS.textPrimary || '#333',
  },
});