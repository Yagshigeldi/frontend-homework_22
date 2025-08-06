import React, { type Dispatch, type FC, type SetStateAction } from 'react'
import type { IBookType } from '../types'

interface Props {
  data: IBookType[]
  onDelete: (id: number) => void
  setEditingItem: Dispatch<SetStateAction<IBookType | null>>
}

const BookView:FC<Props> = ({data, onDelete, setEditingItem}) => {
  return (
    <div className="overflow-x-auto w-full max-w-4xl mx-auto mt-10">
      <table className="min-w-full bg-white rounded-xl shadow-lg overflow-hidden">
        <thead className="bg-gray-200 text-gray-700 text-left text-sm uppercase">
          <tr>
            <th className="px-6 py-3">ID</th>
            <th className="px-6 py-3">Book Title</th>
            <th className="px-6 py-3">Author</th>
            <th className="px-6 py-3">Genre</th>
            <th className="px-6 py-3">Publication Year</th>
            <th className="px-6 py-3 text-center">Actions</th>
          </tr>
        </thead>
        <tbody className="text-gray-700">
          {data?.map((book: IBookType, index) => (
            <tr key={book.id} className="border-t">
              <td className="px-6 py-4">{index + 1}</td>
              <td className="px-6 py-4">{book.title}</td>
              <td className="px-6 py-4">{book.author}</td>
              <td className="px-6 py-4">{book.genre}</td>
              <td className="px-6 py-4">{book.year}</td>
              <td className="px-6 py-4">
                <div className="flex justify-center gap-2">
                  <button onClick={() => setEditingItem(book)}
                    className="bg-yellow-400 hover:bg-yellow-500 text-white px-4 py-1 rounded-lg text-sm"
                  >
                    Update
                  </button>
                  <button onClick={() => onDelete(book.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-lg text-sm"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
        ))}
        </tbody>
      </table>
    </div>
  )
}

export default React.memo(BookView)