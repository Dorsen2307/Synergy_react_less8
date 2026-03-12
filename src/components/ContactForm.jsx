import './ContactForm.css';
import { useState } from 'react';
import { FormField } from './FormField';

export const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  
  const [submitStatus, setSubmitStatus] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFieldChange = (fieldName, value) => {
    setFormData(prev => ({
      ...prev,
      [fieldName]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    // Создаем FormData
    const formDataToSend = new FormData();
    formDataToSend.append('name', formData.name);
    formDataToSend.append('email', formData.email);
    formDataToSend.append('message', formData.message);

    try {
      // Отправляем на сервер (замените URL на ваш)
      const response = await fetch('https://your-server.com/api/contact', {
        method: 'POST',
        body: formDataToSend
      });

      if (response.ok) {
        setSubmitStatus('success');
        // Очищаем форму
        setFormData({
          name: '',
          email: '',
          message: ''
        });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('Ошибка отправки:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact-form-container">
      <h2>Связаться с нами</h2>
      
      <form onSubmit={handleSubmit} className="contact-form">
        <FormField
          type="text"
          name="name"
          placeholder="Ваше имя"
          value={formData.name}
          onChange={handleFieldChange}
          required
        />

        <FormField
          type="email"
          name="email"
          placeholder="Ваш email"
          value={formData.email}
          onChange={handleFieldChange}
          required
        />

        <FormField
          type="textarea"
          name="message"
          placeholder="Ваше сообщение"
          value={formData.message}
          onChange={handleFieldChange}
          required
          rows="4"
        />

        <button 
          type="submit" 
          className="submit-button"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Отправка...' : 'Отправить'}
        </button>

        {submitStatus === 'success' && (
          <div className="success-message">
            ✓ Сообщение успешно отправлено!
          </div>
        )}

        {submitStatus === 'error' && (
          <div className="error-message">
            ✗ Ошибка при отправке. Попробуйте позже.
          </div>
        )}
      </form>
    </div>
  );
};