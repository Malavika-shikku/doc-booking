import React from "react";
import { TextField, Button } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";

const ContactUs = () => {
  return (
    <div className="container py-5">
      <div className="row align-items-center">
        {/* Contact Form */}
        <div className="col-md-6">
          <h2 className="mb-4">Contact Us</h2>
          <form>
            <TextField
              label="Full Name"
              variant="outlined"
              fullWidth
              className="mb-3"
            />
            <TextField
              label="Email Address"
              type="email"
              variant="outlined"
              fullWidth
              className="mb-3"
            />
            <TextField
              label="Mobile Number"
              type="tel"
              variant="outlined"
              fullWidth
              className="mb-3"
            />
            <TextField
              label="Message"
              multiline
              rows={4}
              variant="outlined"
              fullWidth
              className="mb-3"
            />
            <Button
              variant="contained"
              endIcon={<SendIcon />}
              color="primary"
            >
              Send Message
            </Button>
          </form>
        </div>

       
        </div>
      </div>
   
  );
};

export default ContactUs;
