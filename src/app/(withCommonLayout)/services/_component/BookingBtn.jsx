"use client";

import { BookingContext } from "@/context/booking.context";
import { useContext } from "react";

const BookingBtn = ({ service }) => {
    const { bookings, addBooking, removeBooking } =
        useContext(BookingContext);

    const isAlreadyBook = bookings.find(
        (b) => b?._id === service?._id
    );

    const handleBooking = () => {
        if (isAlreadyBook) {
            removeBooking(service._id);
        } else {
            addBooking(service);
        }
    };

    return (
        <button
            onClick={handleBooking}
            className={`px-8 py-4 rounded-xl font-semibold shadow-lg transition text-white
        ${isAlreadyBook
                    ? "bg-red-600 hover:bg-red-700"
                    : "bg-emerald-600 hover:bg-emerald-700"
                }
      `}
        >
            {isAlreadyBook ? "Unbook Service" : "Book This Service"}
        </button>
    );
};

export default BookingBtn;
