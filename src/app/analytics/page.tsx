/**
 * Analytics & AI Insights Room
 * Requirements: Data visualization, AI recommendations, spectral graphs
 * 
 * A comprehensive analytics dashboard with ghostly visualizations,
 * AI-powered insights, and real-time data streaming.
 */

'use client';

import { motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { useFactory } from '@/lib/context/FactoryContext';
import { useSimulation } from '@/lib/context/SimulationContext';
import { AnalyticsFilters, SpectralGraphs, DataSyncIndicator } from '@/components/analytics';
import { RiLineChartLine } from '@/components/ui/icons';

export type TimeRange = 'today' | '24h' | 'week' | 'month';
export type MetricType = 'power' | 'speed' | 'health' | 'temperature' | 'faults';

export default function AnalyticsPage() {
  const { state } = useFactory();
  const { isRunning } = useSimulation();
  
  const [timeRange, setTimeRange] = useState<TimeRange>('today');
  const [selectedMachine, setSelectedMachine] = useState<string>('all');
  const [metricType, setMetricType] = useState<MetricType>('power');

  // Generate analytics data
  const analyticsData = useMemo(() => {
    const machines = Array.from(state.inverters.values());
    
    // Generate time series data
    const timePoints = 12;
    const data = Array.from({ length: timePoints }, (_, i) => {
      const time = new Date(Date.now() - (timePoints - i) * 5 * 60 * 1000);
      
      let metricValue = 0;
      if (selectedMachine === 'all') {
        metricValue = machines.reduce((sum, m) => {
          switch (metricType) {
            case 'power': return sum + m.metrics.power;
            case 'speed': return sum + m.metrics.output;
            case 'health': return sum + m.metrics.health;
            case 'temperature': return sum + m.metrics.temperature;
            case 'faults': return sum + m.metrics.faultCount;
            default: return sum;
          }
        }, 0) / (machines.length || 1);
      } else {
        const machine = machines.find(m => m.id === selectedMachine);
        if (machine) {
          switch (metricType) {
            case 'power': metricValue = machine.metrics.power; break;
            case 'speed': metricValue = machine.metrics.output; break;
            case 'health': metricValue = machine.metrics.health; break;
            case 'temperature': metricValue = machine.metrics.temperature; break;
            case 'faults': metricValue = machine.metrics.faultCount; break;
          }
        }
      }
      
      // Add some variation for historical data
      const variation = (Math.random() - 0.5) * 10;
      
      return {
        time: time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        value: Math.max(0, metricValue + variation),
        confidence: 75 + Math.random() * 20,
        efficiency: 70 + Math.random() * 25,
      };
    });
    
    return data;
  }, [state.inverters, selectedMachine, metricType]);

  // Generate AI recommendations
  const recommendations = useMemo(() => {
    const machines = Array.from(state.inverters.values());
    const recs: string[] = [];
    
    // Check for overloaded machines
    const overloaded = machines.filter(m => m.metrics.power > 80);
    if (overloaded.length > 0) {
      recs.push(`Reduce load on ${overloaded.length} machine(s) by 10-15%`);
    }
    
    // Check for overheating
    const overheating = machines.filter(m => m.metrics.temperature > 80);
    if (overheating.length > 0) {
      recs.push(`Adjust cooling for ${overheating.length} overheating machine(s)`);
    }
    
    // Check for low health
    const lowHealth = machines.filter(m => m.metrics.health < 50);
    if (lowHealth.length > 0) {
      recs.push(`Schedule maintenance for ${lowHealth.length} machine(s)`);
    }
    
    // General recommendations
    if (recs.length === 0) {
      recs.push('All systems operating optimally');
      recs.push('Consider enabling predictive maintenance mode');
      recs.push('Monitor power consumption trends');
    }
    
    return recs;
  }, [state.inverters]);

  return (
    <MainLayout>
      <div className="flex min-h-screen bg-gradient-to-b from-[#08090A] to-[#0a0a0f] text-gray-200">
        {/* Left Panel - Filters & Recommendations */}
        <AnalyticsFilters
          timeRange={timeRange}
          selectedMachine={selectedMachine}
          metricType={metricType}
          machines={Array.from(state.inverters.values())}
          recommendations={recommendations}
          onTimeRangeChange={setTimeRange}
          onMachineChange={setSelectedMachine}
          onMetricTypeChange={setMetricType}
        />

        {/* Main View - Graphs & Visualizations */}
        <div className="flex-1 relative flex flex-col items-center justify-center p-6 overflow-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 text-center z-10"
          >
            <h1 className="text-3xl font-bold text-[#5CE1E6] mb-2 font-[family-name:var(--font-outfit)] flex items-center justify-center gap-2">
              <RiLineChartLine size={30} className="shrink-0" aria-hidden />
              Plant Analytics
            </h1>
            <p className="text-sm text-gray-400">
              AI-powered insights • Real-time data streaming • Predictive analytics
            </p>
          </motion.div>

          {/* Spectral Graphs */}
          <SpectralGraphs
            data={analyticsData}
            metricType={metricType}
            isRunning={isRunning}
          />

          {/* Data Sync Indicator */}
          <DataSyncIndicator isRunning={isRunning} />
        </div>
      </div>
    </MainLayout>
  );
}
