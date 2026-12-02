import React, { useEffect, useState } from 'react';
import DataSiswa from './components/datasiswa';

function App() {
  const API = 'http://localhost:5000/api/siswa';

  const [siswa, setSiswa] = useState([]);

  const [form, setForm] = useState({
    kode_siswa: '',
    Nama_siswa: '',
    Alamat_siswa: '',
    Tgl_siswa: '',
    Jurusan_siswa: ''
  });

  const [editId, setEditId] = useState(null);

  // Mengambil semua data siswa
  const getSiswa = async () => {
    try {
      const response = await fetch(API);

      if (!response.ok) {
        throw new Error('Gagal mengambil data siswa');
      }

      const data = await response.json();
      setSiswa(data);
    } catch (error) {
      console.error(error);
      alert('Tidak dapat mengambil data siswa. Periksa server backend.');
    }
  };

  useEffect(() => {
    getSiswa();
  }, []);

  // Mengatur perubahan input
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Mengosongkan formulir
  const resetForm = () => {
    setForm({
      kode_siswa: '',
      Nama_siswa: '',
      Alamat_siswa: '',
      Tgl_siswa: '',
      Jurusan_siswa: ''
    });

    setEditId(null);
  };

  // Menambah dan memperbarui data
  const handleSubmit = async (e) => {
    e.preventDefault();

    const isEditing = editId !== null;
    const url = isEditing
      ? `${API}/${editId}`
      : API;

    const method = isEditing ? 'PUT' : 'POST';

    try {
      const response = await fetch(url, {
        method: method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(form)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          errorData.error || errorData.message || 'Gagal menyimpan data'
        );
      }

      alert(
        isEditing
          ? 'Data siswa berhasil diperbarui!'
          : 'Data siswa berhasil ditambahkan!'
      );

      resetForm();
      getSiswa();

    } catch (error) {
      console.error(error);
      alert(`Gagal menyimpan data siswa: ${error.message}`);
    }
  };

  // Mengisi formulir ketika tombol Edit diklik
  const handleEdit = (item) => {
    setEditId(item.kode_siswa);

    const formatDate = (value) => {
      if (!value) return '';

      if (typeof value === 'string') {
        return value.slice(0, 10);
      }

      const date = new Date(value);

      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');

      return `${year}-${month}-${day}`;
    };

    setForm({
      kode_siswa: item.kode_siswa,
      Nama_siswa: item.Nama_siswa,
      Alamat_siswa: item.Alamat_siswa,
      Tgl_siswa: formatDate(item.Tgl_siswa),
      Jurusan_siswa: item.Jurusan_siswa
    });

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // Menghapus data siswa
  const handleDelete = async (id) => {
    const konfirmasi = window.confirm(
      'Apakah kamu yakin ingin menghapus data siswa ini?'
    );

    if (!konfirmasi) return;

    try {
      const response = await fetch(`${API}/${id}`, {
        method: 'DELETE'
      });

      if (!response.ok) {
        throw new Error('Gagal menghapus data');
      }

      alert('Data siswa berhasil dihapus!');
      getSiswa();

    } catch (error) {
      console.error(error);
      alert('Gagal menghapus data siswa.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          Manajemen Data Siswa
        </h1>

        <p className="text-gray-500 mb-6">
          Aplikasi sederhana untuk mengelola data siswa.
        </p>

        {/* Form Data Siswa */}
        <div className="bg-white p-6 rounded-xl shadow mb-8">

          <h2 className="text-xl font-semibold mb-5">
            {editId !== null ? 'Edit Data Siswa' : 'Tambah Data Siswa'}
          </h2>

          <form onSubmit={handleSubmit}>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              <div>
                <label className="block mb-2 text-sm font-medium">
                  Kode Siswa
                </label>

                <input
                  type="text"
                  name="kode_siswa"
                  value={form.kode_siswa}
                  onChange={handleChange}
                  disabled={editId !== null}
                  required
                  className="w-full border rounded-lg p-3 disabled:bg-gray-100"
                  placeholder="Masukkan kode siswa"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium">
                  Nama Siswa
                </label>

                <input
                  type="text"
                  name="Nama_siswa"
                  value={form.Nama_siswa}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-lg p-3"
                  placeholder="Masukkan nama siswa"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium">
                  Alamat Siswa
                </label>

                <input
                  type="text"
                  name="Alamat_siswa"
                  value={form.Alamat_siswa}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-lg p-3"
                  placeholder="Masukkan alamat siswa"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium">
                  Tanggal Lahir
                </label>

                <input
                  type="date"
                  name="Tgl_siswa"
                  value={form.Tgl_siswa}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-lg p-3"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium">
                  Jurusan
                </label>

                <input
                  type="text"
                  name="Jurusan_siswa"
                  value={form.Jurusan_siswa}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-lg p-3"
                  placeholder="Masukkan jurusan"
                />
              </div>

            </div>

            <div className="flex gap-3 mt-5">

              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg"
              >
                {editId !== null ? 'Simpan Perubahan' : 'Tambah Siswa'}
              </button>

              {editId !== null && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="bg-gray-500 hover:bg-gray-600 text-white px-5 py-3 rounded-lg"
                >
                  Batal
                </button>
              )}

            </div>

          </form>
        </div>

        {/* Tabel Data Siswa */}
        <DataSiswa
          siswa={siswa}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
        />

      </div>
    </div>
  );
}

export default App;
