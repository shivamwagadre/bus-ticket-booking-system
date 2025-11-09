import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Form, Alert, Spinner } from 'react-bootstrap';
import { useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { FaBus, FaClock, FaMapMarkerAlt, FaRupeeSign } from 'react-icons/fa';
import { API_BASE_URL } from '../config/api';

const BusList = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [buses, setBuses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchData, setSearchData] = useState({
    from: searchParams.get('from') || '',
    to: searchParams.get('to') || '',
    date: searchParams.get('date') || '',
  });
  const [routes, setRoutes] = useState({ from: [], to: [] });

  useEffect(() => {
    fetchRoutes();
    if (searchData.from && searchData.to && searchData.date) {
      fetchBuses();
    } else {
      setLoading(false);
    }
  }, []);

  const fetchRoutes = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/buses/routes/list`);
      setRoutes(response.data);
    } catch (error) {
      console.error('Error fetching routes:', error);
    }
  };

  const fetchBuses = async () => {
    setLoading(true);
    try {
      const params = {};
      if (searchData.from) params.from = searchData.from;
      if (searchData.to) params.to = searchData.to;
      if (searchData.date) params.date = searchData.date;

      console.log('Searching with params:', params);
      const response = await axios.get(`${API_BASE_URL}/buses`, { params });
      console.log('API Response:', response.data);
      setBuses(response.data);
    } catch (error) {
      console.error('Error fetching buses:', error);
      console.error('Error details:', error.response?.data || error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchBuses();
  };

  const formatTime = (time) => {
    return time || 'N/A';
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <Container className="my-5">
      <Card className="mb-4">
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

      {loading ? (
        <div className="text-center">
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Loading...</span>
          </Spinner>
        </div>
      ) : buses.length === 0 ? (
        <Alert variant="info">No buses found for the selected route and date.</Alert>
      ) : (
        <Row>
          {buses.map((bus) => (
            <Col md={6} key={bus._id} className="mb-4">
              <Card>
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <div>
                      <h5>
                        <FaBus className="me-2" />
                        {bus.busName}
                      </h5>
                      <p className="text-muted mb-0">Bus No: {bus.busNumber}</p>
                    </div>
                    <div className="text-end">
                      <h4 className="text-primary mb-0">
                        <FaRupeeSign /> {bus.fare}
                      </h4>
                      <small className="text-muted">per seat</small>
                    </div>
                  </div>

                  <div className="mb-3">
                    <p className="mb-2">
                      <FaMapMarkerAlt className="me-2 text-success" />
                      <strong>{bus.from}</strong> → <strong>{bus.to}</strong>
                    </p>
                    <p className="mb-2">
                      <FaClock className="me-2 text-info" />
                      Departure: {formatTime(bus.departureTime)} | Arrival: {formatTime(bus.arrivalTime)}
                    </p>
                    <p className="mb-2">
                      Date: {formatDate(bus.departureDate)}
                    </p>
                    <p className="mb-0">
                      <strong>Available Seats:</strong> {bus.availableSeats} / {bus.totalSeats}
                    </p>
                  </div>

                  <Button
                    variant="primary"
                    className="w-100"
                    onClick={() => navigate(`/bus/${bus._id}/seats`)}
                    disabled={bus.availableSeats === 0}
                  >
                    {bus.availableSeats === 0 ? 'Sold Out' : 'Select Seats'}
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
};

export default BusList;

