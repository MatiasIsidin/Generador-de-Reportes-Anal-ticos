import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend,
  ScatterChart, Scatter,
} from 'recharts';

const COLORS = ['#6366f1', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#ec4899', '#14b8a6'];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload || !payload.length) return null;
  return (
    <div style={{
      background: 'rgba(17, 24, 39, 0.95)',
      border: '1px solid rgba(255,255,255,0.1)',
      borderRadius: '8px',
      padding: '8px 12px',
      fontSize: '0.8rem',
      color: '#f1f5f9',
      backdropFilter: 'blur(8px)',
    }}>
      <p style={{ margin: 0, fontWeight: 600 }}>{label || payload[0]?.name}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ margin: '2px 0 0', color: p.color || '#818cf8' }}>
          {p.name}: {typeof p.value === 'number' ? p.value.toLocaleString() : p.value}
        </p>
      ))}
    </div>
  );
};

function RenderHistogram({ chart }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={chart.data} margin={{ top: 5, right: 20, bottom: 40, left: 10 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
        <XAxis
          dataKey="name"
          tick={{ fill: '#64748b', fontSize: 10 }}
          angle={-45}
          textAnchor="end"
          height={60}
        />
        <YAxis tick={{ fill: '#64748b', fontSize: 11 }} />
        <Tooltip content={<CustomTooltip />} />
        <Bar dataKey="value" fill="#6366f1" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

function RenderBarChart({ chart }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={chart.data} layout="vertical" margin={{ top: 5, right: 20, bottom: 5, left: 80 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
        <XAxis type="number" tick={{ fill: '#64748b', fontSize: 11 }} />
        <YAxis dataKey="name" type="category" tick={{ fill: '#94a3b8', fontSize: 11 }} width={80} />
        <Tooltip content={<CustomTooltip />} />
        <Bar dataKey="value" radius={[0, 4, 4, 0]}>
          {chart.data.map((_, idx) => (
            <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

function RenderPieChart({ chart }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <PieChart>
        <Pie
          data={chart.data}
          cx="50%"
          cy="50%"
          innerRadius={55}
          outerRadius={95}
          paddingAngle={3}
          dataKey="value"
        >
          {chart.data.map((_, idx) => (
            <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend
          wrapperStyle={{ fontSize: '0.75rem', color: '#94a3b8' }}
          iconType="circle"
          iconSize={8}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}

function RenderScatterPlot({ chart }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <ScatterChart margin={{ top: 10, right: 20, bottom: 10, left: 10 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
        <XAxis dataKey="x" tick={{ fill: '#64748b', fontSize: 11 }} name="X" />
        <YAxis dataKey="y" tick={{ fill: '#64748b', fontSize: 11 }} name="Y" />
        <Tooltip content={<CustomTooltip />} />
        <Scatter data={chart.data} fill="#8b5cf6" fillOpacity={0.7} r={3} />
      </ScatterChart>
    </ResponsiveContainer>
  );
}

export default function Charts({ charts }) {
  if (!charts || charts.length === 0) return null;

  const renderChart = (chart) => {
    switch (chart.type) {
      case 'histogram':
        return <RenderHistogram chart={chart} />;
      case 'bar':
        return <RenderBarChart chart={chart} />;
      case 'pie':
        return <RenderPieChart chart={chart} />;
      case 'scatter':
        return <RenderScatterPlot chart={chart} />;
      default:
        return <RenderBarChart chart={chart} />;
    }
  };

  return (
    <div className="section animate-in animate-in-delay-5" id="charts-section">
      <div className="section-header">
        <span className="section-icon">📈</span>
        <h3 className="section-title">Visualizaciones</h3>
        <span className="section-badge" style={{
          background: 'rgba(99, 102, 241, 0.15)',
          color: '#818cf8',
          border: '1px solid rgba(99, 102, 241, 0.3)'
        }}>
          {charts.length} gráficos
        </span>
      </div>

      <div className="charts-grid">
        {charts.map((chart) => (
          <div className="chart-card" key={chart.id}>
            <h4 className="chart-title">{chart.title}</h4>
            {renderChart(chart)}
          </div>
        ))}
      </div>
    </div>
  );
}
