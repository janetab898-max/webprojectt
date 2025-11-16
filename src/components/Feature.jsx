import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '../App.css';

const properties = {
  sale: [
    { id: 1, title: 'Modern Apartment', beds: 2, baths: 3, size: 450, price: '$230,000', img: '/real6.jpg' },
    { id: 2, title: 'Luxury Villa', beds: 4, baths: 5, size: 1200, price: '$850,000', img: '/real2.jpg' },
    { id: 3, title: 'Cozy House', beds: 3, baths: 2, size: 800, price: '$450,000', img: '/real3.jpg' },
    { id: 4, title: 'Penthouse Suite', beds: 3, baths: 3, size: 950, price: '$650,000', img: '/real4.jpg' },
    { id: 5, title: 'Country Home', beds: 5, baths: 4, size: 1400, price: '$780,000', img: '/real5.jpg' },
    { id: 6, title: 'Studio Apartment', beds: 1, baths: 1, size: 300, price: '$120,000', img: '/real6.jpg' },
    { id: 13, title: 'Lakeview Villa', beds: 4, baths: 3, size: 1100, price: '$900,000', img: '/real14.jpg' }, 
  ],
  rent: [
    { id: 7, title: 'Downtown Apartment', beds: 2, baths: 2, size: 500, price: '$1,200/mo', img: '/real7.jpg' },
    { id: 8, title: 'Suburban House', beds: 3, baths: 2, size: 850, price: '$1,800/mo', img: '/real8.jpg' },
    { id: 9, title: 'Luxury Condo', beds: 2, baths: 2, size: 700, price: '$2,500/mo', img: '/real9.jpg' },
    { id: 10, title: 'Studio Loft', beds: 1, baths: 1, size: 350, price: '$950/mo', img: '/real10.jpg' },
    { id: 11, title: 'Beach House', beds: 3, baths: 3, size: 1000, price: '$3,000/mo', img: '/real11.jpg' },
    { id: 12, title: 'Townhouse', beds: 2, baths: 2, size: 600, price: '$1,500/mo', img: '/real12.jpg' },
    { id: 14, title: 'Penthouse Loft', beds: 2, baths: 2, size: 600, price: '$2,000/mo', img: '/real3.jpg' }, 
  ],
};

const Feature = () => {
  const [activeTab, setActiveTab] = useState('all');

  const getFilteredProperties = () => {
    if (activeTab === 'sale') return properties.sale;
    if (activeTab === 'rent') return properties.rent;
    return [...properties.sale, ...properties.rent]; 
  };

  const getBadge = (id) =>
    properties.sale.some(p => p.id === id) ? 'For Sale' : 'For Rent';

  const chunkProperties = (arr, size) => {
    const chunks = [];
    for (let i = 0; i < arr.length; i += size) {
      chunks.push(arr.slice(i, i + size));
    }
    return chunks;
  };

  const slides = chunkProperties(getFilteredProperties(), 6); 

  return (
    <div className="container my-5">
     
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="properties-title">Our Properties</h1>
        <div className="nav nav-pills">
          {['all', 'sale', 'rent'].map(tab => (
            <button
              key={tab}
              className={`nav-link ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab === 'all' ? 'All' : tab === 'sale' ? 'For Sale' : 'For Rent'}
            </button>
          ))}
        </div>
      </div>

      
      <div id="propertyCarousel" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner">
          {slides.map((group, index) => (
            <div className={`carousel-item ${index === 0 ? 'active' : ''}`} key={index}>
              <div className="row">
                {group.map((prop) => (
                  <div className="col-md-4 mb-4" key={prop.id}>
                    <div className="card text-white h-100" style={{ backgroundColor: '#4d463f' }}>
                      <img src={prop.img} className="card-img-top" alt={prop.title} />
                      <div className="card-body d-flex flex-column">
                        <div className="d-flex justify-content-between align-items-center mb-2">
                          <h5 className="card-title">{prop.title}</h5>
                          <span className="badge bg-light text-dark">{getBadge(prop.id)}</span>
                        </div>
                      
                        <p className="card-text">
  <i className="fas fa-bed"></i> {prop.beds} beds &nbsp;
  <i className="fas fa-bath"></i> {prop.baths} baths &nbsp;
  <i className="fas fa-ruler-combined"></i> {prop.size} sq ft
</p>

                        
                        <h6 className="mt-auto">{prop.price}</h6>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        
        {slides.length > 1 && (
          <>
            <button className="carousel-control-prev" type="button" data-bs-target="#propertyCarousel" data-bs-slide="prev">
              <span className="carousel-control-prev-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#propertyCarousel" data-bs-slide="next">
              <span className="carousel-control-next-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Next</span>
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default Feature;
