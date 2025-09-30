import { useState, useEffect } from 'react';
import apiService from '../services/api';

export const useLessons = (subjectId = null) => {
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLessons = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await apiService.getAllLessons(subjectId);

        if (response.success) {
          setLessons(response.data.lessons);
        } else {
          setError('Error al cargar las lecciones');
        }
      } catch (err) {
        console.error('Error fetching lessons:', err);
        setError('Error de conexión al cargar las lecciones');
      } finally {
        setLoading(false);
      }
    };

    fetchLessons();
  }, [subjectId]);

  const getLessonByTopic = (topic, targetSubjectId = null) => {
    const searchSubjectId = targetSubjectId || subjectId;
    return lessons.find(lesson =>
      lesson.topic === topic &&
      (!searchSubjectId || lesson.subject_id === searchSubjectId)
    ) || null;
  };

  return {
    lessons,
    loading,
    error,
    getLessonByTopic
  };
};

export const useLessonFlow = (topic, subjectId = null) => {
  const [lessonFlow, setLessonFlow] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchLessonFlow = async (topicName, subjId = null) => {
    try {
      setLoading(true);
      setError(null);

      const response = await apiService.getLessonFlow(topicName, subjId);

      if (response.success) {
        setLessonFlow(response.data.lessonFlow);
      } else {
        setError('Error al cargar el flujo de la lección');
      }
    } catch (err) {
      console.error('Error fetching lesson flow:', err);
      setError('Error de conexión al cargar la lección');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (topic) {
      fetchLessonFlow(topic, subjectId);
    }
  }, [topic, subjectId]);

  return {
    lessonFlow,
    loading,
    error,
    fetchLessonFlow
  };
};

export default useLessons;