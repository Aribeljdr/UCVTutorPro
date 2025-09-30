import { useState, useEffect } from 'react';
import apiService from '../services/api';

export const useSubjects = () => {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await apiService.getAllSubjects();

        if (response.success) {
          setSubjects(response.data.subjects);
        } else {
          setError('Error al cargar las materias');
        }
      } catch (err) {
        console.error('Error fetching subjects:', err);
        setError('Error de conexión al cargar las materias');
      } finally {
        setLoading(false);
      }
    };

    fetchSubjects();
  }, []);

  const getSubjectById = (id) => {
    return subjects.find(subject => subject.id === id) || null;
  };

  const getSubjectTopics = (id) => {
    const subject = getSubjectById(id);
    return subject ? subject.topics : [];
  };

  const getAllSubjects = () => subjects;

  // Transform to match the existing frontend interface
  const getSubjectsAsMap = () => {
    const subjectsMap = {};
    subjects.forEach(subject => {
      subjectsMap[subject.id] = {
        ...subject,
        name: subject.name,
        icon: subject.icon,
        color: subject.color,
        description: subject.description,
        topics: subject.topics
      };
    });
    return subjectsMap;
  };

  return {
    subjects,
    loading,
    error,
    getSubjectById,
    getSubjectTopics,
    getAllSubjects,
    getSubjectsAsMap
  };
};

export default useSubjects;