import { useState } from 'react';

const RegistroForm = () => {
  const [formData, setFormData] = useState({ nombre: '', email: '', carrera: '' });
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setShowConfirmation(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowConfirmation(true);
    setFormData({ nombre: '', email: '', carrera: '' });
  };

  return (
    <div className="formulario-container">
      <h2>Ejercicio 1: Registro</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column' }}>
        <input type="text" name="nombre" value={formData.nombre} onChange={handleChange} placeholder="Nombre" required />
        <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email" required />
        <input type="text" name="carrera" value={formData.carrera} onChange={handleChange} placeholder="Carrera" required />
        <button type="submit">Enviar</button>
      </form>
      
      {(formData.nombre || formData.email || formData.carrera) && (
        <div style={{ marginTop: '20px', textAlign: 'left', background: 'var(--code-bg)', padding: '15px', borderRadius: '5px' }}>
          <h3>Vista Previa</h3>
          <p><strong>Nombre:</strong> {formData.nombre}</p>
          <p><strong>Email:</strong> {formData.email}</p>
          <p><strong>Carrera:</strong> {formData.carrera}</p>
        </div>
      )}
      
      {showConfirmation && <p style={{ color: 'var(--accent)', marginTop: '15px', fontWeight: 'bold' }}>¡Formulario enviado con éxito!</p>}
    </div>
  );
};

export default RegistroForm;