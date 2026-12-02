
import React from 'react';

function DataSiswa({ siswa, handleEdit, handleDelete }) {
    return (
        <div className="bg-white p-6 rounded-xl shadow">

            <h2 className="text-xl font-semibold mb-5">
                Daftar Data Siswa
            </h2>

            <div className="overflow-x-auto">

                <table className="w-full text-left border-collapse">

                    <thead>
                        <tr className="bg-gray-100 text-gray-700">

                            <th className="p-3">No</th>
                            <th className="p-3">Kode Siswa</th>
                            <th className="p-3">Nama Siswa</th>
                            <th className="p-3">Alamat</th>
                            <th className="p-3">Tanggal Lahir</th>
                            <th className="p-3">Jurusan</th>
                            <th className="p-3 text-center">Aksi</th>

                        </tr>
                    </thead>

                    <tbody>

                        {siswa.length > 0 ? (
                            siswa.map((item, index) => (

                                <tr
                                    key={item.kode_siswa}
                                    className="border-b hover:bg-gray-50"
                                >

                                    <td className="p-3">{index + 1}</td>

                                    <td className="p-3">
                                        {item.kode_siswa}
                                    </td>

                                    <td className="p-3">
                                        {item.Nama_siswa}
                                    </td>

                                    <td className="p-3">
                                        {item.Alamat_siswa}
                                    </td>

                                    <td className="p-3">
                                        {item.Tgl_siswa
                                            ? String(item.Tgl_siswa).slice(0, 10)
                                            : '-'}
                                    </td>

                                    <td className="p-3">
                                        {item.Jurusan_siswa}
                                    </td>

                                    <td className="p-3">
                                        <div className="flex justify-center gap-2">

                                            <button
                                                onClick={() => handleEdit(item)}
                                                className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-2 rounded-lg"
                                            >
                                                Edit
                                            </button>

                                            <button
                                                onClick={() => handleDelete(item.kode_siswa)}
                                                className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-lg"
                                            >
                                                Hapus
                                            </button>

                                        </div>
                                    </td>

                                </tr>

                            ))
                        ) : (
                            <tr>
                                <td
                                    colSpan="7"
                                    className="text-center p-5 text-gray-500"
                                >
                                    Belum ada data siswa.
                                </td>
                            </tr>
                        )}

                    </tbody>

                </table>

            </div>
        </div>
    );
}

export default DataSiswa;
