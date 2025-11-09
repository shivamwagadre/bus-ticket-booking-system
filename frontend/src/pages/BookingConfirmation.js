import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Alert, Spinner } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaCheckCircle, FaBus, FaCalendarAlt, FaClock, FaMapMarkerAlt, FaRupeeSign } from 'react-icons/fa';
import { API_BASE_URL } from '../config/api';

const BookingConfirmation = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchBookingDetails();
  }, [id]);

  const fetchBookingDetails = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/bookings/${id}`);
      setBooking(response.data);
    } catch (error) {
      console.error('Error fetching booking details:', error);
      setError('Failed to load booking details');
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <Container className="my-5">
        <div className="text-center">
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Loading...</span>
          </Spinner>
        </div>
      </Container>
    );
  }

  if (error || !booking) {
    return (
      <Container className="my-5">
        <Alert variant="danger">
          {error || 'Booking not found'}
        </Alert>
        <Button onClick={() => navigate('/profile')}>Go to Profile</Button>
      </Container>
    );
  }

  return (
    <Container className="my-5">
      <Row className="justify-content-center">
        <Col md={10}>
          <Card className="mb-4">
            <Card.Body className="text-center py-5">
              <FaCheckCircle size={80} className="text-success mb-3" />
              <h2 className="text-success mb-3">Booking Confirmed!</h2>
              <p className="lead">Your ticket has been successfully booked</p>
              <p className="text-muted">Transaction ID: <strong>{booking.transactionId}</strong></p>
            </Card.Body>
          </Card>

          <Card className="mb-4">
            <Card.Header className="bg-primary text-white">
              <h4 className="mb-0">Ticket Details</h4>
            </Card.Header>
            <Card.Body>
              <Row>
                <Col md={6}>
                  <h5 className="mb-4">Journey Information</h5>
                  <p className="mb-3">
                    <FaBus className="me-2 text-primary" />
                    <strong>Bus:</strong> {booking.busId?.busName}
                  </p>
                  <p className="mb-3">
                    <strong>Bus Number:</strong> {booking.busId?.busNumber}
                  </p>
                  <p className="mb-3">
                    <FaMapMarkerAlt className="me-2 text-success" />
                    <strong>Route:</strong> {booking.busId?.from} → {booking.busId?.to}
                  </p>
                  <p className="mb-3">
                    <FaCalendarAlt className="me-2 text-info" />
                    <strong>Date:</strong> {new Date(booking.busId?.departureDate).toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                  <p className="mb-3">
                    <FaClock className="me-2 text-warning" />
                    <strong>Departure Time:</strong> {booking.busId?.departureTime}
                  </p>
                  <p className="mb-3">
                    <FaClock className="me-2 text-warning" />
                    <strong>Arrival Time:</strong> {booking.busId?.arrivalTime}
                  </p>
                </Col>
                <Col md={6}>
                  <h5 className="mb-4">Passenger Information</h5>
                  <p className="mb-3">
                    <strong>Name:</strong> {booking.passengerName}
                  </p>
                  <p className="mb-3">
                    <strong>Email:</strong> {booking.passengerEmail}
                  </p>
                  <p className="mb-3">
                    <strong>Phone:</strong> {booking.passengerPhone}
                  </p>
                  <hr />
                  <h5 className="mb-4">Seat Information</h5>
                  <p className="mb-3">
                    <strong>Seats:</strong> {booking.seatNumbers.join(', ')}
                  </p>
                  <p className="mb-3">
                    <strong>Number of Seats:</strong> {booking.seatNumbers.length}
                  </p>
                  <hr />
                  <h5 className="mb-3">Fare Details</h5>
                  <p className="mb-2">
                    <strong>Fare per Seat:</strong> <FaRupeeSign /> {booking.busId?.fare}
                  </p>
                  <p className="mb-2">
                    <strong>Number of Seats:</strong> {booking.seatNumbers.length}
                  </p>
                  <hr />
                  <h4 className="text-primary">
                    <strong>Total Fare: <FaRupeeSign /> {booking.totalFare}</strong>
                  </h4>
                </Col>
              </Row>
            </Card.Body>
          </Card>

          <Card className="mb-4">
            <Card.Header>
              <h5 className="mb-0">Booking Summary</h5>
            </Card.Header>
            <Card.Body>
              <Row>
                <Col md={4}>
                  <p><strong>Transaction ID:</strong></p>
                  <p className="text-muted">{booking.transactionId}</p>
                </Col>
                <Col md={4}>
                  <p><strong>Booking Date:</strong></p>
                  <p className="text-muted">
                    {new Date(booking.bookingDate).toLocaleString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </Col>
                <Col md={4}>
                  <p><strong>Status:</strong></p>
                  <span className={`badge bg-${booking.status === 'confirmed' ? 'success' : 'danger'}`}>
                    {booking.status.toUpperCase()}
                  </span>
                </Col>
              </Row>
            </Card.Body>
          </Card>

          <div className="text-center mb-4">
            <Button variant="primary" size="lg" className="me-2" onClick={handlePrint}>
              Print Ticket
            </Button>
            <Button variant="outline-primary" size="lg" onClick={() => navigate('/profile')}>
              View All Bookings
            </Button>
            <Button variant="outline-success" size="lg" className="ms-2" onClick={() => navigate('/')}>
              Book Another Ticket
            </Button>
          </div>

          <Card className="bg-light">
            <Card.Body>
              <h6>Important Instructions:</h6>
              <ul className="mb-0">
                <li>Please arrive at the bus station at least 30 minutes before departure time.</li>
                <li>Carry a valid ID proof for verification.</li>
                <li>Show this ticket (or transaction ID) at the boarding point.</li>
                <li>In case of any queries, contact customer support with your transaction ID.</li>
              </ul>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default BookingConfirmation;

