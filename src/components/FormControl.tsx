import React, { useEffect, useState, type Dispatch, type FC, type FormEvent, type SetStateAction } from "react";
import type { IBookType } from "../types";

interface Props {
  setData: Dispatch<SetStateAction<IBookType[]>>
  editingItem: IBookType | null
  setEditingItem: Dispatch<SetStateAction<IBookType | null>>
}

const FormControl: FC<Props> = ({setData, editingItem, setEditingItem}) => {
  const [title, setTitle] = useState("")
  const [author, setAuthor] = useState("")
  const [genre, setGenre] = useState("")
  const [year, setYear] = useState("")

  useEffect(() => {
    if(editingItem) {
      setTitle(editingItem.title)
      setAuthor(editingItem.author)
      setGenre(editingItem.genre)
      setYear(editingItem.year.toString())
    }
  }, [editingItem])

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if(editingItem) {
      setData(prev => {
        return prev.map((item) => item.id === editingItem.id ? {...item, title, author, genre, year} : item)
      })
      setEditingItem(null)
    } else {
      let newBook: IBookType = {
        id: Date.now(),
        title,
        author,
        genre,
        year,
      }
      setData((prev) => [...prev, newBook]) 
    }
    setTitle("")
    setAuthor("")
    setGenre("")
    setYear("")
  }

  return (
    <div className="relative size-100 bg-white rounded-lg p-6">
      <h1 className="font-medium text-2xl text-center pb-6">Kitob qo'shish</h1>

      <form onSubmit={handleSubmit} className="flex flex-col items-center gap-4">
        <input value={title} onChange={e => setTitle(e.target.value)}
          name="title"
          type="text"
          className="border w-[100%] h-[40px] outline-none px-[15px]"
          placeholder="Kitob nomini kiriting:"
          required
        />
        <input value={author} onChange={e => setAuthor(e.target.value)}
          name="author"
          type="text"
          className="border w-[100%] h-[40px] outline-none px-[15px]"
          placeholder="Kitob avtorini kiriting:"
          required
        />
        <input value={genre} onChange={e => setGenre(e.target.value)}
          name="genre"
          type="text"
          className="border w-[100%] h-[40px] outline-none px-[15px]"
          placeholder="Kitob janrini kiriting:"
          required
        />
        <input value={year} onChange={e => setYear(e.target.value)}
          name="year"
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

export default React.memo(FormControl);
