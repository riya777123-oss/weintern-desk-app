import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, SIZES } from '../core/constants';

export default function ActivityItem({ text, timestamp, type }) {
  const getStatusColor = () => type === 'done' ? COLORS.accent : COLORS.secondary;

  return (
    <View style={styles.container}>
      <View style={[styles.indicator, { backgroundColor: getStatusColor() }]} />
      <View style={styles.content}>
        <Text style={styles.text}>{text}</Text>
        <Text style={styles.time}>{timestamp}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  indicator: { width: 8, height: 8, borderRadius: 4, marginRight: 12 },
  content: { flex: 1 },
  text: { fontSize: SIZES.fontSmall + 2, color: COLORS.textPrimary, fontWeight: '500' },
  time: { fontSize: SIZES.fontSmall, color: COLORS.textSecondary, marginTop: 2 },
});