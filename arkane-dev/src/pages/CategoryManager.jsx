import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import Breadcrumb from '../components/Breadcrumb.jsx';

// Category management page: add / list / delete "category-management" records used by
// Final Production (e.g., Anodized, Powder Coated).
// Reconstructed from the shipped bundle (behavior-preserving).
export default function CategoryManager() {
  const navigate = useNavigate();
  const [categoryName, setCategoryName] = useState('');
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      // Categories are stored in their own 'category-management' store. The generic
      // load-records handler does NOT include that store, so read it directly here.
      const res = await window.electronAPI.loadRecordsByCategory('category-management');
      if (res.success) {
        setCategories(res.records);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddCategory = async () => {
    if (!categoryName.trim()) {
      toast.error('Please enter a category name');
      return;
    }
    if (categories.some((c) => c.name.toLowerCase() === categoryName.toLowerCase())) {
      toast.error('Category already exists');
      return;
    }
    const record = {
      type: 'category-management',
      name: categoryName,
      timestamp: new Date().toISOString(),
    };
    try {
      const res = await window.electronAPI.saveRecord(record, 'category-management');
      if (res.success) {
        toast.success('Category added');
        setCategoryName('');
        loadCategories();
      }
    } catch {
      toast.error('Failed to add category');
    }
  };

  const handleDeleteCategory = async (id) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      try {
        const res = await window.electronAPI.deleteRecord(id, 'category-management');
        if (res.success) {
          toast.success('Category deleted successfully');
          loadCategories();
        } else {
          toast.error(res.error || 'Failed to delete category');
        }
      } catch (err) {
        console.error(err);
        toast.error('Error deleting category');
      }
    }
  };

  return (
    <div className="main-container">
      {/*
        The bundle passes an `items` array here, but the reconstructed Breadcrumb component
        reads `currentPage`/`showBackButton` and ignores `items`. Passing `items` verbatim
        preserves the original behavior (undefined title, default location-based trail).
      */}
      <Breadcrumb
        items={[
          { label: 'Home', path: '/' },
          { label: 'Manage Categories', path: '/category-manager' },
        ]}
      />
      <div className="form-container">
        <div className="form-header">
          <h1>Manage Categories</h1>
          <p>Add categories for Final Production (e.g., Anodized, Powder Coated)</p>
        </div>
        <div className="form-section" style={{ marginBottom: '20px' }}>
          <div style={{ display: 'flex', gap: '10px' }}>
            <input
              type="text"
              className="form-input"
              placeholder="Enter Category Name"
              value={categoryName}
              onChange={(e) => setCategoryName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddCategory()}
            />
            <button className="btn btn-primary" onClick={handleAddCategory}>
              + Add Category
            </button>
          </div>
        </div>
        <div className="press-operations-table">
          <div className="excel-header">
            <div
              className="excel-header-row"
              style={{ backgroundColor: '#2c3e50', color: 'white', fontWeight: 'bold' }}
            >
              <div style={{ padding: '10px', flex: 1 }}>Category Name</div>
              <div style={{ padding: '10px', width: '100px', textAlign: 'center' }}>Action</div>
            </div>
          </div>
          {categories.length > 0 ? (
            categories.map((category) => (
              <div
                className="table-row"
                style={{ display: 'flex', borderBottom: '1px solid #ddd' }}
                key={category.id || category.timestamp}
              >
                <div style={{ padding: '10px', flex: 1 }}>{category.name}</div>
                <div style={{ padding: '10px', width: '100px', textAlign: 'center' }}>
                  <button
                    className="btn btn-secondary"
                    style={{
                      padding: '5px 10px',
                      fontSize: '12px',
                      backgroundColor: '#e74c3c',
                      color: 'white',
                    }}
                    onClick={() => handleDeleteCategory(category.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div style={{ padding: '20px', textAlign: 'center', color: '#666' }}>
              No categories found.
            </div>
          )}
        </div>
        <div className="form-actions" style={{ marginTop: '20px' }}>
          <button className="btn btn-secondary" onClick={() => navigate('/')}>
            Back to Home
          </button>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
}
