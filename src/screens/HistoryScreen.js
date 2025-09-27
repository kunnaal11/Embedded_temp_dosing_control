import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  RefreshControl,
  Dimensions,
  ScrollView,
} from 'react-native';
import { COLORS, MOCK_DATA, LAYOUT } from '../utils/constants';
import { TrendingUp, Clock, Target, Thermometer } from 'lucide-react-native';
import { LineChart } from 'react-native-chart-kit';

const { width: screenWidth } = Dimensions.get('window');

const HistoryScreen = () => {
  const [records, setRecords] = useState(MOCK_DATA.recentRecords);
  const [refreshing, setRefreshing] = useState(false);
  const [nextId, setNextId] = useState(MOCK_DATA.recentRecords.length + 1);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      const newRecord = {
        id: nextId,
        timestamp: new Date().toLocaleString(),
        temp: (Math.random() * 15 + 20).toFixed(1),
        mode: Math.random() > 0.5 ? 'AUTO' : 'MANUAL',
        target: (Math.random() * 10 + 20).toFixed(1),
      };
      setRecords(prev => [newRecord, ...prev.slice(0, 9)]);
      setNextId(prev => prev + 1);
      setRefreshing(false);
    }, 1000);
  };

  // Memoized calculations
  const stats = useMemo(() => {
    if (records.length === 0) return null;
    const temps = records.map(r => parseFloat(r.temp));
    return {
      avg: (temps.reduce((a, b) => a + b, 0) / temps.length).toFixed(1),
      max: Math.max(...temps).toFixed(1),
      min: Math.min(...temps).toFixed(1),
    };
  }, [records]);

  // Chart data
  const chartData = useMemo(() => ({
    labels: records.slice(0, 7).map((_, i) => `${7-i}`).reverse(),
    datasets: [{
      data: records.slice(0, 7).map(r => parseFloat(r.temp)).reverse(),
      color: (opacity = 1) => COLORS.primary,
      strokeWidth: 3,
    }],
  }), [records]);

  const StatCard = ({ icon: Icon, label, value, color = COLORS.primary }) => (
    <View style={styles.statCard}>
      <Icon size={18} color={color} />
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );

  const RecordCard = ({ item, index }) => (
    <View style={[styles.recordCard, index === 0 && styles.latestCard]}>
      <View style={styles.cardHeader}>
        <View style={styles.cardInfo}>
          <Text style={styles.recordTemp}>{item.temp}°C</Text>
          <Text style={styles.recordTime}>{item.timestamp.split(',')[1]?.trim()}</Text>
        </View>
        <View style={[styles.modeChip, item.mode === 'AUTO' ? styles.autoChip : styles.manualChip]}>
          <Text style={styles.modeText}>{item.mode}</Text>
        </View>
      </View>
      <View style={styles.cardFooter}>
        <Text style={styles.targetText}>Target: {item.target}°C</Text>
        <Text style={styles.recordDate}>{item.timestamp.split(',')[0]}</Text>
      </View>
    </View>
  );

  const EmptyState = () => (
    <View style={styles.emptyState}>
      <TrendingUp size={48} color={COLORS.textMuted} />
      <Text style={styles.emptyTitle}>No Data Available</Text>
      <Text style={styles.emptyText}>Pull down to refresh and load temperature records</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />
      
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={COLORS.primary}
            colors={[COLORS.primary]}
          />
        }
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Temperature History</Text>

        {records.length > 0 ? (
          <>
            {/* Chart Section */}
            <View style={styles.chartContainer}>
              <LineChart
                data={chartData}
                width={screenWidth - 32}
                height={200}
                chartConfig={{
                  backgroundColor: 'transparent',
                  backgroundGradientFrom: COLORS.surface,
                  backgroundGradientTo: COLORS.surface,
                  decimalPlaces: 1,
                  color: (opacity = 1) => COLORS.primary,
                  labelColor: () => COLORS.textSecondary,
                  style: { borderRadius: 16 },
                  propsForDots: {
                    r: '4',
                    strokeWidth: '2',
                    stroke: COLORS.primary,
                  },
                  propsForBackgroundLines: {
                    strokeDasharray: '',
                    stroke: COLORS.cardBorder,
                    strokeWidth: 1,
                  },
                }}
                bezier
                style={styles.chart}
                withVerticalLabels={false}
                withHorizontalLabels={true}
                withVerticalLines={false}
                withHorizontalLines={true}
                fromZero={false}
              />
            </View>

            {/* Stats Cards */}
            <View style={styles.statsContainer}>
              <StatCard icon={Thermometer} label="Average" value={`${stats.avg}°C`} />
              <StatCard icon={TrendingUp} label="Highest" value={`${stats.max}°C`} color={COLORS.error} />
              <StatCard icon={Target} label="Lowest" value={`${stats.min}°C`} color={COLORS.success} />
            </View>

            {/* Recent Records */}
            <View style={styles.recordsSection}>
              <Text style={styles.sectionTitle}>Recent Readings</Text>
              {records.slice(0, 5).map((item, index) => (
                <RecordCard key={item.id} item={item} index={index} />
              ))}
            </View>
          </>
        ) : (
          <EmptyState />
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  scrollContent: {
    padding: 16,
    paddingTop: 50,
    paddingBottom: 100,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: 24,
    textAlign: 'center',
  },

  // Chart
  chartContainer: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },

  chart: {
    borderRadius: 16,
    marginLeft: -16,
  },

  // Stats
  statsContainer: {
    flexDirection: 'row',
    marginBottom: 24,
    gap: 12,
  },

  statCard: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },

  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 4,
  },

  statLabel: {
    fontSize: 12,
    color: COLORS.textMuted,
  },

  // Records Section
  recordsSection: {
    gap: 12,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 12,
  },

  recordCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },

  latestCard: {
    borderColor: COLORS.primary,
    borderWidth: 2,
  },

  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },

  cardInfo: {
    flex: 1,
  },

  recordTemp: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },

  recordTime: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 2,
  },

  modeChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  autoChip: {
    backgroundColor: COLORS.success + '20',
  },

  manualChip: {
    backgroundColor: COLORS.warning + '20',
  },

  modeText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },

  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: COLORS.cardBorder,
  },

  targetText: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },

  recordDate: {
    fontSize: 12,
    color: COLORS.textMuted,
  },

  // Empty State
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },

  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginTop: 16,
    marginBottom: 8,
  },

  emptyText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 40,
  },
});

export default HistoryScreen;