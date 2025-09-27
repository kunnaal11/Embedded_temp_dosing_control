// screens/HomeScreen.js - Professional Home Dashboard
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Switch,
  TextInput,
  Alert,
  ScrollView,
  StatusBar,
} from 'react-native';
import {
  Battery,
  Signal,
  Power,
  Bot,
  ArrowRight,
  Thermometer,
  Droplets
} from "lucide-react-native";

import GeneratorLookupTable from '../components/GeneratorLookupTable';


// Import components
import UserProfile from '../components/UserProfile';
import TemperatureDisplay from '../components/TemperatureDisplay';
import { COLORS, MOCK_DATA, DEVICE_CONFIG, LAYOUT } from '../utils/constants';

const HomeScreen = () => {
  // State Management
  const [deviceData, setDeviceData] = useState(MOCK_DATA);
  const [isConnecting, setIsConnecting] = useState(false);
  const [tempSet, setTempSet] = useState(DEVICE_CONFIG.defaultTempSet.toString());
  const [dockingSet, setDockingSet] = useState(DEVICE_CONFIG.defaultDockingSet.toString());

  // Simulate live temperature updates
  useEffect(() => {
    const interval = setInterval(() => {
      if (deviceData.isConnected && deviceData.isDeviceOn) {
        setDeviceData(prev => ({
          ...prev,
          currentTemp: parseFloat((prev.currentTemp + (Math.random() - 0.5) * 0.3).toFixed(1)),
          humidity: Math.max(60, Math.min(70, prev.humidity + (Math.random() - 0.5) * 2)),
        }));
      }
    }, 4000);

    return () => clearInterval(interval);
  }, [deviceData.isConnected, deviceData.isDeviceOn]);

  // Connection Handler
  const handleConnect = () => {
    setIsConnecting(true);

    
    setTimeout(() => {
      const newConnectionState = !deviceData.isConnected;
      setDeviceData(prev => ({ 
        ...prev, 
        isConnected: newConnectionState,
        batteryLevel: newConnectionState ? Math.floor(Math.random() * 20 + 75) : prev.batteryLevel,
        signalStrength: newConnectionState ? Math.floor(Math.random() * 15 - 50) : prev.signalStrength,
      }));
      setIsConnecting(false);
      
      Alert.alert(
        newConnectionState ? 'Connected!' : 'Disconnected',
        newConnectionState 
          ? 'Successfully connected to ESP32 (Demo Mode)' 

          : 'Disconnected from ESP32'
      );
    }, 2500);
  };

  // Device Power Toggle
  const toggleDevice = (value) => {
    setDeviceData(prev => ({ ...prev, isDeviceOn: value }));
  };

  // Manual Temperature Control
  const updateTemperature = () => {
    const newTemp = parseFloat(tempSet);
    const newDocking = parseFloat(dockingSet);
    
    if (isNaN(newTemp) || isNaN(newDocking)) {
      Alert.alert('Invalid Input', 'Please enter valid numbers');
      return;
    }
    
    if (newTemp >= 0 && newTemp <= 100 && newDocking >= 0 && newDocking <= 100) {
      setDeviceData(prev => ({ 
        ...prev,
        targetTemp: newTemp, 
        dockingTemp: newDocking 
      }));
      Alert.alert('Settings Updated', `Target: ${newTemp}°C, Docking: ${newDocking}°C`);
    } else {
      Alert.alert('Invalid Range', 'Temperature must be between 0-100°C');
    }
  };

  // Update User Profile
  const handleUpdateProfile = (updatedProfile) => {
    setDeviceData(prev => ({
      ...prev,
      userProfile: updatedProfile
    }));
  };

  // Get connection status
  const getConnectionStatus = () => {
    if (isConnecting) return { text: 'Connecting...', color: COLORS.warning };
    if (!deviceData.isConnected) return { text: 'Offline', color: COLORS.error };
    if (!deviceData.isDeviceOn) return { text: 'Device Off', color: COLORS.warning };
    return { text: 'Online', color: COLORS.success };
  };

  const connectionStatus = getConnectionStatus();

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />
      
      {/* Header with User Profile */}
      <View style={styles.header}>
        <UserProfile 
          userProfile={deviceData.userProfile}
          onUpdateProfile={handleUpdateProfile}
        />
      </View>

      {/* Connection Status Card */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Device Connection</Text>
          <View style={[styles.statusBadge, { backgroundColor: connectionStatus.color + '20' }]}>
            <View style={[styles.statusDot, { backgroundColor: connectionStatus.color }]} />
            <Text style={[styles.statusText, { color: connectionStatus.color }]}>
              {connectionStatus.text}
            </Text>
          </View>
        </View>

        <View style={styles.deviceInfo}>
          <View style={styles.deviceHeader}>
            <View>
              <Text style={styles.deviceName}>{DEVICE_CONFIG.name}</Text>
              <Text style={styles.deviceDetails}>
                Firmware: {deviceData.firmwareVersion}
              </Text>
            </View>
            <TouchableOpacity 
              style={[
                styles.connectButton, 
                deviceData.isConnected ? styles.disconnectButton : styles.defaultButton,
                isConnecting && styles.connectingButton
              ]}
              onPress={handleConnect}
              disabled={isConnecting}
            >
              <Text style={styles.buttonText}>
                {isConnecting ? 'Connecting...' : (deviceData.isConnected ? 'Disconnect' : 'Connect')}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Device Stats */}
          {deviceData.isConnected && (
            <View style={styles.deviceStats}>
              <View style={styles.statItem}>
                <Battery size={20} color={COLORS.textPrimary} style={styles.statIcon} />
                <Text style={styles.statLabel}>Battery</Text>
                <Text style={styles.statValue}>{deviceData.batteryLevel}%</Text>
              </View>
              <View style={styles.statItem}>
                <Signal size={20} color={COLORS.textPrimary} style={styles.statIcon} />
                <Text style={styles.statLabel}>Signal</Text>
                <Text style={styles.statValue}>{deviceData.signalStrength} dBm</Text>
              </View>
              <View style={styles.statItem}>
                <Power size={20} color={COLORS.textPrimary} style={styles.statIcon} />
                <Text style={styles.statLabel}>Power</Text>
                <Switch
                  value={deviceData.isDeviceOn}
                  onValueChange={toggleDevice}
                  trackColor={{ false: COLORS.cardBorder, true: COLORS.success + '40' }}
                  thumbColor={deviceData.isDeviceOn ? COLORS.success : COLORS.textMuted}
                  style={styles.powerSwitch}
                />
              </View>
            </View>
          )}
        </View>
      </View>

      {/* Temperature Display Component */}
      <TemperatureDisplay
        currentTemp={deviceData.currentTemp}
        targetTemp={deviceData.targetTemp}
        dockingTemp={deviceData.dockingTemp}
        humidity={deviceData.humidity}
        isConnected={deviceData.isConnected}
        isDeviceOn={deviceData.isDeviceOn}
      />
        <GeneratorLookupTable />
      {/* Manual Control Panel */}
      {deviceData.isConnected && deviceData.isDeviceOn && (
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Manual Override</Text>
            <View style={styles.modeBadge}>
              <Text style={styles.modeText}>MANUAL</Text>
            </View>
          </View>

          <Text style={styles.controlDescription}>
            Override automatic temperature control. Changes take effect immediately.
          </Text>

          <View style={styles.controlsGrid}>
            <View style={styles.controlItem}>
              <View style={styles.controlHeader}>
                <Thermometer size={18} color={COLORS.textPrimary} style={styles.controlIcon} />
                <Text style={styles.controlLabel}>Target Temperature</Text>
              </View>
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.tempInput}
                  value={tempSet}
                  onChangeText={setTempSet}
                  keyboardType="numeric"
                  placeholder="25"
                  placeholderTextColor={COLORS.textMuted}
                />
                <Text style={styles.inputUnit}>°C</Text>
              </View>
              <Text style={styles.inputHint}>Range: 0-100°C</Text>
            </View>

            <View style={styles.controlItem}>
              <View style={styles.controlHeader}>
                <Droplets size={18} color={COLORS.textPrimary} style={styles.controlIcon} />
                <Text style={styles.controlLabel}>Dosing </Text>
              </View>
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.tempInput}
                  value={dockingSet}
                  onChangeText={setDockingSet}
                  keyboardType="numeric"
                  placeholder="45"
                  placeholderTextColor={COLORS.textMuted}
                />
                <Text style={styles.inputUnit}>ml</Text>
              </View>
              <Text style={styles.inputHint}>Standby mode temp</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.updateButton} onPress={updateTemperature}>
            <Text style={styles.updateButtonText}>Apply Changes</Text>
            {/* <ArrowRight size={18} color={COLORS.textPrimary} /> */}
          </TouchableOpacity>
        </View>
      )}

    
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: LAYOUT.padding,
  },
  
  header: {
    paddingTop: 50,
    paddingBottom: 10,
  },
  
  // Card Styles
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: LAYOUT.cardRadius,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  
  cardTitle: {
    color: COLORS.textPrimary,
    fontSize: 18,
    fontWeight: '600',
  },
  
  // Status Badge
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  
  // Device Info
  deviceInfo: {
    marginTop: 8,
  },
  
  deviceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  
  deviceName: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '600',
  },
  
  deviceDetails: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  
  // Connection Buttons
  connectButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 12,
    minWidth: 100,
    alignItems: 'center',
  },
  
  defaultButton: {
    backgroundColor: COLORS.primary,
  },
  
  disconnectButton: {
    backgroundColor: COLORS.error,
  },
  
  connectingButton: {
    backgroundColor: COLORS.warning,
  },
  
  buttonText: {
    //color: COLORS.textPrimary,
    color: COLORS.textButton,
    fontSize: 14,
    fontWeight: '600',
  },
  
  // Device Stats
  deviceStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: COLORS.inputBackground,
    padding: 16,
    borderRadius: 12,
  },
  
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  
  statIcon: {
    marginBottom: 4,
  },
  
  statLabel: {
    color: COLORS.textSecondary,
    fontSize: 11,
    marginBottom: 4,
  },
  
  statValue: {
    color: COLORS.textPrimary,
    fontSize: 12,
    fontWeight: '600',
  },
  
  powerSwitch: {
    transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }],
  },
  
  // Control Panel
  controlDescription: {
    color: COLORS.textSecondary,
    fontSize: 14,
    marginBottom: 20,
    lineHeight: 20,
  },
  
  controlsGrid: {
    gap: 16,
    marginBottom: 24,
  },
  
  controlItem: {
    backgroundColor: COLORS.inputBackground,
    padding: 16,
    borderRadius: 12,
  },
  
  controlHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  
  controlIcon: {
    marginRight: 8,
  },
  
  controlLabel: {
    color: COLORS.textPrimary,
    fontSize: 14,
    fontWeight: '500',
  },
  
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  
  tempInput: {
    flex: 1,
    backgroundColor: COLORS.card,
    color: COLORS.textPrimary,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  
  inputUnit: {
    color: COLORS.textSecondary,
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  
  inputHint: {
    color: COLORS.textMuted,
    fontSize: 11,
  },
  
  // Update Button
  updateButton: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
  },
  
  updateButtonText: {
    color: COLORS.textButton,
    fontSize: 16,
    fontWeight: '600',
    marginRight: 8,
  },
  
  // Mode Badge
  modeBadge: {
    backgroundColor: COLORS.warning + '20',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  
  modeText: {
    color: COLORS.warning,
    fontSize: 10,
    fontWeight: '600',
  },
  
  // Info Card
  infoCard: {
    backgroundColor: COLORS.primary + '10',
    flexDirection: 'row',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
  },
  
  infoIcon: {
    marginRight: 12,
    marginTop: 2,
  },
  
  infoContent: {
    flex: 1,
  },
  
  infoTitle: {
    color: COLORS.textPrimary,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  
  infoText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    lineHeight: 16,
  },
});

export default HomeScreen;
