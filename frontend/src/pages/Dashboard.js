import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import CarModal from '../components/CarModal';

const CATEGORIES = ['All', 'Muscle Cars', 'Sports Cars', 'Trucks', 'Race Cars', 'Fantasy', 'Classic', 'Movie/TV Cars', 'Other'];
const CONDITIONS = ['All', 'Mint', 'Near Mint', 'Good', 'Fair', 'Poor'];

const Dashboard = () => {
  const { user } = useAuth();
  const [cars, setCars] = useState([]);
  const [stats, setStats] = useState({ total: 0, favorites: 0, forSale: 0 });
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editCar, setEditCar] = useState(null);
  const [filters, setFilters] = useState({ search: '', category: 'All', condition: 'All', sortBy: 'newest', isFavorite: false });

  const fetchCars = useCallback(async () => {
    try {
      const params = {};
      if (filters.search) params.search = filters.search;
      if (filters.category !== 'All') params.category = filters.category;
      if (filters.condition !== 'All') params.condition = filters.condition;
      if (filters.sortBy !== 'newest') params.sortBy = filters.sortBy;
      if (filters.isFavorite) params.isFavorite = true;

      const { data } = await axios.get('/api/cars', { params });
      setCars(data.cars);
      setStats(data.stats);
    } catch {
      toast.error('Failed to load collection');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchCars();
  }, [fetchCars]);

  const handleSave = async (formData, id) => {
    try {
      if (id) {
        await axios.put(`/api/cars/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
        toast.success('Car updated! 🔧');
      } else {
        await axios.post('/api/cars', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
        toast.success('Added to collection! 🚗');
      }
      setShowModal(false);
      setEditCar(null);
      fetchCars();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save car');
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Remove "${name}" from collection?`)) return;
    try {
      await axios.delete(`/api/cars/${id}`);
      toast.success('Car removed');
      fetchCars();
    } catch {
      toast.error('Failed to delete car');
    }
  };

  const handleToggleFav = async (id) => {
    try {
      const { data } = await axios.patch(`/api/cars/${id}/favorite`);
      toast.success(data.message);
      fetchCars();
    } catch {
      toast.error('Failed to update favorite');
    }
  };

  const handleEdit = (car) => {
    setEditCar(car);
    setShowModal(true);
  };

  const handleAddNew = () => {
    setEditCar(null);
    setShowModal(true);
  };

  if (loading) return (
    <div className="loading-screen">
      <div style={{ textAlign: 'center' }}>
        <div className="spinner" style={{ margin: '0 auto 16px' }}></div>
        <div style={{ fontFamily: 'Bebas Neue', fontSize: '1.2rem', letterSpacing: '3px', color: '#666' }}>
          LOADING GARAGE...
        </div>
      </div>
    </div>
  );

  return (
    <div className="dashboard">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">MY <span>COLLECTION</span></h1>
          <p style={{ color: '#888', fontFamily: 'Barlow Condensed', letterSpacing: '1px', marginTop: '4px' }}>
            Welcome back, {user?.username?.toUpperCase()}
          </p>
        </div>
        <button className="btn-primary" onClick={handleAddNew}>
          + ADD CAR
        </button>
      </div>

      {/* Racing stripe */}
      <div className="stripe-accent"></div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">{stats.total}</div>
          <div className="stat-label">Total Cars</div>
        </div>
        <div className="stat-card" style={{ borderLeftColor: '#FFD700' }}>
          <div className="stat-number" style={{ color: '#E8001D' }}>{stats.favorites}</div>
          <div className="stat-label">⭐ Favorites</div>
        </div>
        <div className="stat-card" style={{ borderLeftColor: '#00C851' }}>
          <div className="stat-number" style={{ color: '#00C851' }}>{stats.forSale}</div>
          <div className="stat-label">🏷 For Sale</div>
        </div>
      </div>

      {/* Filters */}
      <div className="filters-bar">
        <input
          className="search-input"
          placeholder="🔍 Search by name, series, color..."
          value={filters.search}
          onChange={(e) => setFilters(p => ({ ...p, search: e.target.value }))}
        />
        <select className="filter-select" value={filters.category} onChange={(e) => setFilters(p => ({ ...p, category: e.target.value }))}>
          {CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </select>
        <select className="filter-select" value={filters.condition} onChange={(e) => setFilters(p => ({ ...p, condition: e.target.value }))}>
          {CONDITIONS.map(c => <option key={c}>{c}</option>)}
        </select>
        <select className="filter-select" value={filters.sortBy} onChange={(e) => setFilters(p => ({ ...p, sortBy: e.target.value }))}>
          <option value="newest">Newest</option>
          <option value="name">Name A-Z</option>
          <option value="year">Year</option>
          <option value="price">Price</option>
        </select>
        <button
          className={filters.isFavorite ? 'btn-primary' : 'btn-secondary'}
          style={{ padding: '10px 20px', fontSize: '0.85rem' }}
          onClick={() => setFilters(p => ({ ...p, isFavorite: !p.isFavorite }))}
        >
          ⭐ Favorites
        </button>
      </div>

      {/* Cars Grid */}
      <div className="cars-grid">
        {cars.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🏎</div>
            <h3 className="empty-title">GARAGE IS EMPTY</h3>
            <p className="empty-text">
              {filters.search || filters.category !== 'All' || filters.condition !== 'All' || filters.isFavorite
                ? 'No cars match your filters. Try adjusting your search.'
                : 'Start building your Hot Wheels collection!'}
            </p>
            {!filters.search && filters.category === 'All' && (
              <button className="btn-primary" onClick={handleAddNew}>+ ADD FIRST CAR</button>
            )}
          </div>
        ) : (
          cars.map(car => (
            <div key={car._id} className="car-card">
              <div className="car-image-wrap">
                {car.image ? (
                  <img src={`http://localhost:5000/uploads/${car.image}`} alt={car.name} />
                ) : (
                  <div className="car-no-img">🚗</div>
                )}
                {car.category && <div className="car-badge">{car.category}</div>}
                <button className={`fav-btn ${car.isFavorite ? 'active' : ''}`} onClick={(e) => { e.stopPropagation(); handleToggleFav(car._id); }}>
                  {car.isFavorite ? '⭐' : '☆'}
                </button>
              </div>

              <div className="car-body">
                <div className="car-name">{car.name}</div>
                <div className="car-series">{car.series} · {car.year}</div>

                <div className="car-meta">
                  <span className="car-tag">
                    <span className="color-dot" style={{ backgroundColor: car.color }}></span>
                    {car.color}
                  </span>
                  <span className="car-tag">{car.condition}</span>
                  {car.isForSale && <span className="for-sale-tag">For Sale</span>}
                </div>

                <div className="car-footer">
                  <div className="car-price">
                    {car.price > 0 ? `₹${car.price.toLocaleString()}` : 'N/A'}
                  </div>
                  <div className="car-actions">
                    <button className="icon-btn" onClick={() => handleEdit(car)} title="Edit">✏ Edit</button>
                    <button className="icon-btn delete" onClick={() => handleDelete(car._id, car.name)} title="Delete">🗑</button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Results count */}
      {cars.length > 0 && (
        <div style={{ textAlign: 'center', marginTop: '40px', color: '#666', fontFamily: 'Barlow Condensed', letterSpacing: '1px', fontSize: '0.9rem' }}>
          SHOWING {cars.length} {cars.length === 1 ? 'CAR' : 'CARS'}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <CarModal
          car={editCar}
          onClose={() => { setShowModal(false); setEditCar(null); }}
          onSave={handleSave}
        />
      )}
    </div>
  );
};

export default Dashboard;
