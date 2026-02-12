import React, { useState, useMemo, useEffect } from 'react';
import { Container, Row, Col, Form, Card, Button, InputGroup, Table, Accordion, Badge, Pagination } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

// Market indices data
const marketIndices = {
  'United States': [
    { name: 'S&P 500', value: 5127.85, change: 45.32, changePercent: 0.89 },
    { name: 'NASDAQ', value: 16274.94, change: 123.45, changePercent: 0.76 },
    { name: 'DOW', value: 38989.83, change: 215.12, changePercent: 0.55 }
  ],
  'India': [
    { name: 'NIFTY 50', value: 22147.00, change: 145.30, changePercent: 0.66 },
    { name: 'SENSEX', value: 73145.00, change: 456.25, changePercent: 0.63 }
  ],
  'United Kingdom': [
    { name: 'FTSE 100', value: 7652.40, change: 32.15, changePercent: 0.42 }
  ],
  'Japan': [
    { name: 'NIKKEI 225', value: 38487.24, change: -124.56, changePercent: -0.32 }
  ]
};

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
  const [selectedSector, setSelectedSector] = useState('');
  const [selectedExchange, setSelectedExchange] = useState('');
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [sortBy, setSortBy] = useState('symbol');
  const [sortOrder, setSortOrder] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  const allStocks = sampleStocks[selectedCountry] || [];
  const currentIndices = marketIndices[selectedCountry] || [];

  // Get unique sectors and exchanges
  const sectors = [...new Set(allStocks.map(stock => stock.sector))];
  const exchanges = [...new Set(allStocks.map(stock => stock.exchange))];

  // Calculate min and max prices for the slider
  const priceBounds = useMemo(() => {
    if (allStocks.length === 0) return { min: 0, max: 1000 };
    const prices = allStocks.map(stock => stock.price);
    return {
      min: Math.floor(Math.min(...prices)),
      max: Math.ceil(Math.max(...prices))
    };
  }, [allStocks]);

  // Initialize price range based on price bounds
  useEffect(() => {
    setPriceRange({
      min: priceBounds.min,
      max: priceBounds.max
    });
  }, [priceBounds.min, priceBounds.max]);

  // Calculate quick stats
  const quickStats = useMemo(() => {
    const topGainer = [...allStocks].sort((a, b) => b.changePercent - a.changePercent)[0];
    const topLoser = [...allStocks].sort((a, b) => a.changePercent - b.changePercent)[0];
    const sectorCounts = allStocks.reduce((acc, stock) => {
      acc[stock.sector] = (acc[stock.sector] || 0) + 1;
      return acc;
    }, {});
    return { topGainer, topLoser, sectorCounts };
  }, [allStocks]);

  // Get favorite stocks for watchlist preview
  const favoriteStocks = useMemo(() => {
    return allStocks.filter(stock => favorites.includes(stock.symbol)).slice(0, 5);
  }, [allStocks, favorites]);

  // Filter stocks
  let filteredStocks = allStocks.filter(stock =>
    stock.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    stock.symbol.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (selectedSector) {
    filteredStocks = filteredStocks.filter(stock => stock.sector === selectedSector);
  }

  if (selectedExchange) {
    filteredStocks = filteredStocks.filter(stock => stock.exchange === selectedExchange);
  }

  if (priceRange.min !== '' && priceRange.min !== priceBounds.min) {
    filteredStocks = filteredStocks.filter(stock => stock.price >= parseFloat(priceRange.min));
  }

  if (priceRange.max !== '' && priceRange.max !== priceBounds.max) {
    filteredStocks = filteredStocks.filter(stock => stock.price <= parseFloat(priceRange.max));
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

  const clearAllFilters = () => {
    setSelectedSector('');
    setSelectedExchange('');
    setPriceRange({ min: priceBounds.min, max: priceBounds.max });
    setSearchTerm('');
    setCurrentPage(1);
  };

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedSector, selectedExchange, priceRange.min, priceRange.max, selectedCountry]);

  // Calculate pagination
  const totalPages = Math.ceil(filteredStocks.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentStocks = filteredStocks.slice(indexOfFirstItem, indexOfLastItem);

  const goToPage = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const getPaginationItems = () => {
    let items = [];
    const maxPagesToShow = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2));
    let endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);

    if (endPage - startPage < maxPagesToShow - 1) {
      startPage = Math.max(1, endPage - maxPagesToShow + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      items.push(i);
    }
    return items;
  };

  const getMarketStatus = () => {
    const now = new Date();
    const hour = now.getHours();
    const day = now.getDay();
    // Simple market hours check (9:30 AM - 4:00 PM ET for US markets)
    if (day >= 1 && day <= 5 && hour >= 9 && hour < 16) {
      return { status: 'Open', color: 'success' };
    }
    return { status: 'Closed', color: 'danger' };
  };

  const marketStatus = getMarketStatus();

  return (
    <Container fluid className="py-4 min-vh-100" style={{ backgroundColor: colors.background }}>
      <Row>
        {/* Sidebar */}
        <Col lg={3} xl={2} className="mb-4">
          <div className="sticky-top" style={{ top: '20px' }}>
            {/* Market Summary Card */}
            <Card className="shadow-sm border-0 mb-3">
              <Card.Body>
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <h6 className="fw-bold mb-0 text-uppercase text-muted" style={{ fontSize: '0.85rem' }}>
                    <i className="bi bi-graph-up me-2"></i>Market
                  </h6>
                  <Badge bg={marketStatus.color} className="px-2 py-1" style={{ fontSize: '0.7rem' }}>
                    {marketStatus.status}
                  </Badge>
                </div>
                {currentIndices.map((index, i) => (
                  <div key={i} className={`${i > 0 ? 'mt-2 pt-2 border-top' : ''}`}>
                    <div className="d-flex justify-content-between align-items-center">
                      <small className="fw-bold">{index.name}</small>
                      <small className={index.changePercent >= 0 ? 'text-success' : 'text-danger'}>
                        {index.changePercent >= 0 ? '+' : ''}{index.changePercent.toFixed(2)}%
                      </small>
                    </div>
                    <div className="d-flex justify-content-between align-items-center">
                      <small className="text-muted">{index.value.toLocaleString()}</small>
                      <small className={`text-muted ${index.changePercent >= 0 ? 'text-success' : 'text-danger'}`}>
                        {index.changePercent >= 0 ? '+' : ''}{index.change.toFixed(2)}
                      </small>
                    </div>
                  </div>
                ))}
              </Card.Body>
            </Card>

            {/* Watchlist Preview (if authenticated) */}
            {isAuthenticated && favoriteStocks.length > 0 && (
              <Card className="shadow-sm border-0 mb-3">
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <h6 className="fw-bold mb-0 text-uppercase text-muted" style={{ fontSize: '0.85rem' }}>
                      <i className="bi bi-star-fill me-2"></i>Watchlist
                    </h6>
                    <Button
                      variant="link"
                      size="sm"
                      className="p-0 text-decoration-none"
                      onClick={() => navigate('/favorites')}
                      style={{ fontSize: '0.75rem' }}
                    >
                      View All
                    </Button>
                  </div>
                  {favoriteStocks.map((stock) => (
                    <div key={stock.symbol} className="d-flex justify-content-between align-items-center py-1 border-bottom">
                      <div>
                        <div className="fw-bold" style={{ fontSize: '0.85rem' }}>{stock.symbol}</div>
                        <small className="text-muted" style={{ fontSize: '0.7rem' }}>
                          {getCurrencySymbol(stock.currency)}{stock.price.toFixed(2)}
                        </small>
                      </div>
                      <small className={stock.changePercent >= 0 ? 'text-success' : 'text-danger'}>
                        {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                      </small>
                    </div>
                  ))}
                </Card.Body>
              </Card>
            )}

            {/* Filters Card */}
            <Card className="shadow-sm border-0 mb-3">
              <Card.Body>
                <h6 className="fw-bold mb-3 text-uppercase text-muted" style={{ fontSize: '0.85rem' }}>
                  <i className="bi bi-funnel me-2"></i>FILTERS
                </h6>

                {/* Country Filter */}
                <div className="mb-3">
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

                {/* Exchange Filter */}
                <div className="mb-3">
                  <label className="form-label fw-bold small">Exchange</label>
                  <Form.Select
                    value={selectedExchange}
                    onChange={(e) => setSelectedExchange(e.target.value)}
                    size="sm"
                  >
                    <option value="">All Exchanges</option>
                    {exchanges.map(exchange => (
                      <option key={exchange} value={exchange}>{exchange}</option>
                    ))}
                  </Form.Select>
                </div>

                {/* Price Range Filter */}
                <div className="mb-3">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <label className="form-label fw-bold small mb-0">Price Range</label>
                    <small className="text-muted">
                      {getCurrencySymbol(allStocks[0]?.currency)}{priceRange.min || priceBounds.min} - {getCurrencySymbol(allStocks[0]?.currency)}{priceRange.max || priceBounds.max}
                    </small>
                  </div>
                  <div className="mb-2">
                    <label className="form-label small text-muted" style={{ fontSize: '0.75rem' }}>Min: {getCurrencySymbol(allStocks[0]?.currency)}{priceRange.min || priceBounds.min}</label>
                    <Form.Range
                      min={priceBounds.min}
                      max={priceBounds.max}
                      value={priceRange.min || priceBounds.min}
                      onChange={(e) => {
                        const newMin = parseFloat(e.target.value);
                        if (newMin <= (priceRange.max || priceBounds.max)) {
                          setPriceRange({ ...priceRange, min: newMin });
                        }
                      }}
                    />
                  </div>
                  <div>
                    <label className="form-label small text-muted" style={{ fontSize: '0.75rem' }}>Max: {getCurrencySymbol(allStocks[0]?.currency)}{priceRange.max || priceBounds.max}</label>
                    <Form.Range
                      min={priceBounds.min}
                      max={priceBounds.max}
                      value={priceRange.max || priceBounds.max}
                      onChange={(e) => {
                        const newMax = parseFloat(e.target.value);
                        if (newMax >= (priceRange.min || priceBounds.min)) {
                          setPriceRange({ ...priceRange, max: newMax });
                        }
                      }}
                    />
                  </div>
                </div>

                {/* Sort Options */}
                <div className="mb-3">
                  <label className="form-label fw-bold small">Sort By</label>
                  <Form.Select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    size="sm"
                    className="mb-2"
                  >
                    <option value="symbol">Symbol</option>
                    <option value="price">Price</option>
                    <option value="change">% Change</option>
                  </Form.Select>
                  <div className="d-flex gap-2">
                    <Button
                      variant={sortOrder === 'asc' ? 'primary' : 'outline-secondary'}
                      size="sm"
                      className="flex-fill"
                      onClick={() => setSortOrder('asc')}
                    >
                      <i className="bi bi-sort-up"></i> Asc
                    </Button>
                    <Button
                      variant={sortOrder === 'desc' ? 'primary' : 'outline-secondary'}
                      size="sm"
                      className="flex-fill"
                      onClick={() => setSortOrder('desc')}
                    >
                      <i className="bi bi-sort-down"></i> Desc
                    </Button>
                  </div>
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
                  onClick={clearAllFilters}
                >
                  <i className="bi bi-x-circle me-2"></i>Clear Filters
                </Button>
              </Card.Body>
            </Card>
          </div>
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
              <div className="d-flex gap-2 align-items-center">
                <Form.Select
                  size="sm"
                  value={itemsPerPage}
                  onChange={(e) => {
                    setItemsPerPage(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                  style={{ width: 'auto' }}
                >
                  <option value={5}>5 per page</option>
                  <option value={10}>10 per page</option>
                  <option value={20}>20 per page</option>
                  <option value={50}>50 per page</option>
                </Form.Select>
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
            </div>

            <Card className="shadow-sm border-0">
              <Card.Body className="p-0">
                <div className="table-responsive">
                  <Table className="mb-0 stocks-table">
                    <thead style={{ backgroundColor: colors.cardBackground }}>
                      <tr>
                        <th 
                          onClick={() => handleSort('symbol')} 
                          style={{ 
                            cursor: 'pointer', 
                            userSelect: 'none',
                            padding: '12px',
                            borderBottom: `2px solid ${colors.border || '#dee2e6'}`,
                            color: colors.text,
                            transition: 'background-color 0.2s ease'
                          }}
                          onMouseOver={(e) => e.target.closest('th').style.backgroundColor = 'rgba(255, 255, 255, 0.1)'}
                          onMouseOut={(e) => e.target.closest('th').style.backgroundColor = 'transparent'}
                        >
                          <div className="d-flex align-items-center justify-content-between">
                            <span className="fw-semibold">Name</span>
                            <div className="d-flex flex-column" style={{ fontSize: '0.8rem', lineHeight: '0.6', marginLeft: '8px' }}>
                              <i className={`bi bi-caret-up-fill ${sortBy === 'symbol' && sortOrder === 'asc' ? 'text-primary' : 'text-secondary'}`} style={{ opacity: sortBy === 'symbol' && sortOrder === 'asc' ? 1 : 0.5 }}></i>
                              <i className={`bi bi-caret-down-fill ${sortBy === 'symbol' && sortOrder === 'desc' ? 'text-primary' : 'text-secondary'}`} style={{ opacity: sortBy === 'symbol' && sortOrder === 'desc' ? 1 : 0.5 }}></i>
                            </div>
                          </div>
                        </th>
                        <th 
                          className="text-end" 
                          onClick={() => handleSort('price')} 
                          style={{ 
                            cursor: 'pointer', 
                            userSelect: 'none',
                            padding: '12px',
                            borderBottom: `2px solid ${colors.border || '#dee2e6'}`,
                            color: colors.text,
                            transition: 'background-color 0.2s ease'
                          }}
                          onMouseOver={(e) => e.target.closest('th').style.backgroundColor = 'rgba(255, 255, 255, 0.1)'}
                          onMouseOut={(e) => e.target.closest('th').style.backgroundColor = 'transparent'}
                        >
                          <div className="d-flex align-items-center justify-content-end">
                            <span className="fw-semibold">Price</span>
                            <div className="d-flex flex-column" style={{ fontSize: '0.8rem', lineHeight: '0.6', marginLeft: '8px' }}>
                              <i className={`bi bi-caret-up-fill ${sortBy === 'price' && sortOrder === 'asc' ? 'text-primary' : 'text-secondary'}`} style={{ opacity: sortBy === 'price' && sortOrder === 'asc' ? 1 : 0.5 }}></i>
                              <i className={`bi bi-caret-down-fill ${sortBy === 'price' && sortOrder === 'desc' ? 'text-primary' : 'text-secondary'}`} style={{ opacity: sortBy === 'price' && sortOrder === 'desc' ? 1 : 0.5 }}></i>
                            </div>
                          </div>
                        </th>
                        <th 
                          className="text-end" 
                          onClick={() => handleSort('change')} 
                          style={{ 
                            cursor: 'pointer', 
                            userSelect: 'none',
                            padding: '12px',
                            borderBottom: `2px solid ${colors.border || '#dee2e6'}`,
                            color: colors.text,
                            transition: 'background-color 0.2s ease'
                          }}
                          onMouseOver={(e) => e.target.closest('th').style.backgroundColor = 'rgba(255, 255, 255, 0.1)'}
                          onMouseOut={(e) => e.target.closest('th').style.backgroundColor = 'transparent'}
                        >
                          <div className="d-flex align-items-center justify-content-end">
                            <span className="fw-semibold">Change</span>
                            <div className="d-flex flex-column" style={{ fontSize: '0.8rem', lineHeight: '0.6', marginLeft: '8px' }}>
                              <i className={`bi bi-caret-up-fill ${sortBy === 'change' && sortOrder === 'asc' ? 'text-primary' : 'text-secondary'}`} style={{ opacity: sortBy === 'change' && sortOrder === 'asc' ? 1 : 0.5 }}></i>
                              <i className={`bi bi-caret-down-fill ${sortBy === 'change' && sortOrder === 'desc' ? 'text-primary' : 'text-secondary'}`} style={{ opacity: sortBy === 'change' && sortOrder === 'desc' ? 1 : 0.5 }}></i>
                            </div>
                          </div>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentStocks.map((stock) => (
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
              
              {/* Pagination */}
              {totalPages > 1 && (
                <Card.Footer className="bg-white border-top">
                  <div className="d-flex justify-content-between align-items-center">
                    <small className="text-muted">
                      Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, filteredStocks.length)} of {filteredStocks.length} stocks
                    </small>
                    <Pagination className="mb-0" size="sm">
                      <Pagination.First
                        onClick={() => goToPage(1)}
                        disabled={currentPage === 1}
                      />
                      <Pagination.Prev
                        onClick={() => goToPage(currentPage - 1)}
                        disabled={currentPage === 1}
                      />
                      
                      {getPaginationItems().map((page) => (
                        <Pagination.Item
                          key={page}
                          active={page === currentPage}
                          onClick={() => goToPage(page)}
                        >
                          {page}
                        </Pagination.Item>
                      ))}
                      
                      <Pagination.Next
                        onClick={() => goToPage(currentPage + 1)}
                        disabled={currentPage === totalPages}
                      />
                      <Pagination.Last
                        onClick={() => goToPage(totalPages)}
                        disabled={currentPage === totalPages}
                      />
                    </Pagination>
                  </div>
                </Card.Footer>
              )}
            </Card>

          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default StockListing;
