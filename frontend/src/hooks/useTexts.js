import { useState, useEffect } from 'react';
import apiService from '../services/api';

export const useTexts = (namespace = 'general', language = 'es') => {
  const [texts, setTexts] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTexts = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await apiService.getBundle(namespace, language);

        if (response.success) {
          setTexts(response.data.bundle);
        } else {
          setError('Error al cargar textos');
        }
      } catch (err) {
        console.error('Error fetching texts:', err);
        setError(err.message);
        // Fallback to empty object if API fails
        setTexts({});
      } finally {
        setLoading(false);
      }
    };

    fetchTexts();
  }, [namespace, language]);

  return { texts, loading, error };
};

export const useText = (key, namespace = 'general', language = 'es') => {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchText = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await apiService.getText(key, namespace, language);

        if (response.success) {
          setText(response.data.text.content);
        } else {
          setError('Texto no encontrado');
          setText(key); // Fallback to key if text not found
        }
      } catch (err) {
        console.error('Error fetching text:', err);
        setError(err.message);
        setText(key); // Fallback to key if API fails
      } finally {
        setLoading(false);
      }
    };

    if (key) {
      fetchText();
    }
  }, [key, namespace, language]);

  return { text, loading, error };
};

// Hook para obtener texto con fallback inmediato
export const useTextWithFallback = (key, fallback, namespace = 'general', language = 'es') => {
  const { text, loading, error } = useText(key, namespace, language);

  // Si está cargando o hay error, devolver fallback
  if (loading || error || !text) {
    return fallback || key;
  }

  return text;
};

// Helper function para obtener valor anidado de objeto
export const getNestedText = (texts, path, fallback = '') => {
  return path.split('.').reduce((obj, key) => obj?.[key], texts) || fallback;
};