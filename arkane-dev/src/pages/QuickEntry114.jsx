import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import Breadcrumb from '../components/Breadcrumb.jsx';
// Toastify styles are already bundled into ./index.css (imported in main.jsx)

// Quick Entry form for Ø114 raw material batches: input materials, output logs,
// auto-calculated recovery data, and a verification modal before saving.
// Reconstructed from the shipped bundle (behavior-preserving).
export default function QuickEntry114() {
  useNavigate();

  const [totalAlLogsWeight, setTotalAlLogsWeight] = useState(0);
  const [additionalMaterials, setAdditionalMaterials] = useState([]);
  const [showVerification, setShowVerification] = useState(false);
  const [recordToSave, setRecordToSave] = useState(null);
  const [formData, setFormData] = useState({
    batchNumber: '',
    fuelOil: '',
    aluminiumScrap: '',
    silicon: '',
    magnesium: '',
    manganese: '',
    copper: '',
    logLengthFeet: '',
    logLengthInches: '',
    numberOfLogs: '',
    totalLogWeight: '',
    slag: '',
    ironWaste: '',
    weightLoss: '',
    weightLossRecovery: '',
    aluminiumRecovery: '',
    slagRecovery: '',
    ironRecovery: '',
    fuelConsumption: '',
  });
  const [batchInfo, setBatchInfo] = useState({
    diameter: 114,
    perFeetWeight: 8.4,
    perInchWeight: 0.7,
  });

  useEffect(() => {
    (async () => {
      try {
        const res = await window.electronAPI.getSettings();
        res.success &&
          res.settings.batchInfo &&
          res.settings.batchInfo['quick-entry-114'] &&
          setBatchInfo(res.settings.batchInfo['quick-entry-114']);
      } catch (err) {
        console.error('Error loading batch info:', err);
      }
    })();
  }, []);

  useEffect(() => {
    generateBatchNumber();
  }, []);

  useEffect(() => {
    calculateTotalLogWeight();
    calculateFuelConsumption();
    calculateAluminiumScrap();
    calculateWeightLoss();
    calculateWeightLossRecovery();
    calculateAluminiumRecovery();
    calculateSlagRecovery();
    calculateIronRecovery();
  }, [
    formData.logLengthFeet,
    formData.logLengthInches,
    formData.numberOfLogs,
    formData.fuelOil,
    formData.silicon,
    formData.magnesium,
    formData.manganese,
    formData.copper,
    formData.slag,
    formData.ironWaste,
    additionalMaterials,
    totalAlLogsWeight,
  ]);

  const generateBatchNumber = async () => {
    try {
      const res = await window.electronAPI.loadRecordsByCategory('quick-entry-114');
      let maxSeq = 0;
      res.success &&
        res.records.length > 0 &&
        res.records.forEach((record) => {
          if (record.batchNumber) {
            const parts = record.batchNumber.split('/');
            if (parts.length >= 4) {
              const seq = parseInt(parts[3]);
              !isNaN(seq) && seq > maxSeq && (maxSeq = seq);
            }
          }
        });
      const nextSeq = maxSeq + 1;
      const now = new Date();
      const day = String(now.getDate()).padStart(2, '0');
      const month = String(now.getMonth() + 1).padStart(2, '0');
      const seqStr = String(nextSeq).padStart(3, '0');
      const batch = `Ø114/${day}/${month}/${seqStr}`;
      setFormData((prev) => ({ ...prev, batchNumber: batch }));
    } catch (err) {
      console.error('Error generating batch number:', err);
      const now = new Date();
      const day = String(now.getDate()).padStart(2, '0');
      const month = String(now.getMonth() + 1).padStart(2, '0');
      const rand = Math.floor(Math.random() * 1000)
        .toString()
        .padStart(3, '0');
      const batch = `Ø114/${day}/${month}/${rand}`;
      setFormData((prev) => ({ ...prev, batchNumber: batch }));
    }
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const getAdditionalMaterialsWeight = () =>
    additionalMaterials.reduce((sum, m) => sum + (parseFloat(m.weight) || 0), 0);

  const addMaterial = () => {
    const material = { id: Date.now(), name: '', weight: '' };
    setAdditionalMaterials((prev) => [...prev, material]);
  };

  const removeMaterial = (id) => {
    setAdditionalMaterials((prev) => prev.filter((m) => m.id !== id));
  };

  const updateMaterial = (id, field, value) => {
    setAdditionalMaterials((prev) =>
      prev.map((m) => (m.id === id ? { ...m, [field]: value } : m)),
    );
  };

  const calculateTotalLogWeight = () => {
    const feet = parseFloat(formData.logLengthFeet) || 0;
    const inches = parseFloat(formData.logLengthInches) || 0;
    const logs = parseFloat(formData.numberOfLogs) || 0;
    const feetWeight = feet * batchInfo.perFeetWeight;
    const inchWeight = inches * batchInfo.perInchWeight;
    const total = (feetWeight + inchWeight) * logs;
    setTotalAlLogsWeight(total);
    setFormData((prev) => ({ ...prev, totalLogWeight: total.toFixed(1) }));
  };

  const calculateFuelConsumption = () => {
    if (totalAlLogsWeight <= 0) {
      setFormData((prev) => ({ ...prev, fuelConsumption: '0.00' }));
      return;
    }
    const value = (((parseFloat(formData.fuelOil) || 0) * 41) / totalAlLogsWeight) * 1000;
    setFormData((prev) => ({ ...prev, fuelConsumption: value.toFixed(2) }));
  };

  const calculateAluminiumScrap = () => {
    if (totalAlLogsWeight <= 0) {
      setFormData((prev) => ({ ...prev, aluminiumScrap: '0.00' }));
      return;
    }
    const silicon = parseFloat(formData.silicon) || 0;
    const magnesium = parseFloat(formData.magnesium) || 0;
    const manganese = parseFloat(formData.manganese) || 0;
    const copper = parseFloat(formData.copper) || 0;
    const additional = getAdditionalMaterialsWeight();
    const scrap =
      (totalAlLogsWeight * 0.5) / 100 +
      (silicon +
        magnesium +
        manganese +
        copper +
        totalAlLogsWeight +
        parseFloat(formData.slag) +
        parseFloat(formData.ironWaste) +
        additional);
    setFormData((prev) => ({ ...prev, aluminiumScrap: scrap.toFixed(2) }));
  };

  const calculateWeightLoss = () => {
    const silicon = parseFloat(formData.silicon) || 0;
    const magnesium = parseFloat(formData.magnesium) || 0;
    const manganese = parseFloat(formData.manganese) || 0;
    const copper = parseFloat(formData.copper) || 0;
    const additional = getAdditionalMaterialsWeight();
    const scrapPlus =
      (totalAlLogsWeight * 0.5) / 100 +
      (silicon +
        magnesium +
        manganese +
        copper +
        totalAlLogsWeight +
        parseFloat(formData.slag) +
        parseFloat(formData.ironWaste) +
        additional) +
      silicon +
      magnesium +
      manganese +
      copper +
      additional;
    const base =
      totalAlLogsWeight +
      parseFloat(formData.slag) +
      parseFloat(formData.ironWaste) +
      (totalAlLogsWeight * 0.5) / 100;
    const diff = scrapPlus - base;
    const halfPercent = (totalAlLogsWeight * 0.5) / 100;
    const weightLoss = diff + halfPercent;
    setFormData((prev) => ({ ...prev, weightLoss: weightLoss.toFixed(2) }));
  };

  const calculateWeightLossRecovery = () => {
    const weightLoss = parseFloat(formData.weightLoss) || 0;
    const totalScrap = getTotalScrapInput();
    const silicon = parseFloat(formData.silicon) || 0;
    const magnesium = parseFloat(formData.magnesium) || 0;
    const manganese = parseFloat(formData.manganese) || 0;
    const copper = parseFloat(formData.copper) || 0;
    const additional = getAdditionalMaterialsWeight();
    const denom = totalScrap + silicon + magnesium + manganese + copper + additional;
    if (denom <= 0) {
      setFormData((prev) => ({ ...prev, weightLossRecovery: '0.00' }));
      return;
    }
    const recovery = (weightLoss / denom) * 100;
    setFormData((prev) => ({ ...prev, weightLossRecovery: recovery.toFixed(2) }));
  };

  const getTotalScrapInput = () => {
    const silicon = parseFloat(formData.silicon) || 0;
    const magnesium = parseFloat(formData.magnesium) || 0;
    const manganese = parseFloat(formData.manganese) || 0;
    const copper = parseFloat(formData.copper) || 0;
    const slag = parseFloat(formData.slag) || 0;
    const ironWaste = parseFloat(formData.ironWaste) || 0;
    const additional = getAdditionalMaterialsWeight();
    return (
      (totalAlLogsWeight * 0.5) / 100 +
      (silicon + magnesium + manganese + copper + totalAlLogsWeight + slag + ironWaste + additional)
    );
  };

  const calculateAluminiumRecovery = () => {
    const alWeight = Number(totalAlLogsWeight.toFixed(2));
    const totalScrap = getTotalScrapInput();
    const silicon = parseFloat(formData.silicon) || 0;
    const magnesium = parseFloat(formData.magnesium) || 0;
    const manganese = parseFloat(formData.manganese) || 0;
    const copper = parseFloat(formData.copper) || 0;
    const additional = getAdditionalMaterialsWeight();
    const denom = totalScrap + silicon + magnesium + manganese + copper + additional;
    if (denom <= 0) {
      setFormData((prev) => ({ ...prev, aluminiumRecovery: '0.00' }));
      return;
    }
    const recovery = (alWeight / denom) * 100;
    setFormData((prev) => ({ ...prev, aluminiumRecovery: recovery.toFixed(2) }));
  };

  const calculateSlagRecovery = () => {
    const slag = parseFloat(formData.slag) || 0;
    const totalScrap = getTotalScrapInput();
    const silicon = parseFloat(formData.silicon) || 0;
    const magnesium = parseFloat(formData.magnesium) || 0;
    const manganese = parseFloat(formData.manganese) || 0;
    const copper = parseFloat(formData.copper) || 0;
    const additional = getAdditionalMaterialsWeight();
    const denom = totalScrap + silicon + magnesium + manganese + copper + additional;
    if (denom <= 0) {
      setFormData((prev) => ({ ...prev, slagRecovery: '0.00' }));
      return;
    }
    const recovery = (slag / denom) * 100;
    setFormData((prev) => ({ ...prev, slagRecovery: recovery.toFixed(2) }));
  };

  const calculateIronRecovery = () => {
    const ironWaste = parseFloat(formData.ironWaste) || 0;
    const totalScrap = getTotalScrapInput();
    const silicon = parseFloat(formData.silicon) || 0;
    const magnesium = parseFloat(formData.magnesium) || 0;
    const manganese = parseFloat(formData.manganese) || 0;
    const copper = parseFloat(formData.copper) || 0;
    const additional = getAdditionalMaterialsWeight();
    const denom = totalScrap + silicon + magnesium + manganese + copper + additional;
    if (denom <= 0) {
      setFormData((prev) => ({ ...prev, ironRecovery: '0.00' }));
      return;
    }
    const recovery = (ironWaste / denom) * 100;
    setFormData((prev) => ({ ...prev, ironRecovery: recovery.toFixed(2) }));
  };

  const handleCalculate = () => {
    toast.success('✅ All calculations completed successfully!');
  };

  const handleSaveEntry = async () => {
    const record = {
      ...formData,
      additionalMaterials: additionalMaterials,
      totalAlLogsWeight: totalAlLogsWeight,
      batchInfo: batchInfo,
      id: `quick114_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      type: 'quick-entry-114',
    };
    setRecordToSave(record);
    setShowVerification(true);
  };

  const confirmSave = async () => {
    try {
      const res = await window.electronAPI.saveRecord(recordToSave, 'quick-entry-114');
      res.success
        ? (toast.success(`✅ Entry saved successfully!
Record ID: ${res.recordId}
Category: ${res.category}`),
          await resetForm())
        : toast.error('❌ Failed to save entry: ' + res.error);
    } catch (err) {
      toast.error('❌ Error saving entry');
      console.error('Error saving entry:', err);
    } finally {
      setShowVerification(false);
      setRecordToSave(null);
    }
  };

  const cancelSave = () => {
    setShowVerification(false);
    setRecordToSave(null);
    toast.info('💾 Save cancelled by user');
  };

  const resetForm = async () => {
    setFormData({
      batchNumber: '',
      fuelOil: '',
      aluminiumScrap: '',
      silicon: '',
      magnesium: '',
      manganese: '',
      copper: '',
      logLengthFeet: '',
      logLengthInches: '',
      numberOfLogs: '',
      totalLogWeight: '',
      slag: '',
      ironWaste: '',
      weightLoss: '',
      weightLossRecovery: '',
      aluminiumRecovery: '',
      slagRecovery: '',
      ironRecovery: '',
      fuelConsumption: '',
    });
    setTotalAlLogsWeight(0);
    setAdditionalMaterials([]);
    await generateBatchNumber();
    toast.info('🔄 Form cleared successfully!');
  };

  const renderBatchInfo = () => (
    <div className="batch-info">
      <div className="section-title">Batch Information</div>
      <div className="batch-grid">
        <div className="batch-item">
          <span className="batch-label">Batch Number:</span>
          <input
            type="text"
            className="form-input"
            placeholder="Auto-generated"
            value={formData.batchNumber}
            disabled={true}
          />
        </div>
        <br />
        <div className="batch-item">
          <span className="batch-label">Diameter:</span>
          <span className="batch-value">{batchInfo.diameter} mm</span>
        </div>
        <div className="batch-item">
          <span className="batch-label">Per Feet Weight:</span>
          <span className="batch-value">{batchInfo.perFeetWeight} kg</span>
        </div>
        <div className="batch-item">
          <span className="batch-label">Per Inch Weight:</span>
          <span className="batch-value">{batchInfo.perInchWeight} kg</span>
        </div>
      </div>
    </div>
  );

  const renderInputMaterials = () => (
    <div className="form-section">
      <div className="section-title">Input Raw Materials</div>
      <div className="form-grid">
        <div className="form-label">Fuel Oil</div>
        <input
          type="text"
          className="form-input"
          placeholder="Enter fuel oil consumption"
          value={formData.fuelOil}
          onChange={(e) => handleInputChange('fuelOil', e.target.value)}
        />
        <div className="form-unit">inch(")</div>
      </div>
      <div className="form-grid">
        <div className="form-label">Aluminium Scrap</div>
        <input
          type="number"
          className="form-input"
          placeholder="Enter weight"
          value={formData.aluminiumScrap}
          disabled={true}
          onChange={(e) => handleInputChange('aluminiumScrap', e.target.value)}
        />
        <div className="form-unit">Kg</div>
      </div>
      <div className="form-grid">
        <div className="form-label">Silicon</div>
        <input
          type="number"
          className="form-input"
          placeholder="Enter silicon weight in kg"
          value={formData.silicon}
          onChange={(e) => handleInputChange('silicon', e.target.value)}
        />
        <div className="form-unit">Kg</div>
      </div>
      <div className="form-grid">
        <div className="form-label">Magnesium</div>
        <input
          type="number"
          className="form-input"
          placeholder="Enter magnesium weight in kg"
          value={formData.magnesium}
          onChange={(e) => handleInputChange('magnesium', e.target.value)}
        />
        <div className="form-unit">Kg</div>
      </div>
      <div className="form-grid">
        <div className="form-label">Manganese</div>
        <input
          type="number"
          className="form-input"
          placeholder="Enter manganese weight in kg"
          value={formData.manganese}
          onChange={(e) => handleInputChange('manganese', e.target.value)}
        />
        <div className="form-unit">Kg</div>
      </div>
      <div className="form-grid">
        <div className="form-label">Copper</div>
        <input
          type="number"
          className="form-input"
          placeholder="Enter copper weight in kg"
          value={formData.copper}
          onChange={(e) => handleInputChange('copper', e.target.value)}
        />
        <div className="form-unit">Kg</div>
      </div>
      {additionalMaterials.map((material) => (
        <div className="form-grid" key={material.id}>
          <div className="form-label">
            <input
              type="text"
              className="form-input material-name"
              placeholder="Enter material name"
              value={material.name}
              onChange={(e) => updateMaterial(material.id, 'name', e.target.value)}
            />
          </div>
          <input
            type="number"
            className="form-input"
            placeholder="Enter weight in kg"
            value={material.weight}
            onChange={(e) => updateMaterial(material.id, 'weight', e.target.value)}
          />
          <div className="form-unit">
            <button
              className="btn btn-secondary remove-btn"
              onClick={() => removeMaterial(material.id)}
              style={{ padding: '4px 8px', fontSize: '0.8rem' }}
            >
              ✕
            </button>
          </div>
        </div>
      ))}
      <div className="form-grid">
        <div className="form-label" />
        <button
          className="btn btn-primary"
          onClick={addMaterial}
          style={{ width: '100%', marginTop: '10px' }}
        >
          + Add Material
        </button>
        <div className="form-unit" />
      </div>
    </div>
  );

  const renderOutputMaterials = () => (
    <div className="form-section">
      <div className="section-title">Output Materials</div>
      <div className="form-grid">
        <div className="form-label">Aluminium Log Length (Feet)</div>
        <input
          type="number"
          className="form-input"
          placeholder="Enter length in feet"
          value={formData.logLengthFeet}
          onChange={(e) => handleInputChange('logLengthFeet', e.target.value)}
        />
        <div className="form-unit">feet</div>
      </div>
      <div className="form-grid">
        <div className="form-label">Aluminium Log Length (Inches)</div>
        <input
          type="number"
          className="form-input"
          placeholder="Enter length in inches"
          value={formData.logLengthInches}
          onChange={(e) => handleInputChange('logLengthInches', e.target.value)}
        />
        <div className="form-unit">inch</div>
      </div>
      <div className="form-grid">
        <div className="form-label">Number of Logs</div>
        <input
          type="number"
          className="form-input"
          placeholder="Enter number of logs"
          value={formData.numberOfLogs}
          onChange={(e) => handleInputChange('numberOfLogs', e.target.value)}
        />
        <div className="form-unit">pieces</div>
      </div>
      <div className="form-grid">
        <div className="form-label">Total Aluminium Log Weight</div>
        <input
          type="number"
          className="form-input"
          disabled={true}
          value={totalAlLogsWeight.toFixed(2)}
        />
        <div className="form-unit">Kg</div>
      </div>
      <div className="form-grid">
        <div className="form-label">Slag</div>
        <input
          type="number"
          className="form-input"
          placeholder="Enter slag weight in kg"
          value={formData.slag}
          onChange={(e) => handleInputChange('slag', e.target.value)}
        />
        <div className="form-unit">Kg</div>
      </div>
      <div className="form-grid">
        <div className="form-label">Iron Waste</div>
        <input
          type="number"
          className="form-input"
          placeholder="Enter iron waste weight in kg"
          value={formData.ironWaste}
          onChange={(e) => handleInputChange('ironWaste', e.target.value)}
        />
        <div className="form-unit">Kg</div>
      </div>
      <div className="form-grid">
        <div className="form-label">Weight Loss</div>
        <input type="number" className="form-input" disabled={true} value={formData.weightLoss} />
        <div className="form-unit">Kg</div>
      </div>
    </div>
  );

  const renderRecoveryData = () => (
    <div className="form-section">
      <div className="section-title">Recovery Data (%)</div>
      <div className="form-grid">
        <div className="form-label">Aluminium Recovery</div>
        <input
          type="number"
          className="form-input"
          disabled={true}
          value={formData.aluminiumRecovery}
        />
        <div className="form-unit">%</div>
      </div>
      <div className="form-grid">
        <div className="form-label">Slag Recovery</div>
        <input type="number" className="form-input" disabled={true} value={formData.slagRecovery} />
        <div className="form-unit">%</div>
      </div>
      <div className="form-grid">
        <div className="form-label">Iron Recovery</div>
        <input type="number" className="form-input" disabled={true} value={formData.ironRecovery} />
        <div className="form-unit">%</div>
      </div>
      <div className="form-grid">
        <div className="form-label">Weight Loss recovery</div>
        <input
          type="number"
          className="form-input"
          disabled={true}
          value={formData.weightLossRecovery}
        />
        <div className="form-unit">%</div>
      </div>
      <div className="form-grid">
        <div className="form-label">Fuel Consumption per Ton</div>
        <input
          type="number"
          className="form-input"
          disabled={true}
          value={formData.fuelConsumption}
        />
        <div className="form-unit">Kg</div>
      </div>
    </div>
  );

  return (
    <div className="main-container">
      <Breadcrumb currentPage="Quick Entry - Ø114" />
      <div className="content">
        {renderBatchInfo()}
        {renderInputMaterials()}
        {renderOutputMaterials()}
        {renderRecoveryData()}
        <div className="note-box">
          <strong>Note:</strong> Gray fields are calculated automatically based on formulas. Orange
          fields are for manual input.
        </div>
        <div className="form-actions">
          <button className="btn btn-primary" onClick={handleCalculate}>
            Calculate
          </button>
          <button className="btn btn-success" onClick={handleSaveEntry}>
            Save Entry
          </button>
          <button className="btn btn-secondary" onClick={resetForm}>
            Clear Form
          </button>
        </div>
      </div>
      {showVerification && recordToSave && (
        <VerificationModal recordData={recordToSave} onConfirm={confirmSave} onCancel={cancelSave} />
      )}
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={true}
        rtl={false}
        pauseOnFocusLoss={true}
        draggable={true}
        pauseOnHover={true}
        theme="light"
      />
    </div>
  );
}

// Verification modal shown before persisting a record (bundle function `Ny`).
function VerificationModal({ recordData, onConfirm, onCancel }) {
  const totalInputMaterials =
    (parseFloat(recordData.aluminiumScrap) || 0) +
    (parseFloat(recordData.silicon) || 0) +
    (parseFloat(recordData.magnesium) || 0) +
    (parseFloat(recordData.manganese) || 0) +
    (parseFloat(recordData.copper) || 0) +
    (recordData.additionalMaterials?.reduce((sum, m) => sum + (parseFloat(m.weight) || 0), 0) || 0);

  return (
    <div className="modal-overlay">
      <div className="modal verification-modal">
        <div className="modal-header">
          <h2>🔍 Verify Record Details</h2>
          <button onClick={onCancel} className="modal-close">
            ×
          </button>
        </div>
        <div className="modal-body">
          <div className="verification-content">
            <div className="verification-icon">📋</div>
            <p className="verification-title">Please verify the following details before saving:</p>
            <div className="verification-details">
              <div className="detail-row">
                <span className="detail-label">Batch Number:</span>
                <span className="detail-value">{recordData.batchNumber}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Fuel Oil:</span>
                <span className="detail-value">{recordData.fuelOil || 'Not entered'}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Total Log Weight:</span>
                <span className="detail-value">{recordData.totalLogWeight || '0'} kg</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Aluminium Recovery:</span>
                <span className="detail-value">{recordData.aluminiumRecovery || '0'}%</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Total Input Materials:</span>
                <span className="detail-value">{totalInputMaterials.toFixed(2)} kg</span>
              </div>
            </div>
            <div className="verification-warning">
              <div className="warning-icon">⚠️</div>
              <p>Please review all details carefully. This action cannot be undone.</p>
            </div>
          </div>
        </div>
        <div className="modal-footer">
          <button onClick={onCancel} className="btn btn-secondary">
            Cancel
          </button>
          <button onClick={onConfirm} className="btn btn-success">
            ✅ Confirm & Save
          </button>
        </div>
      </div>
    </div>
  );
}
