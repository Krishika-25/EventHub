
const Booking = require('../models/Booking');
const Event = require('../models/Event');
const OTP = require('../models/OTP');
const { sendOTPEmail } = require('../utils/email');

const generateOTP = () =>
    Math.floor(100000 + Math.random() * 900000).toString();

// 1. Send booking OTP
exports.sendBookingOTP = async (req, res) => {
    try {
        const otp = generateOTP();

        await OTP.findOneAndDelete({
            email: req.user.email,
            action: 'event_booking'
        });

        await OTP.create({
            email: req.user.email,
            otp,
            action: 'event_booking'
        });

        await sendOTPEmail(
            req.user.email,
            otp,
            'event_booking'
        );

        res.json({ message: 'OTP sent successfully' });

    } catch (error) {
        res.status(500).json({
            message: 'Error sending OTP',
            error: error.message
        });
    }
};

// 2. Create booking after OTP verification
exports.bookEvent = async (req, res) => {
    try {
        const { eventId, otp, seats = 1 } = req.body;

        const validOTP = await OTP.findOne({
            email: req.user.email,
            otp,
            action: 'event_booking'
        });

        if (!validOTP) {
            return res.status(400).json({
                message: 'Invalid or expired OTP'
            });
        }

        if (!Number.isInteger(seats) || seats < 1) {
            return res.status(400).json({
                message: 'Invalid seat quantity'
            });
        }

        const event = await Event.findById(eventId);

        if (!event) {
            return res.status(404).json({
                message: 'Event not found'
            });
        }

        if (event.availableSeats < seats) {
            return res.status(400).json({
                message: 'Not enough seats available'
            });
        }

        const existingBooking = await Booking.findOne({
            user: req.user._id,
            event: eventId,
            status: { $ne: 'cancelled' }
        });

        if (existingBooking) {
            return res.status(400).json({
                message: 'Already booked or pending'
            });
        }

        const booking = await Booking.create({
            user: req.user._id,
            event: eventId,
            seats,
            totalAmount: event.ticketPrice * seats,
            status: 'pending'
        });

        await OTP.deleteOne({ _id: validOTP._id });

        res.status(201).json({
            message: 'Booking request submitted',
            booking
        });

    } catch (error) {
        res.status(500).json({
            message: 'Server Error',
            error: error.message
        });
    }
};

// 3. Admin confirms booking
exports.confirmBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({
                message: 'Booking not found'
            });
        }

        if (booking.status === 'confirmed') {
            return res.status(400).json({
                message: 'Booking already confirmed'
            });
        }

        if (booking.status === 'cancelled') {
            return res.status(400).json({
                message: 'Cannot confirm a cancelled booking'
            });
        }

        const event = await Event.findById(booking.event);

        if (!event || event.availableSeats < booking.seats) {
            return res.status(400).json({
                message: 'Not enough seats available'
            });
        }

        event.availableSeats -= booking.seats;
        await event.save();

        booking.status = 'confirmed';
        await booking.save();

        res.json({
            message: 'Booking confirmed successfully',
            booking
        });

    } catch (error) {
        res.status(500).json({
            message: 'Server Error',
            error: error.message
        });
    }
};

// 4. Get bookings
exports.getMyBookings = async (req, res) => {
    try {
        const bookings = req.user.role === 'admin'
            ? await Booking.find()
                .populate('event')
                .populate('user', 'name email')
                .sort({ createdAt: -1 })
            : await Booking.find({ user: req.user._id })
                .populate('event')
                .sort({ createdAt: -1 });

        res.json(bookings);

    } catch (error) {
        res.status(500).json({
            message: 'Server Error',
            error: error.message
        });
    }
};

// 5. Cancel booking
exports.cancelBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({
                message: 'Booking not found'
            });
        }

        if (
            booking.user.toString() !== req.user._id.toString() &&
            req.user.role !== 'admin'
        ) {
            return res.status(403).json({
                message: 'Not authorized'
            });
        }

        if (booking.status === 'cancelled') {
            return res.status(400).json({
                message: 'Booking already cancelled'
            });
        }

        const wasConfirmed = booking.status === 'confirmed';

        if (wasConfirmed) {
            const event = await Event.findById(booking.event);

            if (event) {
                event.availableSeats += booking.seats;
                await event.save();
            }
        }

        booking.status = 'cancelled';
        await booking.save();

        res.json({
            message: 'Booking cancelled successfully'
        });

    } catch (error) {
        res.status(500).json({
            message: 'Server Error',
            error: error.message
        });
    }
};
