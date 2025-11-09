import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Form } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_BASE_URL } from '../config/api';

const Home = () => {
  const navigate = useNavigate();
  const [searchData, setSearchData] = useState({
    from: '',
    to: '',
    date: '',
  });
  const [routes, setRoutes] = useState({ from: [], to: [] });

  useEffect(() => {
    fetchRoutes();
  }, []);

  const fetchRoutes = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/buses/routes/list`);
      setRoutes(response.data);
    } catch (error) {
      console.error('Error fetching routes:', error);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const queryParams = new URLSearchParams({
      from: searchData.from,
      to: searchData.to,
      date: searchData.date,
    }).toString();
    navigate(`/buses?${queryParams}`);
  };

  return (
    <div>
      <div
        className="bg-primary text-white py-5"
        style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
      >
        <Container>
          <Row className="justify-content-center">
            <Col md={8}>
              <h1 className="text-center mb-4">Welcome to Book My Ticket</h1>
              <p className="text-center lead mb-4">
                Book your bus tickets online with ease and convenience
              </p>
              <Card className="mt-4">
                <Card.Body>
                  <Form onSubmit={handleSearch}>
                    <Row>
                      <Col md={4}>
                        <Form.Group className="mb-3">
                          <Form.Label>From</Form.Label>
                          <Form.Select
                            value={searchData.from}
                            onChange={(e) =>
                              setSearchData({ ...searchData, from: e.target.value })
                            }
                            required
                          >
                            <option value="">Select Origin</option>
                            {routes.from.map((route, idx) => (
                              <option key={idx} value={route}>
                                {route}
                              </option>
                            ))}
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <Col md={4}>
                        <Form.Group className="mb-3">
                          <Form.Label>To</Form.Label>
                          <Form.Select
                            value={searchData.to}
                            onChange={(e) =>
                              setSearchData({ ...searchData, to: e.target.value })
                            }
                            required
                          >
                            <option value="">Select Destination</option>
                            {routes.to.map((route, idx) => (
                              <option key={idx} value={route}>
                                {route}
                              </option>
                            ))}
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <Col md={4}>
                        <Form.Group className="mb-3">
                          <Form.Label>Date</Form.Label>
                          <Form.Control
                            type="date"
                            value={searchData.date}
                            onChange={(e) =>
                              setSearchData({ ...searchData, date: e.target.value })
                            }
                            min={new Date().toISOString().split('T')[0]}
                            required
                          />
                        </Form.Group>
                      </Col>
                    </Row>
                    <div className="text-center">
                      <Button type="submit" variant="primary" size="lg">
                        Search Buses
                      </Button>
                    </div>
                  </Form>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>

      <Container className="my-5">
        <Row>
          <Col md={4} className="mb-4">
            <Card className="h-100 text-center">
              <Card.Body>
                <Card.Title>Easy Booking</Card.Title>
                <Card.Text>
                  Search and book bus tickets in just a few clicks. No hassle, no waiting.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4} className="mb-4">
            <Card className="h-100 text-center">
              <Card.Body>
                <Card.Title>Secure Payment</Card.Title>
                <Card.Text>
                  Your transactions are safe and secure. We use encrypted payment processing.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4} className="mb-4">
            <Card className="h-100 text-center">
              <Card.Body>
                <Card.Title>Instant Confirmation</Card.Title>
                <Card.Text>
                  Get instant booking confirmation with your transaction ID via email.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Home;

