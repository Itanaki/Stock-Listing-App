import React, { useState } from 'react';
import { Container, Row, Col, Form, Card, Button, InputGroup, Table, Accordion } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

// Sample stock data with prices
const sampleStocks = {
  'United States': [
    { symbol: 'AAPL', name: 'Apple Inc.', exchange: 'NASDAQ', type: 'Common Stock', currency: 'USD', price: 182.50, change: 2.35, changePercent: 1.30, sector: 'Technology' },
    { symbol: 'MSFT', name: 'Microsoft Corporation', exchange: 'NASDAQ', type: 'Common Stock', currency: 'USD', price: 378.91, change: 4.25, changePercent: 1.13, sector: 'Technology' },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', exchange: 'NASDAQ', type: 'Common Stock', currency: 'USD', price: 142.35, change: 1.75, changePercent: 1.24, sector: 'Technology' },
    { symbol: 'AMZN', name: 'Amazon.com Inc.', exchange: 'NASDAQ', type: 'Common Stock', currency: 'USD', price: 178.90, change: 1.50, changePercent: 0.84, sector: 'Consumer' },
    { symbol: 'TSLA', name: 'Tesla Inc.', exchange: 'NASDAQ', type: 'Common Stock', currency: 'USD', price: 238.45, change: -3.20, changePercent: -1.32, sector: 'Automotive' },
    { symbol: 'META', name: 'Meta Platforms Inc.', exchange: 'NASDAQ', type: 'Common Stock', currency: 'USD', price: 468.90, change: 21.30, changePercent: 4.76, sector: 'Technology' },
    { symbol: 'NVDA', name: 'NVIDIA Corporation', exchange: 'NASDAQ', type: 'Common Stock', currency: 'USD', price: 825.45, change: 58.20, changePercent: 7.58, sector: 'Technology' },
    { symbol: 'JPM', name: 'JPMorgan Chase & Co.', exchange: 'NYSE', type: 'Common Stock', currency: 'USD', price: 189.75, change: 2.10, changePercent: 1.12, sector: 'Financial' },
    { symbol: 'V', name: 'Visa Inc.', exchange: 'NYSE', type: 'Common Stock', currency: 'USD', price: 271.30, change: -1.20, changePercent: -0.44, sector: 'Financial' },
    { symbol: 'JNJ', name: 'Johnson & Johnson', exchange: 'NYSE', type: 'Common Stock', currency: 'USD', price: 158.65, change: 0.85, changePercent: 0.54, sector: 'Healthcare' },
  ],
  'India': [
    { symbol: 'RELIANCE', name: 'Reliance Industries Ltd.', exchange: 'NSE', type: 'Common Stock', currency: 'INR', price: 2456.30, change: 15.80, changePercent: 0.65, sector: 'Energy' },
    { symbol: 'TCS', name: 'Tata Consultancy Services', exchange: 'NSE', type: 'Common Stock', currency: 'INR', price: 3678.50, change: 45.20, changePercent: 1.24, sector: 'Technology' },
    { symbol: 'HDFCBANK', name: 'HDFC Bank Limited', exchange: 'NSE', type: 'Common Stock', currency: 'INR', price: 1598.75, change: -12.30, changePercent: -0.76, sector: 'Financial' },
    { symbol: 'INFY', name: 'Infosys Limited', exchange: 'NSE', type: 'Common Stock', currency: 'INR', price: 1456.90, change: 23.50, changePercent: 1.64, sector: 'Technology' },
    { symbol: 'ICICIBANK', name: 'ICICI Bank Limited', exchange: 'NSE', type: 'Common Stock', currency: 'INR', price: 1089.40, change: 8.60, changePercent: 0.80, sector: 'Financial' },
    { symbol: 'BHARTIARTL', name: 'Bharti Airtel Limited', exchange: 'NSE', type: 'Common Stock', currency: 'INR', price: 1234.20, change: -5.40, changePercent: -0.44, sector: 'Telecom' },
  ],
  'United Kingdom': [
    { symbol: 'BP', name: 'BP plc', exchange: 'LSE', type: 'Common Stock', currency: 'GBP', price: 4.85, change: 0.05, changePercent: 1.04, sector: 'Energy' },
    { symbol: 'HSBA', name: 'HSBC Holdings plc', exchange: 'LSE', type: 'Common Stock', currency: 'GBP', price: 6.42, change: -0.08, changePercent: -1.23, sector: 'Financial' },
    { symbol: 'ULVR', name: 'Unilever PLC', exchange: 'LSE', type: 'Common Stock', currency: 'GBP', price: 42.15, change: 0.35, changePercent: 0.84, sector: 'Consumer' },
    { symbol: 'AZN', name: 'AstraZeneca PLC', exchange: 'LSE', type: 'Common Stock', currency: 'GBP', price: 112.80, change: 2.40, changePercent: 2.17, sector: 'Healthcare' },
    { symbol: 'SHEL', name: 'Shell plc', exchange: 'LSE', type: 'Common Stock', currency: 'GBP', price: 27.35, change: 0.15, changePercent: 0.55, sector: 'Energy' },
  ],
  'Japan': [
    { symbol: 'TMC', name: 'Toyota Motor Corporation', exchange: 'TSE', type: 'Common Stock', currency: 'JPY', price: 2845, change: 35, changePercent: 1.25, sector: 'Automotive' },
    { symbol: 'SGC', name: 'Sony Group Corporation', exchange: 'TSE', type: 'Common Stock', currency: 'JPY', price: 12560, change: -120, changePercent: -0.95, sector: 'Technology' },
    { symbol: 'SBGC', name: 'SoftBank Group Corp.', exchange: 'TSE', type: 'Common Stock', currency: 'JPY', price: 5890, change: 85, changePercent: 1.46, sector: 'Technology' },
    { symbol: 'KC', name: 'Keyence Corporation', exchange: 'TSE', type: 'Common Stock', currency: 'JPY', price: 68400, change: 450, changePercent: 0.66, sector: 'Industrial' },
  ]
};

const StockListing = ({ favorites = [], toggleFavorite }) => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { colors } = useTheme();
  const [selectedCountry, setSelectedCountry] = useState('United States');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [selectedSector, setSelectedSector] = useState('');
  const [sortBy, setSortBy] = useState('symbol');
  const [sortOrder, setSortOrder] = useState('asc');

  const allStocks = sampleStocks[selectedCountry] || [];

  // Get unique sectors
  const sectors = [...new Set(allStocks.map(stock => stock.sector))];

  // Filter stocks
  let filteredStocks = allStocks.filter(stock =>
    stock.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    stock.symbol.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (selectedFilter === 'Top Gainers') {
    filteredStocks = filteredStocks.filter(stock => stock.changePercent > 0).sort((a, b) => b.changePercent - a.changePercent);
  } else if (selectedFilter === 'Top Losers') {
    filteredStocks = filteredStocks.filter(stock => stock.changePercent < 0).sort((a, b) => a.changePercent - b.changePercent);
  }

  if (selectedSector) {
    filteredStocks = filteredStocks.filter(stock => stock.sector === selectedSector);
  }

  // Sort stocks
  filteredStocks.sort((a, b) => {
    let compareA, compareB;
    if (sortBy === 'symbol') {
      compareA = a.symbol;
      compareB = b.symbol;
    } else if (sortBy === 'price') {
      compareA = a.price;
      compareB = b.price;
    } else if (sortBy === 'change') {
      compareA = a.changePercent;
      compareB = b.changePercent;
    }

    if (typeof compareA === 'string') {
      return sortOrder === 'asc' ? compareA.localeCompare(compareB) : compareB.localeCompare(compareA);
    } else {
      return sortOrder === 'asc' ? compareA - compareB : compareB - compareA;
    }
  });

  const handleSort = (column) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('asc');
    }
  };

  const getCurrencySymbol = (currency) => {
    switch (currency) {
      case 'USD': return '$';
      case 'INR': return '₹';
      case 'GBP': return '£';
      case 'JPY': return '¥';
      default: return '';
    }
  };

  return (
    <Container fluid className="py-4 min-vh-100" style={{ backgroundColor: colors.background }}>
      <Row>
        {/* Sidebar */}
        <Col lg={3} xl={2} className="mb-4">
          <Card className="shadow-sm border-0 sticky-top" style={{ top: '20px' }}>
            <Card.Body>
              <h6 className="fw-bold mb-3 text-uppercase text-muted" style={{ fontSize: '0.85rem' }}>
                <i className="bi bi-funnel me-2"></i>FILTER
              </h6>

              {/* Country Filter */}
              <div className="mb-4">
                <label className="form-label fw-bold small">Country</label>
                <Form.Select
                  value={selectedCountry}
                  onChange={(e) => setSelectedCountry(e.target.value)}
                  size="sm"
                >
                  {Object.keys(sampleStocks).map(country => (
                    <option key={country} value={country}>{country}</option>
                  ))}
                </Form.Select>
              </div>

              {/* Quick Filters */}
              <div className="mb-3">
                <Form.Check
                  type="radio"
                  label="All"
                  name="filter"
                  id="filter-all"
                  checked={selectedFilter === 'All'}
                  onChange={() => setSelectedFilter('All')}
                  className="mb-2"
                />
                <Form.Check
                  type="radio"
                  label="Top Gainers"
                  name="filter"
                  id="filter-gainers"
                  checked={selectedFilter === 'Top Gainers'}
                  onChange={() => setSelectedFilter('Top Gainers')}
                  className="mb-2 text-success"
                />
                <Form.Check
                  type="radio"
                  label="Top Losers"
                  name="filter"
                  id="filter-losers"
                  checked={selectedFilter === 'Top Losers'}
                  onChange={() => setSelectedFilter('Top Losers')}
                  className="mb-2 text-danger"
                />
              </div>

              {/* Sectors */}
              <Accordion flush className="border-top pt-3">
                <Accordion.Item eventKey="0" className="border-0">
                  <Accordion.Header className="p-0">
                    <small className="fw-bold">Sectors</small>
                  </Accordion.Header>
                  <Accordion.Body className="px-0">
                    <Form.Check
                      type="radio"
                      label="All Sectors"
                      name="sector"
                      id="sector-all"
                      checked={selectedSector === ''}
                      onChange={() => setSelectedSector('')}
                      className="mb-2"
                    />
                    {sectors.map(sector => (
                      <Form.Check
                        key={sector}
                        type="radio"
                        label={sector}
                        name="sector"
                        id={`sector-${sector}`}
                        checked={selectedSector === sector}
                        onChange={() => setSelectedSector(sector)}
                        className="mb-2"
                      />
                    ))}
                  </Accordion.Body>
                </Accordion.Item>
              </Accordion>

              {/* Clear Filters */}
              <Button
                variant="outline-secondary"
                size="sm"
                className="w-100 mt-3"
                onClick={() => {
                  setSelectedFilter('All');
                  setSelectedSector('');
                  setSearchTerm('');
                }}
              >
                Clear Filters
              </Button>
            </Card.Body>
          </Card>
        </Col>

        {/* Main Content */}
        <Col lg={9} xl={10}>
          <div className="mb-4">
            <h2 className="fw-bold mb-3">Stocks</h2>

            {/* Search Bar */}
            <Row className="mb-3">
              <Col md={8} lg={6}>
                <InputGroup>
                  <InputGroup.Text>
                    <i className="bi bi-search"></i>
                  </InputGroup.Text>
                  <Form.Control
                    type="text"
                    placeholder="Search by ticker symbol or company name"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </InputGroup>
              </Col>
              <Col md={4} lg={6} className="text-md-end mt-2 mt-md-0">
                <small className="text-muted">
                  All Stock(s): <strong>{filteredStocks.length}</strong>
                </small>
              </Col>
            </Row>
          </div>

          {/* Stock Dashboard */}        
          <div className="stock-dashboard">

            {/* News Section */}
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 style={{ color: colors.text }}>News</h5>
            </div>
            <Row xs={1} md={2} lg={4} className="g-4 mb-4">
              {allStocks.slice(0, 4).map((stock) => (
                <Col key={stock.symbol}>
                  <Card
                    className="shadow-sm h-100 stock-card"
                    onClick={() => navigate(`/stock/${stock.symbol}`)}
                    style={{ cursor: 'pointer', backgroundColor: colors.cardBackground, color: colors.text }}
                  >
                    <Card.Body>
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <div>
                          <div className="fw-bold">{stock.symbol}</div>
                          <small className="text-muted">{stock.name}</small>
                        </div>
                        <div className={`fw-bold ${stock.changePercent >= 0 ? 'text-success' : 'text-danger'}`}>
                          {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                        </div>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>

            {/* Trending Section */}
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 style={{ color: colors.text }}>Trending</h5>
            </div>
            <Row xs={1} md={2} lg={4} className="g-4 mb-4">
              {allStocks.slice(4, 8).map((stock) => (
                <Col key={stock.symbol}>
                  <Card
                    className="shadow-sm h-100 stock-card"
                    onClick={() => navigate(`/stock/${stock.symbol}`)}
                    style={{ cursor: 'pointer', backgroundColor: colors.cardBackground, color: colors.text }}
                  >
                    <Card.Body>
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <div>
                          <div className="fw-bold">{stock.symbol}</div>
                          <small className="text-muted">{stock.name}</small>
                        </div>
                        <div className={`fw-bold ${stock.changePercent >= 0 ? 'text-success' : 'text-danger'}`}>
                          {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                        </div>
                      </div>

                      <div className="d-flex justify-content-center">
                        <Button
                          className="btn btn-sm px-4 rounded-pill btn-primary"
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/stock/${stock.symbol}`);
                          }}
                        >
                          Watch Market
                        </Button>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>

            {/* All Stocks Section */}
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="mb-0" style={{ color: colors.text }}>All Stocks</h5>
              <div className="search-bar">
                <input
                  type="text"
                  className="form-control form-control-sm"
                  placeholder="Search stocks..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <Card className="shadow-sm border-0">
              <Card.Body className="p-0">
                <div className="table-responsive">
                  <Table hover className="mb-0 stocks-table">
                    <thead>
                      <tr>
                        <th onClick={() => handleSort('symbol')}>Name</th>
                        <th className="text-end" onClick={() => handleSort('price')}>Price</th>
                        <th className="text-end" onClick={() => handleSort('change')}>Change</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredStocks
                        .filter((stock) =>
                          searchTerm === "" ||
                          stock.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          stock.name.toLowerCase().includes(searchTerm.toLowerCase())
                        )
                        .map((stock) => (
                          <tr
                            key={stock.symbol}
                            onClick={() => navigate(`/stock/${stock.symbol}`)}
                            style={{ cursor: 'pointer' }}
                          >
                            <td className="fw-bold">
                              {stock.symbol} <small className="text-muted">{stock.name}</small>
                            </td>
                            <td className="text-end">
                              {getCurrencySymbol(stock.currency)}{stock.price.toFixed(2)}
                            </td>
                            <td className={`text-end ${stock.changePercent >= 0 ? 'text-success' : 'text-danger'}`}>
                              {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </Table>
                </div>
              </Card.Body>
            </Card>

          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default StockListing;
