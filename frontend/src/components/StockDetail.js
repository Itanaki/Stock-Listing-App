import React, { useState } from 'react';
import { Container, Row, Col, Card, Badge, Nav, Tab, Button } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { ComposedChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Sample stock details data
const stockDetailsData = {
  'AAPL': {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    price: 182.50,
    change: 2.35,
    changePercent: 1.30,
    exchange: 'NASDAQ',
    currency: 'USD',
    volume: '58.2M',
    marketCap: '2.89T',
    high: 184.20,
    low: 180.15,
    open: 181.00,
    previousClose: 180.15,
    description: 'Apple Inc. designs, manufactures, and markets smartphones, personal computers, tablets, wearables, and accessories worldwide.'
  },
  'MSFT': {
    symbol: 'MSFT',
    name: 'Microsoft Corporation',
    price: 378.91,
    change: 4.25,
    changePercent: 1.13,
    exchange: 'NASDAQ',
    currency: 'USD',
    volume: '28.5M',
    marketCap: '2.82T',
    high: 380.50,
    low: 376.20,
    open: 377.00,
    previousClose: 374.66,
    description: 'Microsoft Corporation develops, licenses, and supports software, services, devices, and solutions worldwide.'
  },
  'TSLA': {
    symbol: 'TSLA',
    name: 'Tesla Inc.',
    price: 238.45,
    change: -3.20,
    changePercent: -1.32,
    exchange: 'NASDAQ',
    currency: 'USD',
    volume: '125.6M',
    marketCap: '757B',
    high: 242.10,
    low: 236.80,
    open: 241.65,
    previousClose: 241.65,
    description: 'Tesla Inc. designs, develops, manufactures, and sells electric vehicles and energy generation and storage systems.'
  },
  'RELIANCE': {
    symbol: 'RELIANCE',
    name: 'Reliance Industries Ltd.',
    price: 2456.30,
    change: 15.80,
    changePercent: 0.65,
    exchange: 'NSE',
    currency: 'INR',
    volume: '12.5M',
    marketCap: '16.6T',
    high: 2468.00,
    low: 2442.50,
    open: 2450.00,
    previousClose: 2440.50,
    description: 'Reliance Industries Limited engages in hydrocarbon exploration and production, petroleum refining, and marketing.'
  }
};

const marketMovers = {
  topGainers: [
    { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 825.45, change: 58.20, changePercent: 7.58 },
    { symbol: 'META', name: 'Meta Platforms', price: 468.90, change: 21.30, changePercent: 4.76 },
    { symbol: 'AMD', name: 'Advanced Micro Devices', price: 186.75, change: 8.45, changePercent: 4.74 }
  ],
  topLosers: [
    { symbol: 'INTC', name: 'Intel Corp.', price: 42.15, change: -2.85, changePercent: -6.33 },
    { symbol: 'BA', name: 'Boeing Co.', price: 198.30, change: -8.70, changePercent: -4.20 }
  ]
};

const relatedStocks = [
  { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 142.35, changePercent: 1.25 },
  { symbol: 'AMZN', name: 'Amazon.com', price: 178.90, changePercent: 0.84 },
  { symbol: 'META', name: 'Meta Platforms', price: 468.90, changePercent: 4.76 },
  { symbol: 'NFLX', name: 'Netflix Inc.', price: 645.20, changePercent: -0.52 }
];

// Candlestick Component
const Candlestick = (props) => {
  const { x, y, width, height, low, high, openClose } = props;
  const isGrowing = openClose[1] > openClose[0];
  const color = isGrowing ? '#26a69a' : '#ef5350';
  const ratio = Math.abs(height / (openClose[0] - openClose[1]));

  return (
    <g stroke={color} fill="none" strokeWidth="2">
      <path
        d={`
          M ${x},${y}
          L ${x},${y + height}
          L ${x + width},${y + height}
          L ${x + width},${y}
          L ${x},${y}
        `}
        fill={color}
        opacity={isGrowing ? 0.8 : 0.9}
      />
      {/* High wick */}
      <path
        d={`
          M ${x + width / 2}, ${y}
          L ${x + width / 2}, ${y - (high - openClose[1]) * ratio}
        `}
        stroke={color}
      />
      {/* Low wick */}
      <path
        d={`
          M ${x + width / 2}, ${y + height}
          L ${x + width / 2}, ${y + height + (openClose[0] - low) * ratio}
        `}
        stroke={color}
      />
    </g>
  );
};

const CustomizedCandlestick = (props) => {
  const { x, y, width, height, payload } = props;
  
  if (!payload || !payload.open || !payload.close || !payload.high || !payload.low) {
    return null;
  }
  
  const { open, close, high, low } = payload;
  const isGrowing = close > open;
  const color = isGrowing ? '#26a69a' : '#ef5350';
  const yMax = Math.min(y, y + height);
  const yMin = Math.max(y, y + height);
  
  return (
    <g>
      {/* Wick */}
      <line
        x1={x + width / 2}
        y1={yMax}
        x2={x + width / 2}
        y2={yMin}
        stroke={color}
        strokeWidth={1}
      />
      {/* Body */}
      <rect
        x={x}
        y={yMax}
        width={width}
        height={Math.abs(height)}
        fill={color}
        stroke={color}
        strokeWidth={1}
        opacity={isGrowing ? 0.8 : 0.9}
      />
    </g>
  );
};

// Calculate moving average
const calculateMA = (data, period) => {
  return data.map((item, index) => {
    if (index < period - 1) return null;
    const sum = data.slice(index - period + 1, index + 1).reduce((acc, curr) => acc + curr.close, 0);
    return sum / period;
  });
};

// Mock candlestick chart data for different stocks (OHLC data)
const chartData = {
  'AAPL': [
    { date: '01/08', open: 174.50, high: 176.20, low: 174.20, close: 175.20 },
    { date: '01/09', open: 175.30, high: 177.15, low: 175.10, close: 176.45 },
    { date: '01/10', open: 176.40, high: 176.80, low: 173.90, close: 174.80 },
    { date: '01/13', open: 175.00, high: 178.00, low: 174.80, close: 177.35 },
    { date: '01/14', open: 177.50, high: 179.50, low: 177.20, close: 178.92 },
    { date: '01/15', open: 179.00, high: 179.40, low: 177.00, close: 177.65 },
    { date: '01/16', open: 177.80, high: 180.00, low: 177.50, close: 179.20 },
    { date: '01/17', open: 179.30, high: 179.80, low: 177.90, close: 178.45 },
    { date: '01/20', open: 178.60, high: 181.20, low: 178.40, close: 180.10 },
    { date: '01/21', open: 180.20, high: 181.90, low: 179.80, close: 181.25 },
    { date: '01/22', open: 181.40, high: 181.60, low: 179.20, close: 179.85 },
    { date: '01/23', open: 180.00, high: 182.40, low: 179.70, close: 181.60 },
    { date: '01/24', open: 181.70, high: 183.60, low: 181.40, close: 182.90 },
    { date: '01/27', open: 183.00, high: 183.50, low: 180.80, close: 181.45 },
    { date: '01/28', open: 181.60, high: 184.10, low: 181.30, close: 183.25 },
    { date: '01/29', open: 183.40, high: 183.90, low: 181.50, close: 182.15 },
    { date: '01/30', open: 182.30, high: 185.20, low: 182.00, close: 184.40 },
    { date: '01/31', open: 184.50, high: 184.80, low: 183.00, close: 183.70 },
    { date: '02/03', open: 183.80, high: 184.20, low: 182.30, close: 182.95 },
    { date: '02/04', open: 183.00, high: 183.40, low: 181.20, close: 181.80 },
    { date: '02/05', open: 181.90, high: 182.30, low: 179.50, close: 180.15 },
    { date: '02/06', open: 180.30, high: 183.40, low: 180.00, close: 182.50 }
  ],
  'MSFT': [
    { date: '01/08', open: 364.80, high: 366.50, low: 364.50, close: 365.40 },
    { date: '01/09', open: 365.60, high: 368.90, low: 365.30, close: 367.85 },
    { date: '01/10', open: 368.00, high: 368.40, low: 365.50, close: 366.20 },
    { date: '01/13', open: 366.50, high: 370.20, low: 366.20, close: 369.50 },
    { date: '01/14', open: 369.70, high: 372.10, low: 369.40, close: 371.25 },
    { date: '01/15', open: 371.50, high: 371.90, low: 369.40, close: 370.10 },
    { date: '01/16', open: 370.30, high: 373.80, low: 370.00, close: 372.80 },
    { date: '01/17', open: 373.00, high: 373.50, low: 370.90, close: 371.45 },
    { date: '01/20', open: 371.60, high: 374.60, low: 371.40, close: 373.60 },
    { date: '01/21', open: 373.80, high: 376.20, low: 373.50, close: 375.20 },
    { date: '01/22', open: 375.40, high: 375.80, low: 373.50, close: 374.10 },
    { date: '01/23', open: 374.30, high: 377.90, low: 374.00, close: 376.85 },
    { date: '01/24', open: 377.00, high: 379.30, low: 376.70, close: 378.30 },
    { date: '01/27', open: 378.50, high: 379.10, low: 376.50, close: 377.15 },
    { date: '01/28', open: 377.30, high: 380.40, low: 377.00, close: 379.40 },
    { date: '01/29', open: 379.60, high: 380.20, low: 377.90, close: 378.50 },
    { date: '01/30', open: 378.70, high: 381.50, low: 378.40, close: 380.25 },
    { date: '01/31', open: 380.40, high: 381.00, low: 379.00, close: 379.60 },
    { date: '02/03', open: 379.80, high: 380.50, low: 377.80, close: 378.20 },
    { date: '02/04', open: 378.40, high: 379.20, low: 376.30, close: 376.90 },
    { date: '02/05', open: 377.10, high: 377.80, low: 373.80, close: 374.66 },
    { date: '02/06', open: 374.90, high: 380.20, low: 374.60, close: 378.91 }
  ],
  'TSLA': [
    { date: '01/08', open: 249.20, high: 250.80, low: 247.50, close: 248.30 },
    { date: '01/09', open: 248.50, high: 249.20, low: 245.90, close: 246.75 },
    { date: '01/10', open: 246.90, high: 250.50, low: 246.40, close: 249.20 },
    { date: '01/13', open: 249.40, high: 249.90, low: 247.20, close: 247.85 },
    { date: '01/14', open: 248.00, high: 248.50, low: 244.80, close: 245.40 },
    { date: '01/15', open: 245.60, high: 248.90, low: 245.30, close: 247.60 },
    { date: '01/16', open: 247.80, high: 248.20, low: 243.50, close: 244.15 },
    { date: '01/17', open: 244.30, high: 247.60, low: 243.90, close: 246.30 },
    { date: '01/20', open: 246.50, high: 247.20, low: 243.20, close: 243.90 },
    { date: '01/21', open: 244.10, high: 244.80, low: 241.10, close: 241.75 },
    { date: '01/22', open: 241.90, high: 245.50, low: 241.60, close: 244.20 },
    { date: '01/23', open: 244.40, high: 244.90, low: 241.80, close: 242.55 },
    { date: '01/24', open: 242.70, high: 243.20, low: 240.10, close: 240.80 },
    { date: '01/27', open: 241.00, high: 244.60, low: 240.70, close: 243.35 },
    { date: '01/28', open: 243.50, high: 244.10, low: 240.50, close: 241.20 },
    { date: '01/29', open: 241.40, high: 242.30, low: 239.20, close: 239.85 },
    { date: '01/30', open: 240.00, high: 243.50, low: 239.70, close: 242.10 },
    { date: '01/31', open: 242.30, high: 242.90, low: 239.80, close: 240.45 },
    { date: '02/03', open: 240.60, high: 242.80, low: 240.30, close: 241.65 },
    { date: '02/04', open: 241.80, high: 242.50, low: 238.70, close: 239.30 },
    { date: '02/05', open: 239.50, high: 240.20, low: 237.10, close: 237.85 },
    { date: '02/06', open: 238.00, high: 240.80, low: 237.60, close: 238.45 }
  ],
  'RELIANCE': [
    { date: '01/08', open: 2395.00, high: 2405.80, low: 2392.50, close: 2398.50 },
    { date: '01/09', open: 2399.00, high: 2410.50, low: 2397.30, close: 2405.30 },
    { date: '01/10', open: 2406.00, high: 2415.90, low: 2404.40, close: 2410.75 },
    { date: '01/13', open: 2411.00, high: 2420.20, low: 2409.20, close: 2415.20 },
    { date: '01/14', open: 2416.00, high: 2428.80, low: 2414.40, close: 2422.80 },
    { date: '01/15', open: 2423.00, high: 2425.90, low: 2415.40, close: 2418.45 },
    { date: '01/16', open: 2419.00, high: 2432.80, low: 2417.50, close: 2425.60 },
    { date: '01/17', open: 2426.00, high: 2435.50, low: 2424.90, close: 2430.25 },
    { date: '01/20', open: 2430.50, high: 2434.60, low: 2425.40, close: 2427.90 },
    { date: '01/21', open: 2428.50, high: 2440.20, low: 2426.50, close: 2435.50 },
    { date: '01/22', open: 2436.00, high: 2438.80, low: 2429.50, close: 2432.15 },
    { date: '01/23', open: 2432.50, high: 2444.90, low: 2431.00, close: 2438.70 },
    { date: '01/24', open: 2439.00, high: 2451.30, low: 2437.70, close: 2445.30 },
    { date: '01/27', open: 2445.50, high: 2449.10, low: 2440.50, close: 2442.85 },
    { date: '01/28', open: 2443.00, high: 2454.40, low: 2441.00, close: 2448.20 },
    { date: '01/29', open: 2448.50, high: 2452.20, low: 2442.90, close: 2444.60 },
    { date: '01/30', open: 2445.00, high: 2457.50, low: 2443.40, close: 2451.75 },
    { date: '01/31', open: 2452.00, high: 2455.00, low: 2445.80, close: 2447.30 },
    { date: '02/03', open: 2447.50, high: 2450.50, low: 2441.80, close: 2443.90 },
    { date: '02/04', open: 2444.00, high: 2449.20, low: 2442.30, close: 2446.25 },
    { date: '02/05', open: 2446.50, high: 2448.80, low: 2437.50, close: 2440.50 },
    { date: '02/06', open: 2441.00, high: 2461.40, low: 2439.60, close: 2456.30 }
  ]
};

const StockDetail = ({ favorites = [], toggleFavorite }) => {
  const { symbol } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { colors } = useTheme();
  const [activeTab, setActiveTab] = useState('overview');
  const [showGainers, setShowGainers] = useState(true);
  const [chartPeriod, setChartPeriod] = useState('1M');

  const stock = stockDetailsData[symbol] || stockDetailsData['AAPL'];
  const stockChartData = chartData[symbol] || chartData['AAPL'];
  
  // Calculate moving averages
  const ma20 = calculateMA(stockChartData, 20);
  const ma50 = calculateMA(stockChartData, 10); // Using 10 for demo as we have limited data
  const ma200 = calculateMA(stockChartData, 5); // Using 5 for demo as we have limited data
  
  // Add MAs to chart data
  const chartDataWithMA = stockChartData.map((item, index) => ({
    ...item,
    ma20: ma20[index],
    ma50: ma50[index],
    ma200: ma200[index]
  }));
  
  const isFavorite = favorites.includes(symbol);

  return (
    <div className="stock-detail-page bg-light">
      <Container fluid className="py-4">
        {/* Breadcrumb */}
        <div className="mb-3">
          <Button 
            variant="link" 
            className="text-decoration-none p-0"
            onClick={() => navigate('/')}
          >
            <i className="bi bi-arrow-left me-2"></i>
            Back to stonks
          </Button>
        </div>

        <Row>
          {/* Main Content */}
          <Col lg={9}>
            {/* Stock Header */}
            <Card className="mb-3 shadow-sm border-0">
              <Card.Body>
                <div className="d-flex align-items-center mb-3">
                  <div className="stock-logo-placeholder me-3">
                    <i className="bi bi-building fs-2 text-primary"></i>
                  </div>
                  <div className="flex-grow-1">
                    <h2 className="mb-1 fw-bold">{stock.symbol}</h2>
                    <p className="text-muted mb-0">{stock.name}</p>
                  </div>
                  <Button 
                    variant={isFavorite ? "warning" : "outline-warning"} 
                    size="sm"
                    title={!isAuthenticated ? "Please log in to add favorites" : ""}
                    onClick={() => toggleFavorite(symbol)}
                  >
                    <i className={`bi bi-star${isFavorite ? '-fill' : ''} me-1`}></i>
                    {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
                  </Button>
                </div>

                <Row className="align-items-center">
                  <Col md={8}>
                    <div className="d-flex align-items-baseline">
                      <h1 className="display-4 fw-bold mb-0 me-3">
                        {stock.currency === 'USD' ? '$' : stock.currency === 'INR' ? '₹' : '£'}
                        {stock.price.toFixed(2)}
                      </h1>
                      <h5 className={`mb-0 ${stock.change >= 0 ? 'text-success' : 'text-danger'}`}>
                        {stock.change >= 0 ? '+' : ''}
                        {stock.change.toFixed(2)} ({stock.changePercent >= 0 ? '+' : ''}
                        {stock.changePercent.toFixed(2)}%)
                      </h5>
                    </div>
                    <small className="text-muted">Market Closed (As of Feb 6 2026)</small>
                  </Col>
                  <Col md={4} className="text-end">
                    <Badge bg="secondary" className="mb-1">{stock.exchange}</Badge>
                  </Col>
                </Row>
              </Card.Body>
            </Card>

            {/* Chart Area */}
            <Card className="mb-3 shadow-sm border-0" style={{ backgroundColor: colors.chartBackground }}>
              <Card.Body>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h5 className="mb-0 fw-bold" style={{ color: colors.text }}>Candlestick Chart</h5>
                  <div className="btn-group btn-group-sm" role="group">
                    <Button 
                      variant={chartPeriod === '1D' ? 'primary' : 'outline-secondary'}
                      size="sm"
                      onClick={() => setChartPeriod('1D')}
                    >
                      1D
                    </Button>
                    <Button 
                      variant={chartPeriod === '1W' ? 'primary' : 'outline-secondary'}
                      size="sm"
                      onClick={() => setChartPeriod('1W')}
                    >
                      1W
                    </Button>
                    <Button 
                      variant={chartPeriod === '1M' ? 'primary' : 'outline-secondary'}
                      size="sm"
                      onClick={() => setChartPeriod('1M')}
                    >
                      1M
                    </Button>
                    <Button 
                      variant={chartPeriod === '3M' ? 'primary' : 'outline-secondary'}
                      size="sm"
                      onClick={() => setChartPeriod('3M')}
                    >
                      3M
                    </Button>
                    <Button 
                      variant={chartPeriod === '1Y' ? 'primary' : 'outline-secondary'}
                      size="sm"
                      onClick={() => setChartPeriod('1Y')}
                    >
                      1Y
                    </Button>
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={450}>
                  <ComposedChart 
                    data={chartDataWithMA}
                    margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="colorGreen" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#26a69a" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#26a69a" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorRed" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ef5350" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#ef5350" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid 
                      strokeDasharray="3 3" 
                      stroke={colors.grid}
                      strokeOpacity={0.3}
                    />
                    <XAxis 
                      dataKey="date" 
                      stroke={colors.chartAxis}
                      style={{ fontSize: '12px' }}
                      tick={{ fill: colors.chartAxis }}
                    />
                    <YAxis 
                      domain={['auto', 'auto']}
                      stroke={colors.chartAxis}
                      style={{ fontSize: '12px' }}
                      tick={{ fill: colors.chartAxis }}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: colors.chartTooltipBg, 
                        border: `1px solid ${colors.chartTooltipBorder}`,
                        borderRadius: '8px',
                        color: colors.chartTooltipText
                      }}
                      itemStyle={{ color: colors.chartTooltipText }}
                      labelStyle={{ color: colors.chartTooltipText }}
                      formatter={(value, name) => {
                        if (name === 'ma20' || name === 'ma50' || name === 'ma200') {
                          return [`${stock.currency === 'USD' ? '$' : stock.currency === 'INR' ? '₹' : '£'}${value?.toFixed(2) || 'N/A'}`, name.toUpperCase()];
                        }
                        return [`${stock.currency === 'USD' ? '$' : stock.currency === 'INR' ? '₹' : '£'}${value?.toFixed(2)}`, name.toUpperCase()];
                      }}
                    />
                    
                    {/* Candlesticks */}
                    <Bar 
                      dataKey="close" 
                      fill="#26a69a"
                      shape={(props) => {
                        const { x, y, width, payload } = props;
                        if (!payload) return null;
                        
                        const { open, close, high, low } = payload;
                        const isGrowing = close > open;
                        const color = isGrowing ? '#26a69a' : '#ef5350';
                        
                        // Calculate Y positions
                        const maxPrice = Math.max(...chartDataWithMA.flatMap(d => [d.high]));
                        const minPrice = Math.min(...chartDataWithMA.flatMap(d => [d.low]));
                        const priceRange = maxPrice - minPrice;
                        const chartHeight = 450 - 40; // Total height minus margins
                        
                        const getY = (price) => {
                          return y - ((price - close) / priceRange) * chartHeight;
                        };
                        
                        const candleTop = Math.min(open, close);
                        const candleBottom = Math.max(open, close);
                        const candleHeight = Math.abs(close - open);
                        
                        const yTop = getY(candleTop);
                        const yBottom = getY(candleBottom);
                        const bodyHeight = Math.abs(yBottom - yTop);
                        
                        return (
                          <g>
                            {/* High-Low wick */}
                            <line
                              x1={x + width / 2}
                              y1={getY(high)}
                              x2={x + width / 2}
                              y2={getY(low)}
                              stroke={color}
                              strokeWidth={1}
                            />
                            {/* Open-Close body */}
                            <rect
                              x={x + 1}
                              y={Math.min(yTop, yBottom)}
                              width={Math.max(width - 2, 1)}
                              height={Math.max(bodyHeight, 1)}
                              fill={color}
                              stroke={color}
                              strokeWidth={1}
                            />
                          </g>
                        );
                      }}
                    />
                    
                    {/* Moving Average Lines */}
                    <Line 
                      type="monotone" 
                      dataKey="ma200" 
                      stroke="#d4af37"
                      strokeWidth={2}
                      dot={false}
                      name="MA 200"
                      connectNulls
                    />
                    <Line 
                      type="monotone" 
                      dataKey="ma50" 
                      stroke="#ff9800"
                      strokeWidth={2}
                      dot={false}
                      name="MA 50"
                      connectNulls
                    />
                    <Line 
                      type="monotone" 
                      dataKey="ma20" 
                      stroke="#ffd700"
                      strokeWidth={2}
                      dot={false}
                      name="MA 20"
                      connectNulls
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </Card.Body>
            </Card>

            {/* Tabs */}
            <Card className="shadow-sm border-0">
              <Card.Body>
                <Tab.Container activeKey={activeTab} onSelect={(k) => setActiveTab(k)}>
                  <Nav variant="tabs" className="border-bottom-0 mb-4">
                    <Nav.Item>
                      <Nav.Link eventKey="overview" className="px-4">Overview</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                      <Nav.Link eventKey="profile" className="px-4">Profile</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                      <Nav.Link eventKey="financials" className="px-4">Financials</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                      <Nav.Link eventKey="dividend" className="px-4">Dividend History</Nav.Link>
                    </Nav.Item>
                  </Nav>

                  <Tab.Content>
                    <Tab.Pane eventKey="overview">
                      <h5 className="mb-3">Key Statistics</h5>
                      <Row>
                        <Col md={6}>
                          <div className="mb-3">
                            <small className="text-muted">Volume</small>
                            <div className="fw-bold">{stock.volume}</div>
                          </div>
                          <div className="mb-3">
                            <small className="text-muted">Market Cap</small>
                            <div className="fw-bold">{stock.marketCap}</div>
                          </div>
                          <div className="mb-3">
                            <small className="text-muted">Open</small>
                            <div className="fw-bold">{stock.currency === 'USD' ? '$' : stock.currency === 'INR' ? '₹' : '£'}{stock.open.toFixed(2)}</div>
                          </div>
                        </Col>
                        <Col md={6}>
                          <div className="mb-3">
                            <small className="text-muted">Day High</small>
                            <div className="fw-bold">{stock.currency === 'USD' ? '$' : stock.currency === 'INR' ? '₹' : '£'}{stock.high.toFixed(2)}</div>
                          </div>
                          <div className="mb-3">
                            <small className="text-muted">Day Low</small>
                            <div className="fw-bold">{stock.currency === 'USD' ? '$' : stock.currency === 'INR' ? '₹' : '£'}{stock.low.toFixed(2)}</div>
                          </div>
                          <div className="mb-3">
                            <small className="text-muted">Previous Close</small>
                            <div className="fw-bold">{stock.currency === 'USD' ? '$' : stock.currency === 'INR' ? '₹' : '£'}{stock.previousClose.toFixed(2)}</div>
                          </div>
                        </Col>
                      </Row>
                    </Tab.Pane>

                    <Tab.Pane eventKey="profile">
                      <h5 className="mb-3">Company Profile</h5>
                      <p>{stock.description}</p>
                      <div className="mt-4">
                        <Row>
                          <Col md={6}>
                            <small className="text-muted">Exchange</small>
                            <div className="fw-bold mb-3">{stock.exchange}</div>
                            <small className="text-muted">Currency</small>
                            <div className="fw-bold mb-3">{stock.currency}</div>
                          </Col>
                          <Col md={6}>
                            <small className="text-muted">Type</small>
                            <div className="fw-bold mb-3">Common Stock</div>
                          </Col>
                        </Row>
                      </div>
                    </Tab.Pane>

                    <Tab.Pane eventKey="financials">
                      <h5 className="mb-3">Financial Information</h5>
                      <p className="text-muted">Financial data will be integrated from API</p>
                    </Tab.Pane>

                    <Tab.Pane eventKey="dividend">
                      <h5 className="mb-3">Dividend History</h5>
                      <p className="text-muted">Dividend information will be integrated from API</p>
                    </Tab.Pane>
                  </Tab.Content>
                </Tab.Container>
              </Card.Body>
            </Card>
          </Col>

          {/* Sidebar */}
          <Col lg={3}>
            {/* Market Movers */}
            <Card className="mb-3 shadow-sm border-0">
              <Card.Body>
                <h6 className="fw-bold mb-3">Market Movers</h6>
                <div className="d-flex mb-3">
                  <Button
                    variant={showGainers ? "success" : "outline-success"}
                    size="sm"
                    className="flex-fill me-2"
                    onClick={() => setShowGainers(true)}
                  >
                    Top Gainers
                  </Button>
                  <Button
                    variant={!showGainers ? "danger" : "outline-danger"}
                    size="sm"
                    className="flex-fill"
                    onClick={() => setShowGainers(false)}
                  >
                    Top Losers
                  </Button>
                </div>

                <div className="market-movers-list">
                  {(showGainers ? marketMovers.topGainers : marketMovers.topLosers).map((stock, idx) => (
                    <div key={idx} className="mb-3 pb-3 border-bottom">
                      <div className="d-flex justify-content-between align-items-start">
                        <div>
                          <div className="fw-bold small">{stock.symbol}</div>
                          <small className="text-muted">${stock.price.toFixed(2)}</small>
                        </div>
                        <div className="text-end">
                          <div className={`small fw-bold ${stock.changePercent >= 0 ? 'text-success' : 'text-danger'}`}>
                            {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card.Body>
            </Card>

            {/* Related Stocks */}
            <Card className="shadow-sm border-0">
              <Card.Body>
                <h6 className="fw-bold mb-3">Related Stocks</h6>
                <div className="related-stocks-list">
                  {relatedStocks.map((stock, idx) => (
                    <div 
                      key={idx} 
                      className="mb-3 pb-3 border-bottom cursor-pointer hover-bg"
                      onClick={() => navigate(`/stock/${stock.symbol}`)}
                      style={{ cursor: 'pointer' }}
                    >
                      <div className="d-flex justify-content-between align-items-start">
                        <div>
                          <div className="fw-bold small">{stock.symbol}</div>
                          <small className="text-muted d-block" style={{fontSize: '0.75rem'}}>{stock.name}</small>
                        </div>
                        <div className="text-end">
                          <small className="fw-bold">${stock.price.toFixed(2)}</small>
                          <div className={`small ${stock.changePercent >= 0 ? 'text-success' : 'text-danger'}`}>
                            {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default StockDetail;
