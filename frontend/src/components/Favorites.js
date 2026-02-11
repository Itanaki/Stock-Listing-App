import React from 'react';
import { Container, Row, Col, Card, Button, Badge, Alert, Table } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

// Import the same stock data from all countries
const allStocksData = {
  'United States': [
    { symbol: 'AAPL', name: 'Apple Inc.', exchange: 'NASDAQ', type: 'Common Stock', currency: 'USD', price: 182.50, change: 2.35, changePercent: 1.30, sector: 'Technology', country: 'United States' },
    { symbol: 'MSFT', name: 'Microsoft Corporation', exchange: 'NASDAQ', type: 'Common Stock', currency: 'USD', price: 378.91, change: 4.25, changePercent: 1.13, sector: 'Technology', country: 'United States' },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', exchange: 'NASDAQ', type: 'Common Stock', currency: 'USD', price: 142.35, change: 1.75, changePercent: 1.24, sector: 'Technology', country: 'United States' },
    { symbol: 'AMZN', name: 'Amazon.com Inc.', exchange: 'NASDAQ', type: 'Common Stock', currency: 'USD', price: 178.90, change: 1.50, changePercent: 0.84, sector: 'Consumer', country: 'United States' },
    { symbol: 'TSLA', name: 'Tesla Inc.', exchange: 'NASDAQ', type: 'Common Stock', currency: 'USD', price: 238.45, change: -3.20, changePercent: -1.32, sector: 'Automotive', country: 'United States' },
    { symbol: 'META', name: 'Meta Platforms Inc.', exchange: 'NASDAQ', type: 'Common Stock', currency: 'USD', price: 468.90, change: 21.30, changePercent: 4.76, sector: 'Technology', country: 'United States' },
    { symbol: 'NVDA', name: 'NVIDIA Corporation', exchange: 'NASDAQ', type: 'Common Stock', currency: 'USD', price: 825.45, change: 58.20, changePercent: 7.58, sector: 'Technology', country: 'United States' },
    { symbol: 'JPM', name: 'JPMorgan Chase & Co.', exchange: 'NYSE', type: 'Common Stock', currency: 'USD', price: 189.75, change: 2.10, changePercent: 1.12, sector: 'Financial', country: 'United States' },
    { symbol: 'V', name: 'Visa Inc.', exchange: 'NYSE', type: 'Common Stock', currency: 'USD', price: 271.30, change: -1.20, changePercent: -0.44, sector: 'Financial', country: 'United States' },
    { symbol: 'JNJ', name: 'Johnson & Johnson', exchange: 'NYSE', type: 'Common Stock', currency: 'USD', price: 158.65, change: 0.85, changePercent: 0.54, sector: 'Healthcare', country: 'United States' },
  ],
  'India': [
    { symbol: 'RELIANCE', name: 'Reliance Industries Ltd.', exchange: 'NSE', type: 'Common Stock', currency: 'INR', price: 2456.30, change: 15.80, changePercent: 0.65, sector: 'Energy', country: 'India' },
    { symbol: 'TCS', name: 'Tata Consultancy Services', exchange: 'NSE', type: 'Common Stock', currency: 'INR', price: 3678.50, change: 45.20, changePercent: 1.24, sector: 'Technology', country: 'India' },
    { symbol: 'HDFCBANK', name: 'HDFC Bank Limited', exchange: 'NSE', type: 'Common Stock', currency: 'INR', price: 1598.75, change: -12.30, changePercent: -0.76, sector: 'Financial', country: 'India' },
    { symbol: 'INFY', name: 'Infosys Limited', exchange: 'NSE', type: 'Common Stock', currency: 'INR', price: 1456.90, change: 23.50, changePercent: 1.64, sector: 'Technology', country: 'India' },
    { symbol: 'ICICIBANK', name: 'ICICI Bank Limited', exchange: 'NSE', type: 'Common Stock', currency: 'INR', price: 1089.40, change: 8.60, changePercent: 0.80, sector: 'Financial', country: 'India' },
    { symbol: 'BHARTIARTL', name: 'Bharti Airtel Limited', exchange: 'NSE', type: 'Common Stock', currency: 'INR', price: 1234.20, change: -5.40, changePercent: -0.44, sector: 'Telecom', country: 'India' },
  ],
  'United Kingdom': [
    { symbol: 'BP', name: 'BP plc', exchange: 'LSE', type: 'Common Stock', currency: 'GBP', price: 4.85, change: 0.05, changePercent: 1.04, sector: 'Energy', country: 'United Kingdom' },
    { symbol: 'HSBA', name: 'HSBC Holdings plc', exchange: 'LSE', type: 'Common Stock', currency: 'GBP', price: 6.42, change: -0.08, changePercent: -1.23, sector: 'Financial', country: 'United Kingdom' },
    { symbol: 'ULVR', name: 'Unilever PLC', exchange: 'LSE', type: 'Common Stock', currency: 'GBP', price: 42.15, change: 0.35, changePercent: 0.84, sector: 'Consumer', country: 'United Kingdom' },
    { symbol: 'AZN', name: 'AstraZeneca PLC', exchange: 'LSE', type: 'Common Stock', currency: 'GBP', price: 112.80, change: 2.40, changePercent: 2.17, sector: 'Healthcare', country: 'United Kingdom' },
    { symbol: 'SHEL', name: 'Shell plc', exchange: 'LSE', type: 'Common Stock', currency: 'GBP', price: 27.35, change: 0.15, changePercent: 0.55, sector: 'Energy', country: 'United Kingdom' },
  ],
  'Japan': [
    { symbol: '7203', name: 'Toyota Motor Corporation', exchange: 'TSE', type: 'Common Stock', currency: 'JPY', price: 2845, change: 35, changePercent: 1.25, sector: 'Automotive', country: 'Japan' },
    { symbol: '6758', name: 'Sony Group Corporation', exchange: 'TSE', type: 'Common Stock', currency: 'JPY', price: 12560, change: -120, changePercent: -0.95, sector: 'Technology', country: 'Japan' },
    { symbol: '9984', name: 'SoftBank Group Corp.', exchange: 'TSE', type: 'Common Stock', currency: 'JPY', price: 5890, change: 85, changePercent: 1.46, sector: 'Technology', country: 'Japan' },
    { symbol: '6861', name: 'Keyence Corporation', exchange: 'TSE', type: 'Common Stock', currency: 'JPY', price: 68400, change: 450, changePercent: 0.66, sector: 'Industrial', country: 'Japan' },
  ]
};

const Favorites = ({ favorites = [], toggleFavorite }) => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { colors } = useTheme();

  // Flatten all stocks into a single array
  const allStocks = Object.values(allStocksData).flat();

  // Filter to get only favorited stocks
  const favoriteStocks = allStocks.filter(stock => favorites.includes(stock.symbol));

  const getCurrencySymbol = (currency) => {
    switch(currency) {
      case 'USD': return '$';
      case 'INR': return '₹';
      case 'GBP': return '£';
      case 'JPY': return '¥';
      default: return '';
    }
  };

  return (
    <Container fluid className="py-4 bg-light min-vh-100">
      <Row className="mb-4">
        <Col>
          <div className="bg-white p-4 rounded shadow-sm">
            <h2 className="mb-3 fw-bold">
              <i className="bi bi-star-fill me-2 text-warning"></i>
              My Favorites
            </h2>
            <p className="text-muted mb-0">
              Quick access to your saved stocks
            </p>
          </div>
        </Col>
      </Row>

      {!isAuthenticated ? (
        <Row>
          <Col>
            <Card className="shadow-sm border-0">
              <Card.Body className="text-center py-5">
                <i className="bi bi-lock display-1 text-muted"></i>
                <h4 className="mt-4 text-muted">Login Required</h4>
                <p className="text-muted mb-4">Please log in to view and manage your favorite stocks</p>
                <Button variant="primary" onClick={() => navigate('/signin')}>
                  <i className="bi bi-box-arrow-in-right me-2"></i>
                  Sign In
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      ) : (
        <>
          <Row className="mb-3">
            <Col>
              <Alert variant="info" className="d-flex align-items-center">
                <i className="bi bi-info-circle me-2"></i>
                <span>
                  You have <strong>{favoriteStocks.length}</strong> stock{favoriteStocks.length !== 1 ? 's' : ''} in your favorites. 
                  {favoriteStocks.length === 0 && ' Start adding stocks from the main listing page!'}
                </span>
              </Alert>
            </Col>
          </Row>

          {favoriteStocks.length > 0 ? (
            <Row>
              <Col>
                <Card className="shadow-sm border-0">
                  <Card.Body className="p-0">
                    <div className="table-responsive">
                      <Table hover className="mb-0 stocks-table">
                        <thead className="bg-light">
                          <tr>
                            <th className="border-0 py-3 ps-4">Name</th>
                            <th className="border-0 py-3 text-end">Price</th>
                            <th className="border-0 py-3 text-end">Change</th>
                            <th className="border-0 py-3 text-center">Country</th>
                            <th className="border-0 py-3 pe-4 text-center">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {favoriteStocks.map((stock) => (
                            <tr 
                              key={stock.symbol}
                              className="stock-row"
                            >
                              <td 
                                className="py-3 ps-4"
                                onClick={() => navigate(`/stock/${stock.symbol}`)}
                                style={{ cursor: 'pointer' }}
                              >
                                <div className="d-flex align-items-center">
                                  <div className="stock-icon me-3">
                                    <i className="bi bi-building text-primary"></i>
                                  </div>
                                  <div>
                                    <div className="fw-bold">{stock.symbol}</div>
                                    <small className="text-muted">{stock.name}</small>
                                  </div>
                                </div>
                              </td>
                              <td className="py-3 text-end">
                                <div className="fw-bold">
                                  {getCurrencySymbol(stock.currency)}{stock.price.toFixed(2)}
                                </div>
                                <Badge bg="secondary" className="mt-1">{stock.exchange}</Badge>
                              </td>
                              <td className="py-3 text-end">
                                <div className={stock.changePercent >= 0 ? 'text-success' : 'text-danger'}>
                                  <div className="fw-bold">
                                    {getCurrencySymbol(stock.currency)}{Math.abs(stock.change).toFixed(2)}
                                  </div>
                                  <div className="small">
                                    {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                                  </div>
                                </div>
                              </td>
                              <td className="py-3 text-center">
                                <small className="text-muted">
                                  <i className="bi bi-geo-alt me-1"></i>
                                  {stock.country}
                                </small>
                              </td>
                              <td className="py-3 pe-4 text-center">
                                <Button
                                  variant="outline-primary"
                                  size="sm"
                                  className="me-2"
                                  onClick={() => navigate(`/stock/${stock.symbol}`)}
                                >
                                  <i className="bi bi-eye me-1"></i>
                                  View
                                </Button>
                                <Button
                                  variant="warning"
                                  size="sm"
                                  onClick={() => toggleFavorite(stock.symbol)}
                                  title="Remove from favorites"
                                >
                                  <i className="bi bi-star-fill"></i>
                                </Button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </Table>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          ) : (
            <Row>
              <Col>
                <Card className="shadow-sm border-0">
                  <Card.Body className="text-center py-5">
                    <i className="bi bi-star display-1 text-muted"></i>
                    <h4 className="mt-4 text-muted">No favorites yet</h4>
                    <p className="text-muted mb-4">Start adding stocks to your favorites list to see them here</p>
                    <Button variant="primary" onClick={() => navigate('/')}>
                      <i className="bi bi-search me-2"></i>
                      Browse Stocks
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          )}
        </>
      )}
    </Container>
  );
};

export default Favorites;
