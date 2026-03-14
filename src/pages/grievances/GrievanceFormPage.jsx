import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  DocumentAddRegular,
  ArrowLeftRegular,
  CheckmarkCircleFilled,
  AttachRegular,
} from '@fluentui/react-icons';
import AppLayout from '../../components/layout/AppLayout';
import { GRIEVANCE_CATEGORIES } from '../../utils/constants';
import '../pages.css';
import './GrievanceForm.css';

const STEPS = ['Category', 'Details', 'Upload', 'Review'];

export default function GrievanceFormPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    category: '',
    subject: '',
    description: '',
    location: '',
    priority: 'medium',
    files: [],
  });

  const handleChange = (field, value) => setForm(prev => ({ ...prev, [field]: value }));

  const handleNext = () => {
    if (step < STEPS.length - 1) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <AppLayout title="Grievance Submitted">
        <div className="dashboard" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
          <div className="grievance-success animate-scale-in">
            <CheckmarkCircleFilled style={{ fontSize: '4rem', color: 'var(--accent-success)' }} />
            <h2 style={{ fontFamily: 'var(--font-heading)', marginTop: 'var(--space-4)' }}>Grievance Submitted Successfully!</h2>
            <p style={{ color: 'var(--text-secondary)', marginTop: 'var(--space-2)', textAlign: 'center', maxWidth: 400 }}>
              Your tracking ID is <strong style={{ color: 'var(--accent-primary)', fontFamily: 'var(--font-mono)' }}>TRK-2026-0009</strong>.
              You'll receive updates via email and SMS.
            </p>
            <button
              className="grievance-form__submit"
              style={{ marginTop: 'var(--space-6)', width: 'auto', padding: '0 var(--space-8)' }}
              onClick={() => navigate('/dashboard')}
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout title="New Grievance">
      <div className="dashboard">
        <div className="dashboard__greeting animate-fade-in-up">
          <h2>Submit a Grievance ✍️</h2>
          <p>Fill out the form below to register your concern.</p>
        </div>

        {/* Progress Steps */}
        <div className="grievance-steps animate-fade-in-up" style={{ animationDelay: '80ms' }}>
          {STEPS.map((s, i) => (
            <div key={s} className={`grievance-step ${i === step ? 'grievance-step--active' : ''} ${i < step ? 'grievance-step--done' : ''}`}>
              <div className="grievance-step__number">
                {i < step ? <CheckmarkCircleFilled /> : i + 1}
              </div>
              <span className="grievance-step__label">{s}</span>
              {i < STEPS.length - 1 && <div className="grievance-step__connector" />}
            </div>
          ))}
        </div>

        {/* Form Card */}
        <div className="dashboard__card animate-fade-in-up" style={{ animationDelay: '140ms', maxWidth: 680 }}>
          {/* Step 0: Category */}
          {step === 0 && (
            <div className="grievance-form__step">
              <h4 style={{ fontFamily: 'var(--font-heading)', marginBottom: 'var(--space-4)' }}>Select Category</h4>
              <div className="grievance-form__categories">
                {GRIEVANCE_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    className={`grievance-form__category ${form.category === cat.id ? 'grievance-form__category--selected' : ''}`}
                    onClick={() => handleChange('category', cat.id)}
                    style={{ '--cat-color': cat.color }}
                  >
                    <span className="grievance-form__category-dot" style={{ background: cat.color }} />
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 1: Details */}
          {step === 1 && (
            <div className="grievance-form__step">
              <h4 style={{ fontFamily: 'var(--font-heading)', marginBottom: 'var(--space-4)' }}>Provide Details</h4>
              <div className="grievance-form__field">
                <label>Subject</label>
                <input type="text" value={form.subject} onChange={e => handleChange('subject', e.target.value)} placeholder="Brief summary of your concern" />
              </div>
              <div className="grievance-form__field">
                <label>Description</label>
                <textarea rows={4} value={form.description} onChange={e => handleChange('description', e.target.value)} placeholder="Describe your issue in detail..." />
              </div>
              <div className="grievance-form__field">
                <label>Location</label>
                <input type="text" value={form.location} onChange={e => handleChange('location', e.target.value)} placeholder="Ward, village, or area name" />
              </div>
            </div>
          )}

          {/* Step 2: Upload */}
          {step === 2 && (
            <div className="grievance-form__step">
              <h4 style={{ fontFamily: 'var(--font-heading)', marginBottom: 'var(--space-4)' }}>Attach Documents</h4>
              <div className="grievance-form__dropzone">
                <AttachRegular style={{ fontSize: '2rem', color: 'var(--text-tertiary)' }} />
                <p style={{ color: 'var(--text-secondary)', fontWeight: 500, marginTop: 'var(--space-2)' }}>
                  Drag & drop files here
                </p>
                <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--text-xs)' }}>
                  or click to browse · Max 10MB · PDF, JPG, PNG
                </p>
              </div>
            </div>
          )}

          {/* Step 3: Review */}
          {step === 3 && (
            <div className="grievance-form__step">
              <h4 style={{ fontFamily: 'var(--font-heading)', marginBottom: 'var(--space-4)' }}>Review & Submit</h4>
              <div className="grievance-form__review">
                <div className="grievance-form__review-row">
                  <span>Category</span>
                  <strong style={{ textTransform: 'capitalize' }}>{form.category || '—'}</strong>
                </div>
                <div className="grievance-form__review-row">
                  <span>Subject</span>
                  <strong>{form.subject || '—'}</strong>
                </div>
                <div className="grievance-form__review-row">
                  <span>Description</span>
                  <strong>{form.description || '—'}</strong>
                </div>
                <div className="grievance-form__review-row">
                  <span>Location</span>
                  <strong>{form.location || '—'}</strong>
                </div>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="grievance-form__nav">
            {step > 0 && (
              <button className="grievance-form__back" onClick={handleBack}>
                <ArrowLeftRegular /> Back
              </button>
            )}
            <div style={{ flex: 1 }} />
            {step < STEPS.length - 1 ? (
              <button className="grievance-form__submit" onClick={handleNext}>Continue</button>
            ) : (
              <button className="grievance-form__submit" onClick={handleSubmit}>Submit Grievance</button>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
