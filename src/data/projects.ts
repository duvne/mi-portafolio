import type { Project } from '../types/index.ts'

export const projects: Project[] = [
  {
    title: 'MusicAI — Clasificador visual de instrumentos',
    status: 'Completado',
    description:
      'Aplicación de escritorio que clasifica fotografías de guitarra, piano, batería, violín o saxofón y muestra las probabilidades estimadas para cada categoría. Utiliza una red neuronal convolucional con TensorFlow/Keras; incluye preparación del conjunto de imágenes, entrenamiento con early stopping y evaluación con reporte de clasificación y matriz de confusión. El repositorio incluye imágenes fuente y preparadas, además de atribuciones y licencias de Wikimedia Commons. Clasifica imágenes, no audio.',
    technologies: ['Python', 'TensorFlow', 'Keras', 'Tkinter', 'Pillow', 'NumPy', 'scikit-learn'],
    repoUrl: 'https://github.com/duvne/music-ia',
  },
  {
    title: 'Contador de personas en video',
    status: 'Completado',
    description:
      'Aplicación de escritorio que procesa videos seleccionados y cuenta personas mediante detección con YOLO11s y seguimiento con BoT-SORT con ReID. Muestra el video anotado, las personas visibles y el total de identificadores únicos; el análisis corre en segundo plano para mantener la interfaz fluida. Procesa archivos de video en CPU, no es una cámara en vivo, y el conteo puede variar si cambia la identidad asignada por el seguimiento.',
    technologies: ['Python', 'YOLO11', 'OpenCV', 'BoT-SORT', 'PySide6', 'Qt Designer'],
    repoUrl: 'https://github.com/duvne/yolo',
  },
  {
    title: 'VOLT Backend — Marketplace P2P de patinetas eléctricas',
    status: 'Completado',
    description:
      'Backend de marketplace construido con una arquitectura de cinco microservicios y un API Gateway. Incluye servicios para usuarios y autenticación, catálogo y flota, reservas y pagos, operaciones e incidencias, y comunicación. Utiliza MongoDB, JWT y BCrypt; los pagos están simulados.',
    technologies: ['Java 25', 'Spring Boot', 'Maven', 'MongoDB', 'JWT', 'BCrypt', 'REST API'],
    repoUrl: 'https://github.com/duvne/proyecto-final-dise-o-sofware',
  },
]