import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Modal,
  Alert,
  ScrollView,
} from 'react-native';
import { COLORS, LAYOUT } from '../utils/constants';
import { Settings, Lock, Unlock, User, X } from 'lucide-react-native';

const UserProfile = ({ userProfile, onUpdateProfile }) => {
  const [showMainModal, setShowMainModal] = useState(false);
  const [activeTab, setActiveTab] = useState('profile'); // 'profile' or 'security'c
  const [passwordInput, setPasswordInput] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [nameInput, setNameInput] = useState(userProfile.userName);
  const [deviceNameInput, setDeviceNameInput] = useState(userProfile.deviceName);

  // Handle Password Setup/Change
  const handlePasswordSetup = useCallback(() => {



    
    if (passwordInput.length >= 4 && passwordInput === confirmPassword) {
      onUpdateProfile({
        ...userProfile,
        hasPassword: true,
        lastPasswordChange: new Date().toISOString(),
      });
      setPasswordInput('');
      setConfirmPassword('');
      Alert.alert('Success', 'Password updated successfully!');
    } else {
      Alert.alert('Error', 'Passwords must match and be at least 4 characters');
    }
  }, [passwordInput, confirmPassword, userProfile, onUpdateProfile]);

  // Handle Profile Update
  const handleProfileUpdate = useCallback(() => {
    if (nameInput.trim() && deviceNameInput.trim()) {
      onUpdateProfile({
        ...userProfile,
        userName: nameInput.trim(),
        deviceName: deviceNameInput.trim(),
      });
      Alert.alert('Success', 'Profile updated successfully!');
    } else {
      Alert.alert('Error', 'Please fill in all fields');
    }
  }, [nameInput, deviceNameInput, userProfile, onUpdateProfile]);

  // Reset form data when closing modal
  const handleModalClose = useCallback(() => {
    setShowMainModal(false);
    setActiveTab('profile');
    setPasswordInput('');
    setConfirmPassword('');
    setNameInput(userProfile.userName);
    setDeviceNameInput(userProfile.deviceName);
  }, [userProfile.userName, userProfile.deviceName]);

  // Open modal
  const handleIconPress = useCallback(() => {
    setNameInput(userProfile.userName);
    setDeviceNameInput(userProfile.deviceName);
    setShowMainModal(true);
  }, [userProfile.userName, userProfile.deviceName]);

  return (
    <View style={styles.container}>
      {/* Header with Greeting and User Icon */}
      <View style={styles.headerSection}>
        <View style={styles.greetingContainer}>
          <Text style={styles.greeting}>
            Welcome, <Text style={styles.userName}>{userProfile.userName || 'User'}</Text>
          </Text>
          {/* <Text style={styles.subGreeting}>Welcome back to your dashboard</Text> */}
        </View>
        
        {/* User Icon */}
        <TouchableOpacity 
          style={styles.userIconContainer}
          onPress={handleIconPress}
          activeOpacity={0.8}
        >
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {userProfile.userName.charAt(0).toUpperCase()}
            </Text>
          </View>
          
        </TouchableOpacity>
      </View>

      {/* Main Settings Modal */}
      <Modal
        visible={showMainModal}
        transparent={true}
        animationType="slide"
        onRequestClose={handleModalClose}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            {/* Modal Header */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Profile Settings</Text>
              <TouchableOpacity 
                style={styles.closeButton}
                onPress={handleModalClose}
              >
                <X size={20} color={COLORS.textSecondary} />
              </TouchableOpacity>
            </View>

            {/* Tab Navigation */}
            <View style={styles.tabContainer}>
              <TouchableOpacity 
                style={[
                  styles.tab,
                  activeTab === 'profile' && styles.activeTab
                ]}
                onPress={() => setActiveTab('profile')}
              >
                <User size={18} color={activeTab === 'profile' ? COLORS.primary : COLORS.textSecondary} />
                <Text style={[
                  styles.tabText,
                  activeTab === 'profile' && styles.activeTabText
                ]}>
                  Profile
                </Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={[
                  styles.tab,
                  activeTab === 'security' && styles.activeTab
                ]}
                onPress={() => setActiveTab('security')}
              >
                {userProfile.hasPassword ? (
                  <Lock size={18} color={activeTab === 'security' ? COLORS.primary : COLORS.textSecondary} />
                ) : (
                  <Unlock size={18} color={activeTab === 'security' ? COLORS.primary : COLORS.textSecondary} />
                )}
                <Text style={[
                  styles.tabText,
                  activeTab === 'security' && styles.activeTabText
                ]}>
                  Security
                </Text>
              </TouchableOpacity>
            </View>

            {/* Modal Content */}
            <ScrollView style={styles.modalContent} showsVerticalScrollIndicator={false}>
              {activeTab === 'profile' ? (
                // Profile Tab Content
                <View style={styles.tabContent}>
                  <Text style={styles.sectionDescription}>
                    Update your personal information and device settings
                  </Text>

                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Your Name</Text>
                    <TextInput
                      style={styles.input}
                      value={nameInput}
                      onChangeText={setNameInput}
                      placeholder="Enter your name"
                      placeholderTextColor={COLORS.textMuted}
                      autoCapitalize="words"
                    />
                  </View>

                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Device Name</Text>
                    <TextInput
                      style={styles.input}
                      value={deviceNameInput}
                      onChangeText={setDeviceNameInput}
                      placeholder="Enter device name"
                      placeholderTextColor={COLORS.textMuted}
                    />
                  </View>

                  <TouchableOpacity 
                    style={styles.saveButton}
                    onPress={handleProfileUpdate}
                  >
                    <Text style={styles.saveButtonText}>Update Profile</Text>
                  </TouchableOpacity>
                </View>
              ) : (
                // Security Tab Content
                <View style={styles.tabContent}>
                  <Text style={styles.sectionDescription}>
                    Secure your ESP32 device with a password
                  </Text>

                  {/* Current Status */}
                  <View style={styles.statusCard}>
                    <View style={styles.statusIcon}>
                      {userProfile.hasPassword ? (
                        <Lock size={20} color={COLORS.success} />
                      ) : (
                        <Unlock size={20} color={COLORS.error} />
                      )}
                    </View>
                    <View style={styles.statusInfo}>
                      <Text style={styles.statusTitle}>Current Status</Text>
                      <Text style={[
                        styles.statusText,
                        { color: userProfile.hasPassword ? COLORS.success : COLORS.error }
                      ]}>
                        {userProfile.hasPassword ? 'Password Protected' : 'No Password Set'}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>
                      {userProfile.hasPassword ? 'New Password' : 'Set Password'}
                    </Text>
                    <TextInput
                      style={styles.input}
                      value={passwordInput}
                      onChangeText={setPasswordInput}
                      placeholder="Enter password (min 4 chars)"
                      placeholderTextColor={COLORS.textMuted}
                      secureTextEntry
                    />
                  </View>

                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Confirm Password</Text>
                    <TextInput
                      style={styles.input}
                      value={confirmPassword}  
                      onChangeText={setConfirmPassword}
                      placeholder="Confirm password"
                      placeholderTextColor={COLORS.textMuted}
                      secureTextEntry
                    />
                  </View>

                  <TouchableOpacity 
                    style={styles.saveButton}
                    onPress={handlePasswordSetup}
                  >
                    <Text style={styles.saveButtonText}>
                      {userProfile.hasPassword ? 'Change Password' : 'Set Password'}
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },

  // Header Section
  headerSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 4,
  },

  greetingContainer: {
    flex: 1,
  },

  greeting: {
    fontSize: 24,
    fontWeight: '300',
    color: COLORS.textSecondary,
    marginBottom: 4,
  },

  userName: {
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  subGreeting: {
    fontSize: 14,
    color: COLORS.textMuted,
    fontStyle: 'italic',
  },

  // User Icon
  userIconContainer: {
    position: 'relative',
  },

  avatar: {
    width: LAYOUT.avatarSize || 50,
    height: LAYOUT.avatarSize || 50,
    borderRadius: (LAYOUT.avatarSize || 50) / 2,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: COLORS.surface,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 5,
  },

  avatarText: {
    color: COLORS.surface,
    fontSize: 20,
    fontWeight: 'bold',
  },

  settingsBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.textSecondary,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.surface,
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'flex-end',
  },

  modalContainer: {
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '80%',
    minHeight: '60%',
  },

  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.cardBorder,
  },

  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },

  closeButton: {
    padding: 4,
  },

  // Tab Navigation
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.inputBackground,
    margin: 20,
    borderRadius: 12,
    padding: 4,
  },

  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
  },

  activeTab: {
    backgroundColor: COLORS.surface,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },

  tabText: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.textSecondary,
  },

  activeTabText: {
    color: COLORS.primary,
    fontWeight: '600',
  },

  // Modal Content
  modalContent: {
    flex: 1,
  },

  tabContent: {
    padding: 20,
  },

  sectionDescription: {
    color: COLORS.textSecondary,
    fontSize: 14,
    marginBottom: 20,
    textAlign: 'center',
    lineHeight: 20,
  },

  // Status Card
  statusCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.inputBackground,
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
  },

  statusIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },

  statusInfo: {
    flex: 1,
  },

  statusTitle: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },

  statusText: {
    fontSize: 14,
    fontWeight: '500',
  },

  // Input Styles
  inputGroup: {
    marginBottom: 16,
  },

  inputLabel: {
    color: COLORS.textSecondary,
    fontSize: 14,
    marginBottom: 8,
    fontWeight: '500',
  },

  input: {
    backgroundColor: COLORS.inputBackground,
    color: COLORS.textPrimary,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },

  // Save Button
  saveButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },

  saveButtonText: {
    color: COLORS.surface,
    fontSize: 16,
    fontWeight: '600',
  },
});

export default UserProfile;