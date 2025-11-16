import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";


const roomsData = [
  {
    title: "Master Bedroom",
    description:
      "A spacious and elegantly designed master bedroom featuring warm ambient lighting, large windows for natural daylight, and premium wooden flooring. The room includes a king-size bed, generous wardrobe space, and a calm, relaxing color palette that creates the perfect environment for rest and privacy. Ideal for unwinding after a long day.",
    image: "/master.jpg",
    order: "normal",
  },
  {
    title: "Modern Kitchen",
    description:
      "A modern, fully equipped kitchen with high-end cabinetry, soft-close drawers, and durable granite countertops. The open-concept layout allows easy movement, while built-in appliances make cooking effortless. Perfect for both everyday meals and hosting guests, combining style with maximum functionality.",
    image: "/kitchen.jpg",
    order: "reverse",
  },
  {
    title: "Living Room",
    description:
      "A bright and inviting living room designed for comfort and connection. Featuring luxurious sofas, a spacious layout, and large windows that enhance natural lighting. Whether you're relaxing, entertaining guests, or enjoying movie time with family, this living space blends elegance with practicality.",
    image: "/livingroom.jpg",
    order: "normal",
  },
  {
    title: "Luxury Bathroom",
    description:
      "A sophisticated, spa-inspired bathroom equipped with premium fixtures, a spacious glass shower, and modern ceramic finishes. Designed with comfort in mind, it provides a peaceful retreat with soft lighting and clean, minimalistic styling that elevates your everyday routine.",
    image: "/bathroom.jpg",
    order: "reverse",
  },
  {
    title: "Balcony View",
    description:
      "A beautifully designed outdoor balcony offering panoramic views and fresh natural breezes. Ideal for morning coffee, reading sessions, or simply relaxing after a long day. This cozy space connects the home to the outdoors and brings in extra light and ventilation.",
    image: "/balcony.jpg",
    order: "normal",
  },
  {
    title: "Swimming Pool",
    description:
      "A stunning private swimming pool surrounded by clean finishing and a serene environment. Perfect for relaxation, exercise, or hosting gatherings. The pool area offers a refreshing escape from daily life while enhancing the luxury feel of the property.",
    image: "/pool.jpg",
    order: "reverse",
  },
];

const Rooms = () => {
  return (
    <section className="rooms-section py-5">
      <div className="container">
        {/* TITLE */}
        <h1 className="mb-5 fw-bold text-center rooms-title">Property Interior Highlights</h1>

        {roomsData.map((room, index) => (
          <div
            className={`row featurette mb-4 align-items-center ${
              room.order === "reverse" ? "flex-md-row-reverse" : ""
            }`}
            key={index}
          >
            <div className="col-md-7">
              <h2 className="featurette-heading fw-normal lh-1">{room.title}</h2>
              <p className="lead">{room.description}</p>
            </div>
            <div className="col-md-5 d-flex justify-content-center">
              <img
                src={room.image}
                className="img-fluid rounded room-image"
                alt={room.title}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Rooms;
