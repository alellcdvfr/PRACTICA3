import React, { useEffect, useState } from 'react';
import API from '../api';

export default function ProductoList({ onEdit }) {
  const [productos, setProductos] = useState([]);
  const load = async ()=> { const r = await API.get('productos/'); setProductos(r.data); }

  useEffect(()=>{ load(); }, []);

  const eliminar = async (id) => {
    if (!window.confirm('Eliminar producto?')) return;
    await API.delete(`productos/${id}/`);
    setProductos(productos.filter(p=>p.id!==id));
  };

  return (
    <div>
      <div className="row">
        {productos.map(p=>(
          <div className="col-md-4 mb-3" key={p.id}>
            <div className="card h-100">
              {p.imagen && <img src={`http://127.0.0.1:8000${p.imagen}`} alt={p.plato} className="card-img-top" style={{height:200, objectFit:'cover'}}/>}
              <div className="card-body">
                <h5>{p.plato}</h5>
                <p>S/ {p.precio}</p>
                <p><small className="text-muted">{p.categoria_nombre}</small></p>
                <p>{p.disponibilidad ? <span className="badge bg-success">Disponible</span> : <span className="badge bg-danger">No disponible</span>}</p>
              </div>
              <div className="card-footer d-flex justify-content-between">
                <button className="btn btn-sm btn-warning" onClick={()=>onEdit(p)}>Editar</button>
                <button className="btn btn-sm btn-danger" onClick={()=>eliminar(p.id)}>Eliminar</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
