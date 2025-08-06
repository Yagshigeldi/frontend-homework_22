import React, { type FC } from "react";
import type { IBookType } from "../types";

interface Props {
  data: IBookType[];
  setData: Function;
  formData: IBookType;
  setFormData: Function;
}

const initialState: IBookType = {
  id: "",
  title: "",
  author: "",
  genre: "",
  year: "",
};

const FormControl: FC<Props> = ({ setData, data, formData, setFormData }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev: IBookType) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const lastId = data.length > 0 ? Number(data[data.length - 1]?.id) || 0 : 0;
    const newBook = {
      ...formData,
      id: lastId + 1,
    };
    setData([...data, newBook]);
    setFormData(initialState);
  };

  return (
    <div className="relative size-100 bg-white rounded-lg p-6">
      <h1 className="font-medium text-2xl text-center pb-6">Kitob qo'shish</h1>

      <form
        className="flex flex-col items-center gap-4"
        onSubmit={handleSubmit}
      >
        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          type="text"
          className="border w-[100%] h-[40px] outline-none px-[15px]"
          placeholder="Kitob nomini kiriting:"
          required
        />
        <input
          name="author"
          value={formData.author}
          onChange={handleChange}
          type="text"
          className="border w-[100%] h-[40px] outline-none px-[15px]"
          placeholder="Kitob avtorini kiriting:"
          required
        />
        <input
          name="genre"
          value={formData.genre}
          onChange={handleChange}
          type="text"
          className="border w-[100%] h-[40px] outline-none px-[15px]"
          placeholder="Kitob janrini kiriting:"
          required
        />
        <input
          name="year"
          value={formData.year}
          onChange={handleChange}
          type="number"
          className="border w-[100%] h-[40px] outline-none px-[15px]"
          placeholder="Kitob yilini kiriting:"
          required
        />

        <button
          type="submit"
          className="border w-[100%] h-[40px] mt-[5px] text-white bg-[dodgerblue] cursor-pointer hover:opacity-75"
        >
          Saqlash
        </button>
      </form>
    </div>
  );
};

export default FormControl;
