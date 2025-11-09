import React from 'react';
import { Container } from 'react-bootstrap';

const Footer = () => {
  return (
    <footer className="footer mt-auto">
      <Container>
        <div className="text-center">
          <p className="mb-0">
            &copy; 2024 Book My Ticket. All rights reserved.
          </p>
          <p className="mb-0 mt-2">
            Built with MERN Stack - MongoDB, Express.js, React.js, Node.js
          </p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;

