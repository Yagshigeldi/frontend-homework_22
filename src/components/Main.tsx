import React, { useState } from 'react'
import StudentView from './StudentView'
import FormControl from './FormControl'
import type { IBookType } from '../types';

const initialState: IBookType = {
  id: "",
  title: "",
  author: "",
  genre: "",
  year: "",
};

const Main = () => {
  const [data, setData] = useState<IBookType[]>([]);
  const [formData, setFormData] = useState<IBookType>(initialState);

  const handleDelete = (id: number) => {
    setData(data.filter((book: IBookType) => book.id !== id));
  };

  return (
    <div>
      <FormControl
        setData={setData}
        data={data}
        formData={formData}
        setFormData={setFormData}
      />
      <StudentView
        data={data}
        handleDelete={handleDelete}
      />
    </div>
  );
};

export default React.memo(Main);
