import React, { useEffect, useState } from 'react';
import API from '../api';

export default function CategoriaList() {
  const [categorias, setCategorias] = useState([]);

  const load = async () => {
    const res = await API.get('categorias/');
    setCategorias(res.data);
  };

  useEffect(()=>{ load(); }, []);

  const eliminar = async (id) => {
    if (!window.confirm('Eliminar categoría?')) return;
    await API.delete(`categorias/${id}/`);
    setCategorias(categorias.filter(c=>c.id!==id));
  };

  return (
    <div className="card p-3">
      <h5>Categorías</h5>
      {categorias.length===0 ? <p>No hay categorías.</p> :
        categorias.map(cat=>(
          <div key={cat.id} className="d-flex justify-content-between align-items-center border rounded p-2 mb-2">
            <div>
              <strong>{cat.nombre}</strong><br/>
              <small className="text-muted">{cat.descripcion}</small>
            </div>
            <div>
              <button className="btn btn-danger btn-sm" onClick={()=>eliminar(cat.id)}>Eliminar</button>
            </div>
          </div>
        ))
      }
    </div>
  );
}
