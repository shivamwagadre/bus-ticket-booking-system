import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Form, Alert, Modal } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_BASE_URL } from '../config/api';

const SeatSelection = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [bus, setBus] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [showPayment, setShowPayment] = useState(false);
  const [passengerData, setPassengerData] = useState({
    passengerName: '',
    passengerEmail: '',
    passengerPhone: '',
  });
  const [paymentData, setPaymentData] = useState({
    number: '',
    name: '',
    expiry: '',
    cvc: '',
    focus: '',
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [booking, setBooking] = useState(false);

  useEffect(() => {
    fetchBusDetails();
  }, [id]);

  const fetchBusDetails = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/buses/${id}`);
      setBus(response.data);
    } catch (error) {
      console.error('Error fetching bus details:', error);
      setError('Failed to load bus details');
    } finally {
      setLoading(false);
    }
  };

  const handleSeatClick = (seatNumber, isBooked) => {
    if (isBooked) return;

    if (selectedSeats.includes(seatNumber)) {
      setSelectedSeats(selectedSeats.filter((seat) => seat !== seatNumber));
    } else {
      setSelectedSeats([...selectedSeats, seatNumber]);
    }
  };

  const handleProceedToPayment = (e) => {
    e.preventDefault();
    if (selectedSeats.length === 0) {
      setError('Please select at least one seat');
      return;
    }
    setError('');
    setShowPayment(true);
  };

  const handlePaymentChange = (e) => {
    const { name, value } = e.target;
    let processedValue = value;
    
    if (name === 'number') {
      // Format card number with spaces every 4 digits
      processedValue = value.replace(/\D/g, '');
      if (processedValue.length > 0) {
        processedValue = processedValue.match(/.{1,4}/g)?.join(' ') || processedValue;
        processedValue = processedValue.substring(0, 19); // Limit to 16 digits + 3 spaces
      }
    } else if (name === 'cvc') {
      processedValue = value.replace(/\D/g, '').substring(0, 3);
    } else if (name === 'expiry') {
      // Auto-format expiry date as MM/YY
      processedValue = value.replace(/\D/g, '');
      if (processedValue.length >= 2) {
        processedValue = processedValue.substring(0, 2) + '/' + processedValue.substring(2, 4);
      }
    }
    
    setPaymentData({
      ...paymentData,
      [name]: processedValue,
    });
  };

  const handlePaymentFocus = (e) => {
    setPaymentData({ ...paymentData, focus: e.target.name });
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    setBooking(true);
    setError('');

    try {
      const response = await axios.post(`${API_BASE_URL}/bookings`, {
        busId: id,
        seatNumbers: selectedSeats,
        ...passengerData,
      });

      setBooking(false);
      setShowPayment(false);
      navigate(`/booking/${response.data._id}/confirmation`);
    } catch (error) {
      setBooking(false);
      setError(error.response?.data?.message || 'Booking failed. Please try again.');
    }
  };

  const renderSeatLayout = () => {
    if (!bus) return null;

    const seats = bus.seats || [];
    const layout = [];
    const seatsPerRow = 4;

    for (let i = 0; i < seats.length; i += seatsPerRow) {
      const row = [];
      for (let j = 0; j < seatsPerRow; j++) {
        const seatIndex = i + j;
        if (seatIndex < seats.length) {
          const seat = seats[seatIndex];
          const isSelected = selectedSeats.includes(seat.seatNumber);
          const seatClass = seat.isBooked
            ? 'booked'
            : isSelected
            ? 'selected'
            : 'available';

          row.push(
            <div
              key={seat.seatNumber}
              className={`seat ${seatClass}`}
              onClick={() => handleSeatClick(seat.seatNumber, seat.isBooked)}
              title={seat.isBooked ? 'Already Booked' : isSelected ? 'Selected' : 'Available'}
            >
              {seat.seatNumber}
            </div>
          );
        }
      }
      // Add aisle after 2 seats (2 seats, aisle, 2 seats)
      if (row.length > 2) {
        row.splice(2, 0, <div key={`aisle-${i}`} className="seat aisle"></div>);
      }
      layout.push(
        <div key={i} className="seat-row">
          {row}
        </div>
      );
    }

    return layout;
  };

  if (loading) {
    return (
      <Container className="my-5">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </Container>
    );
  }

  if (!bus) {
    return (
      <Container className="my-5">
        <Alert variant="danger">Bus not found</Alert>
      </Container>
    );
  }

  const totalFare = bus.fare * selectedSeats.length;

  return (
    <Container className="my-5">
      <Card className="mb-4">
        <Card.Header>
          <h4>
            {bus.busName} - {bus.from} → {bus.to}
          </h4>
          <p className="mb-0">
            Date: {new Date(bus.departureDate).toLocaleDateString()} | Time: {bus.departureTime}
          </p>
        </Card.Header>
      </Card>

      <Row>
        <Col md={8}>
          <Card>
            <Card.Header>
              <h5>Select Your Seats</h5>
            </Card.Header>
            <Card.Body>
              <div className="seat-info mb-4">
                <div className="seat-legend">
                  <div className="legend-color" style={{ backgroundColor: '#28a745' }}></div>
                  <span>Available</span>
                </div>
                <div className="seat-legend">
                  <div className="legend-color" style={{ backgroundColor: '#007bff' }}></div>
                  <span>Selected</span>
                </div>
                <div className="seat-legend">
                  <div className="legend-color" style={{ backgroundColor: '#dc3545' }}></div>
                  <span>Booked</span>
                </div>
              </div>

              <div className="text-center mb-3">
                <div className="bus-front-indicator">
                  <span className="badge bg-secondary">🚌 Driver</span>
                </div>
              </div>

              <div className="seat-layout">{renderSeatLayout()}</div>

              {error && <Alert variant="danger" className="mt-3">{error}</Alert>}

              <div className="mt-4">
                <h5>Selected Seats: {selectedSeats.length}</h5>
                <h5>Total Fare: ₹{totalFare}</h5>
                <Button
                  variant="primary"
                  size="lg"
                  onClick={handleProceedToPayment}
                  disabled={selectedSeats.length === 0}
                >
                  Proceed to Payment
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card>
            <Card.Header>
              <h5>Journey Details</h5>
            </Card.Header>
            <Card.Body>
              <p><strong>Bus:</strong> {bus.busName}</p>
              <p><strong>Bus Number:</strong> {bus.busNumber}</p>
              <p><strong>Route:</strong> {bus.from} → {bus.to}</p>
              <p><strong>Date:</strong> {new Date(bus.departureDate).toLocaleDateString()}</p>
              <p><strong>Departure:</strong> {bus.departureTime}</p>
              <p><strong>Arrival:</strong> {bus.arrivalTime}</p>
              <p><strong>Fare per Seat:</strong> ₹{bus.fare}</p>
              <hr />
              <p><strong>Selected Seats:</strong> {selectedSeats.join(', ') || 'None'}</p>
              <h4><strong>Total: ₹{totalFare}</strong></h4>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Payment Modal */}
      <Modal show={showPayment} onHide={() => setShowPayment(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Payment & Passenger Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleBooking}>
            <Row>
              <Col md={6}>
                <h5>Passenger Details</h5>
                <Form.Group className="mb-3">
                  <Form.Label>Passenger Name</Form.Label>
                  <Form.Control
                    type="text"
                    value={passengerData.passengerName}
                    onChange={(e) =>
                      setPassengerData({ ...passengerData, passengerName: e.target.value })
                    }
                    required
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Passenger Email</Form.Label>
                  <Form.Control
                    type="email"
                    value={passengerData.passengerEmail}
                    onChange={(e) =>
                      setPassengerData({ ...passengerData, passengerEmail: e.target.value })
                    }
                    required
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Passenger Phone</Form.Label>
                  <Form.Control
                    type="tel"
                    value={passengerData.passengerPhone}
                    onChange={(e) =>
                      setPassengerData({ ...passengerData, passengerPhone: e.target.value })
                    }
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <h5>Payment Card Details</h5>
                <Card className="mb-3" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', minHeight: '200px' }}>
                  <Card.Body className="d-flex flex-column justify-content-between" style={{ minHeight: '200px' }}>
                    <div>
                      <div className="text-end mb-3">
                        <h4>💳</h4>
                      </div>
                      <div className="mb-3">
                        <h5 className="mb-0" style={{ letterSpacing: '2px', fontFamily: 'monospace' }}>
                          {paymentData.number || '•••• •••• •••• ••••'}
                        </h5>
                      </div>
                    </div>
                    <div className="d-flex justify-content-between align-items-end">
                      <div>
                        <small className="d-block" style={{ opacity: 0.8 }}>CARDHOLDER NAME</small>
                        <div style={{ fontFamily: 'monospace' }}>{paymentData.name || 'YOUR NAME'}</div>
                      </div>
                      <div className="text-end">
                        <small className="d-block" style={{ opacity: 0.8 }}>EXPIRES</small>
                        <div style={{ fontFamily: 'monospace' }}>{paymentData.expiry || 'MM/YY'}</div>
                      </div>
                    </div>
                  </Card.Body>
                </Card>
                <Form.Group className="mb-3 mt-3">
                  <Form.Label>Card Number</Form.Label>
                  <Form.Control
                    type="text"
                    name="number"
                    value={paymentData.number}
                    onChange={handlePaymentChange}
                    onFocus={handlePaymentFocus}
                    placeholder="1234 5678 9012 3456"
                    maxLength="19"
                    required
                  />
                  <Form.Text className="text-muted">
                    Enter 16-digit card number (spaces added automatically)
                  </Form.Text>
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Card Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    value={paymentData.name}
                    onChange={handlePaymentChange}
                    onFocus={handlePaymentFocus}
                    placeholder="John Doe"
                    required
                  />
                </Form.Group>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Expiry (MM/YY)</Form.Label>
                      <Form.Control
                        type="text"
                        name="expiry"
                        value={paymentData.expiry}
                        onChange={handlePaymentChange}
                        onFocus={handlePaymentFocus}
                        placeholder="MM/YY"
                        maxLength="5"
                        pattern="[0-9]{2}/[0-9]{2}"
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>CVC</Form.Label>
                      <Form.Control
                        type="text"
                        name="cvc"
                        value={paymentData.cvc}
                        onChange={handlePaymentChange}
                        onFocus={handlePaymentFocus}
                        placeholder="123"
                        maxLength="3"
                        required
                      />
                      <Form.Text className="text-muted">
                        3-digit security code
                      </Form.Text>
                    </Form.Group>
                  </Col>
                </Row>
              </Col>
            </Row>
            {error && <Alert variant="danger">{error}</Alert>}
            <div className="text-center mt-3">
              <h5>Total Amount: ₹{totalFare}</h5>
              <Button
                type="submit"
                variant="success"
                size="lg"
                disabled={booking}
              >
                {booking ? 'Processing...' : 'Confirm Booking'}
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default SeatSelection;

