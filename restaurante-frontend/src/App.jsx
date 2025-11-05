import React, { useState } from 'react';
import CategoriaForm from './components/CategoriaForm';
import CategoriaList from './components/CategoriaList';
import ProductoForm from './components/ProductoForm';
import ProductoList from './components/ProductoList';

export default function App(){
  const [reload, setReload] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const refresh = ()=> setReload(r=>!r);

  return (
    <div className="container mt-4">
      <h1 className="mb-4">🍽 Sistema de Restaurante</h1>
      <div className="row">
        <div className="col-md-6">
          <CategoriaForm onSaved={refresh}/>
          <CategoriaList key={reload}/>
        </div>
        <div className="col-md-6">
          <ProductoForm onSaved={refresh} editing={editingProduct} setEditing={setEditingProduct}/>
          <ProductoList onEdit={p=>setEditingProduct(p)} key={reload}/>
        </div>
      </div>
    </div>
  );
}
