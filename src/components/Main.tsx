import React, { useCallback, useState } from 'react'
import FormControl from './FormControl'
import BookView from './BookView';
import type { IBookType } from '../types';

const Main = () => {
  const [data, setData] = useState<IBookType[]>([])
  const [editingItem, setEditingItem] = useState<null | IBookType>(null)
  const handleDelete = useCallback((id: number) => {
     setData(prev => prev.filter((item) => item.id !==id))
  }, [setData] )
  return (
    <div>
      <FormControl setData={setData} editingItem={editingItem} setEditingItem={setEditingItem}/>
      <BookView onDelete={handleDelete} setEditingItem={setEditingItem} data={data}/>
    </div>
  );
};

export default React.memo(Main);
