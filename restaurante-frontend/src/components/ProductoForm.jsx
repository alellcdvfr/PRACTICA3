import React, { useState, useEffect } from 'react';
import API from '../api';

export default function ProductoForm({ onSaved, editing, setEditing }) {
  const [categorias, setCategorias] = useState([]);
  const [form, setForm] = useState({
    plato: '', precio:'', disponibilidad:true, tipo:'', categoria:'', imagen:null
  });

  useEffect(()=>{ API.get('categorias/').then(r=>setCategorias(r.data)); }, []);

  // si editing trae producto para editar, load into form (optional)
  useEffect(()=>{ if (editing) { setForm({...editing, imagen:null, categoria: editing.categoria}); } }, [editing]);

  const handleChange = e => {
    const { name, value, type, checked, files } = e.target;
    setForm({...form, [name]: type==='checkbox' ? checked : type==='file' ? files[0] : value});
  };

  const submit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    for (let k in form) fd.append(k, form[k]);
    if (editing && editing.id) {
      await API.put(`productos/${editing.id}/`, fd, { headers: { 'Content-Type': 'multipart/form-data' }});
      setEditing(null);
    } else {
      await API.post('productos/', fd, { headers: { 'Content-Type': 'multipart/form-data' }});
    }
    setForm({ plato:'', precio:'', disponibilidad:true, tipo:'', categoria:'', imagen:null });
    onSaved?.();
  };

  return (
    <div className="card p-3 mb-3">
      <h5>{editing ? 'Editar Producto' : 'Agregar Producto'}</h5>
      <form onSubmit={submit} className="row g-2">
        <div className="col-md-4"><input name="plato" value={form.plato} onChange={handleChange} className="form-control" placeholder="Plato" required/></div>
        <div className="col-md-2"><input name="precio" value={form.precio} onChange={handleChange} type="number" className="form-control" placeholder="Precio" required/></div>
        <div className="col-md-2">
          <select name="categoria" value={form.categoria} onChange={handleChange} className="form-select" required>
            <option value="">Categoría</option>
            {categorias.map(c=> <option key={c.id} value={c.id}>{c.nombre}</option>)}
          </select>
        </div>
        <div className="col-md-2 d-flex align-items-center">
          <div className="form-check">
            <input name="disponibilidad" checked={form.disponibilidad} onChange={handleChange} type="checkbox" className="form-check-input"/>
            <label className="form-check-label">Disponible</label>
          </div>
        </div>
        <div className="col-md-6"><input name="tipo" value={form.tipo} onChange={handleChange} className="form-control" placeholder="Tipo (entrada, principal...)" /></div>
        <div className="col-md-6"><input name="imagen" type="file" onChange={handleChange} className="form-control" /></div>
        <div className="col-12 text-end"><button className="btn btn-success">{editing ? 'Actualizar' : 'Guardar'}</button></div>
      </form>
    </div>
  );
}
