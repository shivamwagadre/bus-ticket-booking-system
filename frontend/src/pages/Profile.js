import React, { useState, useEffect, useContext } from 'react';
import { Container, Row, Col, Card, Table, Alert, Spinner } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import { API_BASE_URL } from '../config/api';

const Profile = () => {
  const navigate = useNavigate();
  const { user: authUser } = useContext(AuthContext);
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/users/profile`);
      setUser(response.data);
      fetchBookings();
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchBookings = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/bookings`);
      setBookings(response.data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    }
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

  return (
    <Container className="my-5">
      <Row>
        <Col md={12}>
          <Card className="mb-4">
            <Card.Header>
              <h3>Profile Information</h3>
            </Card.Header>
            <Card.Body>
              <Row>
                <Col md={6}>
                  <p><strong>Name:</strong> {user?.name}</p>
                  <p><strong>Email:</strong> {user?.email}</p>
                  <p><strong>Phone:</strong> {user?.phone}</p>
                  <p><strong>Member Since:</strong> {new Date(user?.createdAt).toLocaleDateString()}</p>
                </Col>
                <Col md={6}>
                  <p><strong>Total Bookings:</strong> {bookings.length}</p>
                </Col>
              </Row>
            </Card.Body>
          </Card>

          <Card>
            <Card.Header>
              <h3>My Bookings</h3>
            </Card.Header>
            <Card.Body>
              {bookings.length === 0 ? (
                <Alert variant="info">No bookings found. Start booking your first ticket!</Alert>
              ) : (
                <Table responsive striped hover>
                  <thead>
                    <tr>
                      <th>Transaction ID</th>
                      <th>Bus</th>
                      <th>Route</th>
                      <th>Date</th>
                      <th>Seats</th>
                      <th>Fare</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map((booking) => (
                      <tr key={booking._id}>
                        <td>{booking.transactionId}</td>
                        <td>
                          {booking.busId?.busName} ({booking.busId?.busNumber})
                        </td>
                        <td>
                          {booking.busId?.from} → {booking.busId?.to}
                        </td>
                        <td>
                          {new Date(booking.busId?.departureDate).toLocaleDateString()}
                        </td>
                        <td>{booking.seatNumbers.join(', ')}</td>
                        <td>₹{booking.totalFare}</td>
                        <td>
                          <span className={`badge bg-${booking.status === 'confirmed' ? 'success' : 'danger'}`}>
                            {booking.status}
                          </span>
                        </td>
                        <td>
                          <button
                            className="btn btn-sm btn-primary"
                            onClick={() => navigate(`/booking/${booking._id}/confirmation`)}
                          >
                            View Ticket
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Profile;

