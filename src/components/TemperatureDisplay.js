// components/TemperatureDisplay.js - Temperature Display Component
import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { COLORS, LAYOUT } from '../utils/constants';
import { Thermometer, Droplet, Droplets } from 'lucide-react-native';

const LiveBadge = () => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.4,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [scaleAnim]);

  return (
    <View style={styles.liveContainer}>
      <Animated.View
        style={[styles.liveDot, { transform: [{ scale: scaleAnim }] }]}
      />
      <Text style={styles.liveText}>Live Records</Text>
    </View>
  );
};

const TemperatureDisplay = ({ 
  currentTemp, 
  targetTemp, 
  dockingTemp, 
  humidity,
  isConnected,
  isDeviceOn 
}) => {
  
  // Get temperature status color
  const getTempStatusColor = () => {
    const diff = Math.abs(currentTemp - targetTemp);
    if (diff <= 1) return COLORS.success;
    if (diff <= 2) return COLORS.warning;
    return COLORS.error;
  };

  if (!isConnected || !isDeviceOn) {
    return (
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Temperature Monitor</Text>
        <View style={styles.offlineContainer}>
          <Thermometer size={48} color={COLORS.textMuted} />
          <Text style={styles.offlineText}>
            {!isConnected ? 'Device Offline' : 'Device Powered Off'}
          </Text>
          <Text style={styles.offlineSubtext}>
            Connect your ESP32 to view live temperature data
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.card}>
      {/* Header */}
      <View style={styles.header}>
        <LiveBadge />
        <View style={styles.sensorBadge}>
          {/* <Text style={styles.sensorText}>LM35</Text> */}
        </View>
      </View>

      {/* Main Temperature Display */}
      <View style={styles.mainTempContainer}>
        <View style={styles.tempDisplayContainer}>
          <Text style={[styles.currentTemp, { color: getTempStatusColor() }]}>
            {currentTemp.toFixed(1)}
          </Text>
          <Text style={styles.tempUnit}>°C</Text>
        </View>
        <Text style={styles.tempLabel}>Current Temperature</Text>

        {/* Status Indicator */}
        <View style={styles.statusContainer}>
          <View style={[styles.statusDot, { backgroundColor: getTempStatusColor() }]} />
          <Text style={styles.statusText}>
            {Math.abs(currentTemp - targetTemp) <= 1 ? 'On Target' : 
             currentTemp > targetTemp ? 'Heating' : 'Cooling'}
          </Text>
        </View>
      </View>

      {/* Temperature Targets */}
      <View style={styles.targetsContainer}>
        <View style={styles.targetItem}>
          <View style={styles.targetHeader}>
            <Thermometer size={14} color={COLORS.textSecondary} style={{ marginRight: 6 }} />
            <Text style={styles.targetLabel}>Temperature</Text>
          </View>
          <Text style={styles.targetValue}>{targetTemp.toFixed(1)}°C</Text>
          <Text style={styles.targetDiff}>
           
          </Text>
        </View>

        <View style={styles.targetItem}>
          <View style={styles.targetHeader}>
            <Droplets size={14} color={COLORS.textSecondary} style={{ marginRight: 6 }} />
            <Text style={styles.targetLabel}>Dosing</Text>
          </View>
          <Text style={styles.targetValue}>{dockingTemp.toFixed(1)} ml</Text>
          {/* <Text style={styles.targetSubtext}>Standby Mode</Text> */}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: LAYOUT.cardRadius,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },

  cardTitle: {
    color: COLORS.textPrimary,
    fontSize: 20,
    fontWeight: '700',
  },

  sensorBadge: {
    backgroundColor: COLORS.primary + '1A',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
  },

  sensorText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '600',
  },

  // Live Badge
  liveContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'green',
    marginRight: 6,
  },
  liveText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.primary,
  },

  // Main Temperature Display
  mainTempContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },

  tempDisplayContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 6,
  },

  currentTemp: {
    fontSize: 54,
    fontWeight: '700',
    fontFamily: 'monospace',
    color: COLORS.textPrimary,
  },

  tempUnit: {
    fontSize: 22,
    color: COLORS.textSecondary,
    fontWeight: '600',
    marginLeft: 6,
  },

  tempLabel: {
    color: COLORS.textSecondary,
    fontSize: 15,
    marginBottom: 10,
  },

  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },

  statusText: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '500',
  },

  // Targets Container
  targetsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },

  targetItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 14,
    marginHorizontal: 5,
    backgroundColor: COLORS.inputBackground,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },

  targetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },

  targetLabel: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
  },

  targetValue: {
    color: COLORS.textPrimary,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },

  targetDiff: {
    color: COLORS.textMuted,
    fontSize: 12,
  },

  targetSubtext: {
    color: COLORS.textMuted,
    fontSize: 11,
  },

  // Offline State
  offlineContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },

  offlineText: {
    color: COLORS.textSecondary,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 6,
  },

  offlineSubtext: {
    color: COLORS.textMuted,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    maxWidth: '80%',
  },
});

export default TemperatureDisplay;
