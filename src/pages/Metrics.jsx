import MetricsChart from '../components/MetricsChart.jsx';

const Metrics = () => {
  // Simulated monthly data across the 8-month journey
  const bpData = [
    { date: '2025-01-01', value: 135 },
    { date: '2025-02-01', value: 138 },
    { date: '2025-03-01', value: 132 },
    { date: '2025-04-01', value: 130 },
    { date: '2025-05-01', value: 126 },
    { date: '2025-06-01', value: 128 },
    { date: '2025-07-01', value: 124 },
    { date: '2025-08-01', value: 122 }
  ];

  const ldlData = [
    { date: '2025-01-01', value: 145 },
    { date: '2025-02-01', value: 142 },
    { date: '2025-03-01', value: 138 },
    { date: '2025-04-01', value: 134 },
    { date: '2025-05-01', value: 130 },
    { date: '2025-06-01', value: 128 },
    { date: '2025-07-01', value: 124 },
    { date: '2025-08-01', value: 120 }
  ];

  const hrvData = [
    { date: '2025-01-01', value: 28 },
    { date: '2025-02-01', value: 26 },
    { date: '2025-03-01', value: 30 },
    { date: '2025-04-01', value: 33 },
    { date: '2025-05-01', value: 36 },
    { date: '2025-06-01', value: 34 },
    { date: '2025-07-01', value: 38 },
    { date: '2025-08-01', value: 40 }
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-900">Health Metrics</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <MetricsChart 
          data={bpData} 
          metricName="Blood Pressure (Systolic mmHg)"
          color="#16a34a"
          yAxisDomain={[110, 145]}
        />
        <MetricsChart 
          data={ldlData} 
          metricName="LDL Cholesterol (mg/dL)"
          color="#2563eb"
          yAxisDomain={[110, 150]}
        />
        <MetricsChart 
          data={hrvData} 
          metricName="HRV (ms)"
          color="#9333ea"
          yAxisDomain={[20, 45]}
        />
      </div>
      <p className="text-sm text-gray-500 mt-4">Note: Synthetic data for demo purposes, aligned with the journey milestones.</p>
    </div>
  );
};

export default Metrics;
