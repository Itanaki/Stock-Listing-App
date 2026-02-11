import React, { useState } from 'react';
import { Container, Row, Col, Card, Badge, Nav, Tab, Button } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';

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

// Mock chart data for different stocks (30 days of price history)
const chartData = {
  'AAPL': [
    { date: '01/08', price: 175.20 },
    { date: '01/09', price: 176.45 },
    { date: '01/10', price: 174.80 },
    { date: '01/13', price: 177.35 },
    { date: '01/14', price: 178.92 },
    { date: '01/15', price: 177.65 },
    { date: '01/16', price: 179.20 },
    { date: '01/17', price: 178.45 },
    { date: '01/20', price: 180.10 },
    { date: '01/21', price: 181.25 },
    { date: '01/22', price: 179.85 },
    { date: '01/23', price: 181.60 },
    { date: '01/24', price: 182.90 },
    { date: '01/27', price: 181.45 },
    { date: '01/28', price: 183.25 },
    { date: '01/29', price: 182.15 },
    { date: '01/30', price: 184.40 },
    { date: '01/31', price: 183.70 },
    { date: '02/03', price: 182.95 },
    { date: '02/04', price: 181.80 },
    { date: '02/05', price: 180.15 },
    { date: '02/06', price: 182.50 }
  ],
  'MSFT': [
    { date: '01/08', price: 365.40 },
    { date: '01/09', price: 367.85 },
    { date: '01/10', price: 366.20 },
    { date: '01/13', price: 369.50 },
    { date: '01/14', price: 371.25 },
    { date: '01/15', price: 370.10 },
    { date: '01/16', price: 372.80 },
    { date: '01/17', price: 371.45 },
    { date: '01/20', price: 373.60 },
    { date: '01/21', price: 375.20 },
    { date: '01/22', price: 374.10 },
    { date: '01/23', price: 376.85 },
    { date: '01/24', price: 378.30 },
    { date: '01/27', price: 377.15 },
    { date: '01/28', price: 379.40 },
    { date: '01/29', price: 378.50 },
    { date: '01/30', price: 380.25 },
    { date: '01/31', price: 379.60 },
    { date: '02/03', price: 378.20 },
    { date: '02/04', price: 376.90 },
    { date: '02/05', price: 374.66 },
    { date: '02/06', price: 378.91 }
  ],
  'TSLA': [
    { date: '01/08', price: 248.30 },
    { date: '01/09', price: 246.75 },
    { date: '01/10', price: 249.20 },
    { date: '01/13', price: 247.85 },
    { date: '01/14', price: 245.40 },
    { date: '01/15', price: 247.60 },
    { date: '01/16', price: 244.15 },
    { date: '01/17', price: 246.30 },
    { date: '01/20', price: 243.90 },
    { date: '01/21', price: 241.75 },
    { date: '01/22', price: 244.20 },
    { date: '01/23', price: 242.55 },
    { date: '01/24', price: 240.80 },
    { date: '01/27', price: 243.35 },
    { date: '01/28', price: 241.20 },
    { date: '01/29', price: 239.85 },
    { date: '01/30', price: 242.10 },
    { date: '01/31', price: 240.45 },
    { date: '02/03', price: 241.65 },
    { date: '02/04', price: 239.30 },
    { date: '02/05', price: 237.85 },
    { date: '02/06', price: 238.45 }
  ],
  'RELIANCE': [
    { date: '01/08', price: 2398.50 },
    { date: '01/09', price: 2405.30 },
    { date: '01/10', price: 2410.75 },
    { date: '01/13', price: 2415.20 },
    { date: '01/14', price: 2422.80 },
    { date: '01/15', price: 2418.45 },
    { date: '01/16', price: 2425.60 },
    { date: '01/17', price: 2430.25 },
    { date: '01/20', price: 2427.90 },
    { date: '01/21', price: 2435.50 },
    { date: '01/22', price: 2432.15 },
    { date: '01/23', price: 2438.70 },
    { date: '01/24', price: 2445.30 },
    { date: '01/27', price: 2442.85 },
    { date: '01/28', price: 2448.20 },
    { date: '01/29', price: 2444.60 },
    { date: '01/30', price: 2451.75 },
    { date: '01/31', price: 2447.30 },
    { date: '02/03', price: 2443.90 },
    { date: '02/04', price: 2446.25 },
    { date: '02/05', price: 2440.50 },
    { date: '02/06', price: 2456.30 }
  ]
};

const StockDetail = ({ favorites = [], toggleFavorite }) => {
  const { symbol } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [showGainers, setShowGainers] = useState(true);
  const [chartPeriod, setChartPeriod] = useState('1M');

  const stock = stockDetailsData[symbol] || stockDetailsData['AAPL'];
  const stockChartData = chartData[symbol] || chartData['AAPL'];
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
            Back to Stocks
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
            <Card className="mb-3 shadow-sm border-0">
              <Card.Body>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h5 className="mb-0 fw-bold">Price Chart</h5>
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
                <ResponsiveContainer width="100%" height={400}>
                  <AreaChart data={stockChartData}>
                    <defs>
                      <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={stock.change >= 0 ? "#28a745" : "#dc3545"} stopOpacity={0.3}/>
                        <stop offset="95%" stopColor={stock.change >= 0 ? "#28a745" : "#dc3545"} stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                    <XAxis 
                      dataKey="date" 
                      stroke="#666"
                      style={{ fontSize: '12px' }}
                    />
                    <YAxis 
                      stroke="#666"
                      style={{ fontSize: '12px' }}
                      domain={['auto', 'auto']}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#fff', 
                        border: '1px solid #ccc',
                        borderRadius: '4px'
                      }}
                      formatter={(value) => [`${stock.currency === 'USD' ? '$' : stock.currency === 'INR' ? '₹' : '£'}${value.toFixed(2)}`, 'Price']}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="price" 
                      stroke={stock.change >= 0 ? "#28a745" : "#dc3545"}
                      strokeWidth={2}
                      fill="url(#colorPrice)"
                    />
                  </AreaChart>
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
