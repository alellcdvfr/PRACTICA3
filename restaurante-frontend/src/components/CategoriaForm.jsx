import React, { useState } from 'react';
import API from '../api';

export default function CategoriaForm({ onSaved }) {
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [imagen, setImagen] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append('nombre', nombre);
    fd.append('descripcion', descripcion);
    if (imagen) fd.append('imagen', imagen);

    await API.post('categorias/', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
    setNombre(''); setDescripcion(''); setImagen(null);
    onSaved?.();
  };

  return (
    <div className="card p-3 mb-3">
      <h5>Agregar Categoría</h5>
      <form onSubmit={submit} className="row g-2">
        <div className="col-md-5">
          <input required value={nombre} onChange={e=>setNombre(e.target.value)} className="form-control" placeholder="Nombre" />
        </div>
        <div className="col-md-5">
          <input value={descripcion} onChange={e=>setDescripcion(e.target.value)} className="form-control" placeholder="Descripción" />
        </div>
        <div className="col-md-2">
          <input type="file" className="form-control" onChange={e=>setImagen(e.target.files[0])} />
        </div>
        <div className="col-12 text-end mt-2">
          <button className="btn btn-success">Guardar</button>
        </div>
      </form>
    </div>
  );
}
