import React, { useState, useEffect } from 'react';

const CATEGORIES = ['Muscle Cars', 'Sports Cars', 'Trucks', 'Race Cars', 'Fantasy', 'Classic', 'Movie/TV Cars', 'Other'];
const CONDITIONS = ['Mint', 'Near Mint', 'Good', 'Fair', 'Poor'];

const CarModal = ({ car, onClose, onSave }) => {
  const [form, setForm] = useState({
    name: '', series: '', year: new Date().getFullYear(), color: '#E8001D',
    category: 'Other', condition: 'Mint', price: '', isForSale: false,
    isFavorite: false, description: '', manufacturer: 'Hot Wheels',
    tampo: '', castingNumber: ''
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (car) {
      setForm({
        name: car.name || '', series: car.series || '',
        year: car.year || new Date().getFullYear(), color: car.color || '#E8001D',
        category: car.category || 'Other', condition: car.condition || 'Mint',
        price: car.price || '', isForSale: car.isForSale || false,
        isFavorite: car.isFavorite || false, description: car.description || '',
        manufacturer: car.manufacturer || 'Hot Wheels',
        tampo: car.tampo || '', castingNumber: car.castingNumber || ''
      });
      if (car.image) setImagePreview(`http://localhost:5000/uploads/${car.image}`);
    }
  }, [car]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData();
    Object.entries(form).forEach(([k, v]) => formData.append(k, v));
    if (imageFile) formData.append('image', imageFile);
    await onSave(formData, car?._id);
    setLoading(false);
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">{car ? 'EDIT' : 'ADD'} <span>CAR</span></h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Car Name *</label>
              <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Dodge Viper" required />
            </div>
            <div className="form-group">
              <label>Series *</label>
              <input name="series" value={form.series} onChange={handleChange} placeholder="e.g. Boulevard" required />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Year *</label>
              <input type="number" name="year" value={form.year} onChange={handleChange} min="1968" max="2030" required />
            </div>
            <div className="form-group">
              <label>Color</label>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <input type="color" name="color" value={form.color} onChange={handleChange}
                  style={{ width: '48px', height: '44px', padding: '2px', background: '#1E1E1E', border: '1px solid #2A2A2A', cursor: 'pointer' }} />
                <input name="color" value={form.color} onChange={handleChange} placeholder="#E8001D" style={{ flex: 1 }} />
              </div>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Category</label>
              <select name="category" value={form.category} onChange={handleChange}>
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Condition</label>
              <select name="condition" value={form.condition} onChange={handleChange}>
                {CONDITIONS.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Manufacturer</label>
              <input name="manufacturer" value={form.manufacturer} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Price (₹)</label>
              <input type="number" name="price" value={form.price} onChange={handleChange} placeholder="0" min="0" />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Casting Number</label>
              <input name="castingNumber" value={form.castingNumber} onChange={handleChange} placeholder="e.g. M6969" />
            </div>
            <div className="form-group">
              <label>Tampo</label>
              <input name="tampo" value={form.tampo} onChange={handleChange} placeholder="Decoration details" />
            </div>
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea name="description" value={form.description} onChange={handleChange} rows="2"
              placeholder="Notes about this car..." style={{ resize: 'vertical' }} />
          </div>

          <div className="form-group">
            <label>Car Photo</label>
            <input type="file" accept="image/*" onChange={handleImage} style={{ color: '#888', fontSize: '0.85rem' }} />
            {imagePreview && <img src={imagePreview} alt="Preview" className="image-preview" />}
          </div>

          <div style={{ display: 'flex', gap: '24px', marginBottom: '20px' }}>
            <div className="form-check">
              <input type="checkbox" id="isFavorite" name="isFavorite" checked={form.isFavorite} onChange={handleChange} />
              <label htmlFor="isFavorite">⭐ Favorite</label>
            </div>
            <div className="form-check">
              <input type="checkbox" id="isForSale" name="isForSale" checked={form.isForSale} onChange={handleChange} />
              <label htmlFor="isForSale">🏷 For Sale</label>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
            <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Saving...' : (car ? '✓ Update Car' : '+ Add to Collection')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CarModal;
