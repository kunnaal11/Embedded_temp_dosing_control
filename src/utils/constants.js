// utils/constants.js - Professional IoT App Constants (Bright Theme)

export const COLORS = {
  // Bright Modern Theme
  background: '#F9FAFB',    // App background (very light gray)
  surface: '#FFFFFF',       // Card / surface
  card: '#F3F4F6',          // Light gray for elevated cards
  primary: '#2563EB',       // Bright strong blue
  secondary: '#7C3AED',     // Vibrant purple
  success: '#16A34A',       // Strong green
  warning: '#F59E0B',       // Solid amber
  error: '#DC2626',         // Strong red

  // Text Colors
  textPrimary: '#111827',   // Dark gray (almost black)
  textSecondary: '#374151', // Slightly lighter gray
  textMuted: '#6B7280',     // Muted medium gray
  textButton: '#FFFFFF',    // White text for buttons

  // Accents & Borders
  accent: '#06B6D4',        // Cyan accent
  cardBorder: '#E5E7EB',    // Light border
  inputBackground: '#F3F4F6', // Input fields
};

// ESP32 Device Configuration
export const DEVICE_CONFIG = {
  name: 'ESP32-TempController',
  serviceUUID: '12345678-1234-1234-1234-123456789abc',
  tempCharUUID: '87654321-4321-4321-4321-cba987654321',
  controlCharUUID: 'abcdefab-cdef-cdef-cdef-abcdefabcdef',
  maxTemp: 100,
  minTemp: 0,
  defaultTempSet: 25,
  defaultDockingSet: 50,
};

// Mock ESP32 Data for Development
export const MOCK_DATA = {
  isConnected: false,
  isDeviceOn: true,
  batteryLevel: 87,
  signalStrength: -42,
  firmwareVersion: 'v2.1.0',

  currentTemp: 23.8,
  targetTemp: 25.0,
  dockingTemp: 45.0,
  humidity: 65,

  userProfile: {
    userName: 'User',
    hasPassword: false,
    lastPasswordChange: null,
    deviceName: 'L1-Temperature Controller',
    profileImage: null,
  },  

  settings: {
    autoMode: true,
    alertsEnabled: true,
    tempUnit: 'C',
    updateInterval: 3000,
    nightMode: false,
  },

  recentRecords: [
    { id: 1, timestamp: '2024-08-29 14:20', temp: 23.8, mode: 'AUTO', target: 25.0, humidity: 65 },
    { id: 2, timestamp: '2024-08-29 14:15', temp: 24.1, mode: 'AUTO', target: 25.0, humidity: 64 },
    { id: 3, timestamp: '2024-08-29 14:10', temp: 24.3, mode: 'MANUAL', target: 24.0, humidity: 66 },
  ],
};

// Connection Status Messages
export const STATUS_MESSAGES = {
  disconnected: 'Device Offline',
  connecting: 'Connecting to ESP32...',
  connected: 'Connected & Online',
  error: 'Connection Failed',
  deviceOff: 'Device Powered Off',
};

// Layout Constants
export const LAYOUT = {
  padding: 16,
  cardRadius: 16,
  iconSize: 24,
  avatarSize: 60,
  headerHeight: 120,
};

// Animation Timings
export const ANIMATIONS = {
  fast: 200,
  normal: 300,
  slow: 500,
};
